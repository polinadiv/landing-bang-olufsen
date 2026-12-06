import { defineConfig } from 'vite'
import vituum from 'vituum'
import pug from '@vituum/vite-plugin-pug'
import path from 'path'

export default defineConfig({
  base: process.env.NODE_ENV === 'production' ? '/landing-bang-olufsen/' : '/',
  plugins: [vituum(), pug({ root: './src' })],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      '@assets': path.resolve(import.meta.dirname, 'src/assets'),
    },
  },
})
