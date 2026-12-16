import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'lenis/dist/lenis.css'
import './styles.css'
import { usePath } from './ui'
import Home from './Home'
import Story from './Story'
import Menu from './Menu'
import Visit from './Visit'
import Order from './Order'
import Counter from './Counter'

// /order and /order/counter are reached by QR only: nothing on the site links to them.
const routes = { '/story': Story, '/menu': Menu, '/visit': Visit, '/order': Order, '/order/counter': Counter }

function App() {
  const Screen = routes[usePath().replace(/\/$/, '')] ?? Home
  return <Screen />
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
