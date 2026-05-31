import Link from "next/link";
import React from "react";

const ProductCard = ({ product }) => {  
  return (
    <div className="group overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm transition-all hover:shadow-lg">
      
      {/* Product Image */}
      <Link
        href={`/Products/${product.id}`}
        className="block bg-muted"
      >
        <div className="h-64 p-4 flex items-center justify-center overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="h-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </Link>

      {/* Product Details */}
      <div className="p-4 space-y-3">
        {/* Category */}
        <span className="inline-flex items-center rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground capitalize">
          {product.category}
        </span>

        {/* Title */}
        <h2 className="line-clamp-2 text-lg font-semibold">
          {product.title}
        </h2>

        {/* Description */}
        <p className="line-clamp-3 text-sm text-muted-foreground">
          {product.description}
        </p>

        {/* Price + Button */}
        <div className="flex items-center justify-between pt-2">
          <p className="text-2xl font-bold">
            ${product.price}
          </p>

          <button className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;