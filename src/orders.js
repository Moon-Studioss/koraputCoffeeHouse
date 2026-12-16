import { useEffect, useState } from 'react'

// ponytail: demo only. Orders live in this browser's localStorage, so the order page and the counter screen
// sync only between tabs of the same browser. The live version replaces this with the backend (Razorpay + a database).
const KEY = 'kch-orders'
const read = () => JSON.parse(localStorage.getItem(KEY)) ?? []

export function useOrders() {
  const [orders, setOrders] = useState(read)
  useEffect(() => {
    const sync = (e) => e.key === KEY && setOrders(read())
    addEventListener('storage', sync)
    return () => removeEventListener('storage', sync)
  }, [])
  const save = (next) => {
    localStorage.setItem(KEY, JSON.stringify(next))
    setOrders(next)
  }
  return [orders, save]
}

// Per-tab memory, so a reload (or a trip out to the UPI app) keeps the cart and the placed order.
export function useSession(key, initial) {
  const [value, setValue] = useState(() => JSON.parse(sessionStorage.getItem(key)) ?? initial)
  useEffect(() => sessionStorage.setItem(key, JSON.stringify(value)), [key, value])
  return [value, setValue]
}

// The order screens are reached by QR only: keep them out of search results and give the tab its own title.
export function useAppMeta(title) {
  useEffect(() => {
    const meta = Object.assign(document.createElement('meta'), { name: 'robots', content: 'noindex' })
    const old = document.title
    document.head.append(meta)
    document.title = title
    return () => {
      meta.remove()
      document.title = old
    }
  }, [title])
}
