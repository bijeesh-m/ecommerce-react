import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

const Header = () => {

    const {count} = useSelector((state)=>state.counter)
    const {products} = useSelector((state)=>state.cart)


  return (
    <div className='h-32  flex justify-between px-20 fixed w-full z-50 items-center bg-black text-white'>
        <p className='text-3xl font-bold'>
            Count : {count}
        </p>
        <p >
          <Link  to={"/cart"}>Cart : {products.length}</Link>
        </p>
    </div>
  )
}

export default Header