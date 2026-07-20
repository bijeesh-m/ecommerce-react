import React from 'react'
import hero from '../assets/hero.png'
import { FaTrash } from "react-icons/fa";
import { useDispatch } from 'react-redux';
import { deleteProduct } from '../features/products/productSlice';
import { addToCart } from '../features/cart/cartSlice';


const ProductCard = ({ product }) => {


    const dispatch = useDispatch()


    const handleDelete = () => {
        dispatch(deleteProduct(product.id))
    }


    return (
        <div className='w-60  bg-white rounded-xl  relative'>
            <button onClick={handleDelete} className=' absolute left-3 top-5 cursor-pointer  z-20'>
                <FaTrash className='w-10 h-6 text-red-500 ' />
            </button >
            <div className=' h-2/3 relative'>
                <img className=' h-full w-full object-contain' src={product.thumbnail} alt="card image" />
                <span className='bg-black text-xs absolute top-5 right-5 text-white font-bold px-3 py-1 rounded-full'>{product.discountPercentage} %</span>
            </div>

            <div className='  p-3'>
                <h1 className=' font-bold line-clamp-1 '>
                    {product.title}
                </h1>
                <p className='text-xl font-bold'>$ {product.price}</p>
            </div>
            <button onClick={() => dispatch(addToCart(product))} className=' bg-amber-300 rounded-full w-full px-5 py-2'>Add To Cart</button>
        </div>
    )
}

export default ProductCard