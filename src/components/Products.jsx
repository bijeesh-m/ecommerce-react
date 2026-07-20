import axios from 'axios'
import React, { useEffect, useRef, useState } from 'react'
import ProductCard from './ProductCard'
import { useSelector } from 'react-redux'
import Loding from './Loding'

const Products = () => {

    const { data, loading } = useSelector((state) => state.products)
    const [categorisedProducts, setCategorisedProducts] = useState([])
    const [products, setProducts] = useState([])
    const [categories, setCategories] = useState([])
    const inputRef = useRef(null)

    useEffect(() => {
        const fetchCategories = async () => {
            const response = await axios.get("https://dummyjson.com/products/categories")
            console.log(response);
            setCategories(response.data)

        }

        fetchCategories()
    }, [])

    useEffect(() => {


        if (categorisedProducts.length > 0) {
            setProducts(categorisedProducts)
        } else {
            setProducts(data)
        }
    }, [categorisedProducts])

    useEffect(() => {
        
        if (inputRef.current) {
            inputRef.current.focus()
            inputRef.current.style = "background-color:red"
        }
        
    }, [])

    const handleCategorise = async (url) => {
        const response = await axios.get(url)
        console.log(response);
        setCategorisedProducts(response.data.products)
    }
    if (loading) {
        <Loding />
    }
    return (
        <>
            <div className=' bg-red-500 pt-52 px-20 flex gap-3 flex-wrap'>
                {
                    categories.map((item) => <i className=' bg-gray-400 rounded-full px-3 py-1 cursor-pointer' key={item.slug} onClick={() => handleCategorise(item.url)}>{item.name}</i>)
                }
            </div>
            <div>
                <input ref={inputRef} className='w-md px-5 py-2 border outline-none rounded-2xl' type="text" name="" id="" />
            </div>
            <div className='p-20 pt-36 bg-amber-100 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>
                {
                    products.map((product) => {
                        return (
                            <ProductCard key={product.id} product={product} />
                        )
                    })
                }
            </div>
        </>
    )
}

export default Products