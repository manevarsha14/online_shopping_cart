import React, { useState } from 'react';
import styles from './cart.module.scss';
import { useSelector } from 'react-redux';
import { useAppDispatch } from "@/redux/hooks";
import { removeFromCart } from "@/redux/slices/cartSlice";

const Cart = () => {
  const dispatch = useAppDispatch();
	const [cartTotal, setCartTotal] =useState(0);
  const cartItems = useSelector(
    (state) => state.cart.items 
  );

  return (
    <div className={styles.cartContainer}>
			<div className={styles.cartHeader}>
				<div className={styles.cartTitle}>
					Cart Items
				</div>
				<div className={styles.cartTitle}>
					Cart Total : <span> </span>
				</div>
			</div>
        {cartItems.map((item) => (
            <div key={item.id} className={styles.cartItems}>
								<div className={styles.cartDetails}>
									<div className={styles.productName}>
										{item.title}
									</div>
									<div>
										Brand: {item.brand}
									</div>
									<div>
										₹{item.price}
									</div>
								</div>
                <div onClick={() => dispatch(removeFromCart(item.id))}>
                    Remove
                </div>
            </div>
        ))}
    </div>
  )
}

export default Cart