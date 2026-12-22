import { createClient } from '@supabase/supabase-js'
import { db } from './db'
let client = null
export function getSupabase() {
  const url = import.meta.env.VITE_SUPABASE_URL
  const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY
  if (!url || !key || url.includes('TU-PROYECTO')) return null
  if (!client) client = createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } })
  return client
}

export async function getMyProfile() {
  const sb = getSupabase()
  if (!sb) return null
  const { data: { user }, error: authError } = await sb.auth.getUser()
  if (authError) throw authError
  if (!user) return null
  const cacheKey = `pallet_profile_${user.id}`
  try {
    const { data, error } = await sb.from('profiles').select('*').eq('user_id', user.id).single()
    if (error) throw error
    if (!data.active) throw new Error('Tu usuario está inactivo. Solicita habilitación a Gerencia.')
    const profile = { ...data, email: user.email }
    localStorage.setItem(cacheKey, JSON.stringify(profile))
    return profile
  } catch (error) {
    if (!navigator.onLine) {
      const cached = localStorage.getItem(cacheKey)
      if (cached) return JSON.parse(cached)
    }
    throw error
  }
}

async function uploadEvidence(record) {
  const sb = getSupabase()
  const photo = await db.photos.where('recordUuid').equals(record.uuid).first()
  if (!photo?.blob) return null
  const ext = (photo.name?.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg'
  const path = `${record.uuid}/${record.uuid}.${ext}`
  const { error } = await sb.storage.from('pallet-evidencias').upload(path, photo.blob, {
    upsert: true,
    contentType: photo.blob.type || 'image/jpeg'
  })
  if (error) throw error
  return path
}

export async function syncPending() {
  const sb = getSupabase()
  if (!sb || !navigator.onLine) return { sent: 0, reason: !navigator.onLine ? 'offline' : 'not-configured' }
  const profile = await getMyProfile()
  if (!profile) throw new Error('Inicia sesión para sincronizar.')
  const pending = await db.records.where('syncStatus').equals('pending').toArray()
  let sent = 0, blocked = 0
  for (const item of pending) {
    if (profile.role !== 'gerencia' && item.department !== profile.department) {
      blocked++
      continue
    }
    const evidencePath = await uploadEvidence(item)
    const payload = { ...item }
    delete payload.id
    const row = {
      idempotency_key: item.uuid,
      uuid: item.uuid,
      type: item.type,
      department: item.department,
      lot_code: item.lotCode || null,
      created_at: item.createdAt,
      synced_at: new Date().toISOString(),
      payload: { ...payload, evidence_path: evidencePath }
    }
    const { error } = await sb.from('production_records').upsert(row, { onConflict: 'idempotency_key' })
    if (error) throw error
    await db.records.update(item.id, { syncStatus: 'synced', syncedAt: new Date().toISOString(), evidencePath })
    sent++
  }
  return { sent, blocked, reason: 'ok' }
}

export async function fetchCloudRecords() {
  const sb = getSupabase()
  if (!sb || !navigator.onLine) return []
  const { data, error } = await sb.from('production_records')
    .select('uuid,type,department,lot_code,created_at,synced_at,payload')
    .order('created_at', { ascending: false }).limit(200)
  if (error) throw error
  return (data || []).map(row => ({
    ...row.payload,
    uuid: row.uuid,
    type: row.type,
    department: row.department,
    lotCode: row.lot_code,
    createdAt: row.created_at,
    syncedAt: row.synced_at,
    syncStatus: 'synced',
    cloud: true
  }))
}
