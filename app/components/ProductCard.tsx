"use client";

import React from "react";
import { Product } from "@/app/types/product";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (productName: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
}) => {
  return (
    <div className="max-w-sm rounded-2xl overflow-hidden shadow-lg bg-white border border-gray-100 p-5 flex flex-col justify-between transition-all hover:shadow-xl">
      <div>
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-gray-800">{product.title}</h3>
          <span
            className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
              product.inStock
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {product.inStock ? "Available" : "Out of Stock"}
          </span>
        </div>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <span className="text-lg font-extrabold text-blue-600">
          ${product.price.toFixed(2)}
        </span>
        <button
          onClick={() => onAddToCart?.(product.title)}
          disabled={!product.inStock}
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
            product.inStock
              ? "bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};
