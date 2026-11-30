import { useCallback, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import OrderConfirmation from './pages/OrderConfirmation'
import Toast from './components/Toast'

export default function App() {
  const [toast, setToast] = useState(null)
  const location = useLocation()

  const handleNotify = useCallback(
    (payload) => {
      setToast({
        id: Date.now(),
        path: location.pathname,
        ...payload,
      })
    },
    [location.pathname],
  )

  const handleDismiss = useCallback(() => {
    setToast(null)
  }, [])

  const activeToast = toast && toast.path === location.pathname ? toast : null

  return (
    <>
      <Routes>
        <Route path="/" element={<Home onNotify={handleNotify} />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="*" element={<Home onNotify={handleNotify} />} />
      </Routes>
      <Toast toast={activeToast} onDismiss={handleDismiss} />
    </>
  )
}
