import React, { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decreaseQuantity, deleteItem, increaseQuantity } from '../features/cart/cartSlice';
import { BsTrash } from 'react-icons/bs';

const Cart = () => {


    const { products } = useSelector((state) => state.cart)

    const [otherState, setOtherState] = useState(false);


    const dispatch = useDispatch()


    const handleDelete = (id) => {
        dispatch(deleteItem(id))
    }

    const calculateTotalPrice = () => {
        console.log("calculating total price");
        return products.reduce((acc, item) => {
            return acc + (item.product.price * item.quantity)
        }, 0)
    }

    const totalPrice = useMemo(()=>{
        return calculateTotalPrice()
    },[products])



    return (
        <div className=' p-10 pt-36'>
            <h1 className=' text-3xl font-bold mb-3'>Your Cart</h1>
            <button onClick={() => setOtherState((prev) => !prev)} className=' border bg-black rounded-2xl px-5 py-1 text-white'>Change Other states</button>

            {
                products.length === 0 ? <div className='text-center p-10'>
                    <h1 className=' text-red-500 '>
                        Your cart is empty!
                    </h1>
                </div> : <div className=' flex'>
                    <div>
                        {
                            products.map((item) => {
                                return (
                                    <div key={item.id} className=' flex  items-center justify-between bg-amber-100 p-5'>
                                        <div className=' flex'>
                                            <div>
                                                <img src={item.product.thumbnail} alt="product image" />
                                                <h1 className=' text-xl font-bold'>{item.product.title}</h1>
                                            </div>
                                            <div className=' flex flex-col gap-3 justify-center'>
                                                <p className=' font-bold text-3xl'>Price : {item.product.price}</p>
                                                <p className=' flex gap-4'>Quantity : <span className=' flex gap-2 items-center'>
                                                    <button onClick={() => dispatch(decreaseQuantity(item.id))} className=' bg-gray-400 rounded-xl px-3 py-1'>-</button>{item.quantity}
                                                    <button onClick={() => dispatch(increaseQuantity(item.id))} className='bg-gray-400 rounded-xl px-3 py-1'>+</button></span></p>
                                            </div>
                                        </div>
                                        <BsTrash size={50} color='red' onClick={() => handleDelete(item.id)} />
                                    </div>
                                )
                            })
                        }
                    </div>
                    <div>
                        <h1 className=' text-5xl font-bold'>
                            ${totalPrice}
                        </h1>
                    </div>
                </div>
            }





        </div>
    )
}

export default Cart