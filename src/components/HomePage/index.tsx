import React from 'react';
import Products from "@/components/Products";
import Button from '@/shared/Button';
import styles from './homepage.module.scss';
import products from '@/data/products.json';
import Link from 'next/link';

const HomePage = () => {
  return (
    <div className={styles.homePageContainer}>
        {/*  */}
        <div className={styles.bannerContainer}> 

        </div>
        {/*  */}
        {/*  */}
        <div className={styles.featuredProductsContainer}> 
            <div className={styles.sectionTitle}>
                <h2> Featured Products</h2>
            </div>
            <div className={styles.productList}>
                <Products products={products.slice(0,4)} />
            </div>
            <div className={styles.btnSection}>
                <Link href={"/products"}>
                    <Button title="View All Products" /> 
                </Link>
            </div>
        </div>
        {/*  */}
    </div>
  )
}

export default HomePage;