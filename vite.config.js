import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { execSync } from 'node:child_process'

function getLastCommitDate() {
  try {
    return execSync('git log -1 --format=%cd --date=short').toString().trim()
  } catch {
    return ''
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [svelte()],
  define: {
    __LAST_COMMIT_DATE__: JSON.stringify(getLastCommitDate())
  },
})
