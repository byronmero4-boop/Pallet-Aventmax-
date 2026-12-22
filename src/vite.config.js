import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
export default defineConfig({ plugins:[react(), VitePWA({ registerType:'autoUpdate', includeAssets:[], manifest:{name:'PALLET AVENTMAX',short_name:'AVENTMAX',description:'Control de producción de pallets',theme_color:'#102b46',background_color:'#f4f7fa',display:'standalone',start_url:'/',icons:[]} ,workbox:{globPatterns:['**/*.{js,css,html,svg,png,ico}']}})] })