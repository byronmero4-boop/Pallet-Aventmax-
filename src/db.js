import Dexie from 'dexie'
export const db = new Dexie('pallet_aventmax')
db.version(1).stores({
  records: '++id, uuid, type, createdAt, syncStatus, lotCode, department',
  photos: '++id, recordUuid, blob',
  catalog: '++id, code, name'
})
export const makeId = () => crypto.randomUUID()
export async function saveRecord(type, data, photoFile = null) {
  const uuid = makeId(), now = new Date().toISOString()
  await db.records.add({ uuid, type, ...data, createdAt: now, syncStatus: 'pending' })
  if (photoFile) await db.photos.add({ recordUuid: uuid, blob: photoFile, name: photoFile.name || 'evidencia.jpg' })
  return uuid
}
export async function counts() {
  const all = await db.records.toArray()
  return { total: all.length, pending: all.filter(x => x.syncStatus === 'pending').length, synced: all.filter(x => x.syncStatus === 'synced').length }
}
