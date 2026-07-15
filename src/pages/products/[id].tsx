import { useRouter } from "next/router";
import products from "@/data/products.json";
import ProductDetailsPage from '@/components/ProductDetailsPage';

export default function ProductDetails() {
    const router = useRouter();
    const {id} = router.query;

    const product = products.find(
        item => item.id === Number(id)
    )
    if (!product) {
        return <h2>Loading...</h2>;
    }
    return(
        <ProductDetailsPage product={product}/>
    );
}