import { useCallback, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import OrderConfirmation from './pages/OrderConfirmation'
import Toast from './components/Toast'

export default function App() {
  const [toast, setToast] = useState(null)

  const handleNotify = useCallback((payload) => {
    setToast({
      id: Date.now(),
      ...payload,
    })
  }, [])

  const handleDismiss = useCallback(() => {
    setToast(null)
  }, [])

  return (
    <>
      <Routes>
        <Route path="/" element={<Home onNotify={handleNotify} />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="*" element={<Home onNotify={handleNotify} />} />
      </Routes>
      <Toast toast={toast} onDismiss={handleDismiss} />
    </>
  )
}
