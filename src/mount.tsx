import { StrictMode, type ReactNode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'

export function mount(node: ReactNode) {
  const container = document.getElementById('root')!
  const tree = <StrictMode>{node}</StrictMode>
  if (container.hasChildNodes()) hydrateRoot(container, tree)
  else createRoot(container).render(tree)
}
