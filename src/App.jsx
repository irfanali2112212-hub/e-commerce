import React from 'react'

import { BrowserRouter as Router , Routes , Route } from 'react-router-dom'
import HomeComp from './components/HomeComp'
import HeaderComp from './components/HeaderComp'
// import FooterComp from './components/FooterComp'
import AboutUsComp from './components/AboutUsComp'
import Login from './components/Login'
import Register from './components/Register'
import ProductsComp from './components/ProductsComp'
  const App = () => {
  return (
    <>
      <Router>  
        <HeaderComp />
        <Routes>
          <Route path="/" element={<HomeComp />} />
           <Route path="/products" element={<ProductsComp />} />
            <Route path="/about-us" element={<AboutUsComp />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
        </Routes>
        {/* <FooterComp /> */}
      </Router>
    </>
  )
}

export default App
