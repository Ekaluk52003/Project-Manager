import { createInertiaApp } from '@inertiajs/react'
import { createRoot } from 'react-dom/client'
import '@/css/app.css'

const appName = 'Myproject'

document.addEventListener('DOMContentLoaded', () => {
  createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) => {
      const pages = import.meta.glob('./pages/**/page.tsx', { eager: true })
      return pages[`./pages/${name}/page.tsx`]
    },
    setup({ el, App, props }) {
      createRoot(el).render(<App {...props} />)
    },
    progress: {
      color: '#4B5563',
    },
  })
})