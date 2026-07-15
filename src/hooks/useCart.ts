import { useAppDispatch } from "@/redux/hooks";
import { addToCart, removeFromCart } from "@/redux/slices/cartSlice";
import type { Product } from "@/types/types";

export const useCart = () => {
  const dispatch = useAppDispatch();

  const addItemToCart = (product: Product) => {
    dispatch(addToCart(product));
  };

  const removeItemFromCart = (id: number) => {
    dispatch(removeFromCart(id));
  };

  return {
    addItemToCart,
    removeItemFromCart,
  };
};