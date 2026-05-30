import React from 'react'
import axios from "axios";
import ProductCard from '@/components/ProductCard';
const page = async() => {

  let products = await axios.get("https://fakestoreapi.com/products")

  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6'>
        {
            products.data.map((product)=>{
                return <ProductCard key={product.id} product={product} ></ProductCard>
            })
        }
    </div>
  )
}

export default page