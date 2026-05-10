import { Toaster } from 'react-hot-toast'
import './App.css'
import AppRoutes from './routes/AppRoutes'

function App() {

  return (
    <>
     <AppRoutes/>
       <Toaster position="top-right" />

    </>
  )
}

export default App
