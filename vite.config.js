import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'portfolio-redirects',
      generateBundle() {
        // Serve the old paths on a static host without a custom router.
        for (const [path, target] of Object.entries({ portfolio: 'work', services: 'services', contact: 'contact' })) {
          this.emitFile({
            type: 'asset',
            fileName: path + '/index.html',
            source: '<!doctype html><html lang="en"><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=/#' + target + '"><title>Aryan Studio</title><a href="/#' + target + '">Continue to ' + path + '</a></html>',
          })
        }
      },
    },
  ],
})