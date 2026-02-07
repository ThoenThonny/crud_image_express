import React from 'react'
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'
import ProductList from './components/views/ProductList'
import AddProduct from './components/views/AddProduct'

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<ProductList/>}/>
        <Route path='/add' element={<AddProduct/>}/>
      </Routes>
    </Router>
  )
}

export default App