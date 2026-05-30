import Link from "next/link";
import React from "react";

const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
      {/* Product Image */}
      <div className="h-64 p-4 flex items-center justify-center bg-gray-100">
       <Link href={`/Products/${product.id}`} className="h-full w-full flex items-center justify-center">
       <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain"
        />
       </Link>
        
      </div>

      {/* Product Details */}
      <div className="p-4 space-y-3">
        <span className="inline-block bg-blue-100 text-gray-800 text-xs px-2 py-1 rounded-full capitalize">
          {product.category}
        </span>

        <h2 className="font-semibold text-gray-950 text-lg line-clamp-2">
          {product.title}
        </h2>

        <p className="text-gray-600 text-sm line-clamp-3">
          {product.description}
        </p>

       

        {/* Price & Button */}
        <div className="flex items-center justify-between pt-2">
          <h3 className="text-2xl font-bold text-green-600">
            ${product.price}
          </h3>

          <button className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;