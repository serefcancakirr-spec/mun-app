import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' sayesinde derleme herhangi bir alt klasörden de çalışır.
export default defineConfig({ base: './', plugins: [react()] })
