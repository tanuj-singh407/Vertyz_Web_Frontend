import { BrowserRouter, Route, Routes } from 'react-router-dom'
import UserRoutes from './Routes/UserRoutes'
import ScrollToTop from './components/ScrollToTop'


function App() {

  return (
    <>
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
