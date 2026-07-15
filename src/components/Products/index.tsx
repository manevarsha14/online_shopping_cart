import React from 'react'
import ProductCard from "@/shared/ProductCard/ProductCard";
import type { Product } from "@/types/types";
import styles from "./products.module.scss";

interface ProductsProps {
  products: Product[];
}

const Products = ({products}: ProductsProps) => {
  return (
    <div className={styles.productContainer}>
      <h1 className={styles.mainTitle}>All Products</h1>
    
      <div className={styles.productCardContainer}> 
          {products.map((product) => (
              <ProductCard 
                  key={product.id}
                  product={product}
              />
          ))}
      </div>
    </div>
  )
}

export default Products





