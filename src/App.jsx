import { BrowserRouter, Route, Routes } from 'react-router-dom'
import UserRoutes from './Routes/UserRoutes'
import ScrollToTop from './components/ScrollToTop'
import { ToastContainer } from 'react-toastify'
import "react-toastify/dist/ReactToastify.css";


function App() {

  return (
    <>
      <ToastContainer />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          {UserRoutes.map((route, indx) => (
            < Route path={route.path} element={route.element} />
          ))}
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
