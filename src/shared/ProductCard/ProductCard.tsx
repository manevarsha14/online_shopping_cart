import styles from "./productCard.module.scss";
import type {Product} from "@/types/types";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
		// const dispatch = useAppDispatch();
		const { addItemToCart } = useCart();

		// Add to Cart
		const handleAddToCart = (e) => {
			e.preventDefault();
    	e.stopPropagation();
			addItemToCart(product);
		}

     return (
			<Link href={`/products/${product.id}`} className={styles.productCard}>
        <div>
					<span className={styles.discountBadge}>
							{product.discount}% OFF
					</span>

					<div className={styles.imageWrapper}>
							{/* next/image automatically optimizes images for performance, whereas <img> simply loads the image as-is. */}
							 <Image
									src={product.image}
									alt={product.title}
									width={300}
									height={300}
								/>
					</div>

					<div className={styles.content}>
							<p className={styles.category}>{product.category}</p>

							<h3 className={styles.title}>{product.title}</h3>

							<p className={styles.brand}>By {product.brand}</p>

							<div className={styles.rating}>
								⭐ {product.rating}
								<span>({product.reviews} Reviews)</span>
							</div>

							<div className={styles.priceSection}>
								<span className={styles.price}>
										₹{product.price}
								</span>

								<span className={styles.originalPrice}>
										₹{product.originalPrice}
								</span>
							</div>

							<button className={styles.cartBtn} onClick={() => handleAddToCart(product)}>
								Add to Cart
							</button>
					</div>
        </div>
			</Link>
	  );
}

export default ProductCard;