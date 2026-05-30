import React from 'react'

const page = async({params}) => {
   const { id } = await params;
   console.log(id)

  return (
    <div>Product ID: {id}</div>
  )
}

export default page