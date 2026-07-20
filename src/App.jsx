import React, { lazy, Suspense, useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import { addProducts } from './features/products/productSlice'

const Loading = lazy(() => import('./components/Loding'))
const Login = lazy(() => import('./pages/Login'))
const Products = lazy(() => import('./components/Products'))
const Counter = lazy(() => import('./components/Counter'))
const Cart = lazy(() => import('./pages/Cart'))
const Header = lazy(()=>import('./components/Header'))

const App = () => {

  const { data, loading } = useSelector((state) => state.products)
  const dispatch = useDispatch()
  useEffect(() => {
    const fetchProducts = async () => {
      const response = await axios.get("https://dummyjson.com/products?limit=100");
      console.log(response.data.products);
      dispatch(addProducts(response.data.products))
    }
    fetchProducts()
  }, [])
  if (loading) {
    return (

      <Loading />
    )
  }


  return (
    <>
      <Header />
      <Suspense fallback={<Loading/>}>
        <Routes>
          <Route path='/login' element={<Login />} />
          <Route path='/products' element={<Products />} />
          {/* <Route path='/products/:prodId' element={<ProductDetails/>}/> */}
          <Route path='/counter' element={<Counter />} />
          <Route path='/cart' element={<Cart />} />
        </Routes>
      </Suspense>
    </>
  )
}

export default App