import Products from "@/components/Products";
import products from "@/data/products.json";

// const ProductsPage = () => {
//   return (
//     <div>
//       <Products products={products} />
//     </div>
//   );
// };

// export default ProductsPage;


export default function ProductsPage() {
  return (
    <div>
      <Products products={products} />
    </div>
  );
}