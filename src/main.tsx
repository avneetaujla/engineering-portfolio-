import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import './site.css'
import './robotics.css'
const node = document.getElementById('root')!
const page = <App path={location.pathname.replace(/\/+$/, '') || '/'} />
if (node.childElementCount) hydrateRoot(node, page)
else createRoot(node).render(page)
