import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import ServicePage from "./pages/ServicePage"
import Layout from "./components/Layout"



function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/sluzby/:slug" element={<ServicePage />} />
      </Route>
    </Routes>
  )
}

export default App
