"use client";

import { useCart } from "@/store/cart";

type Props = {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
};

export default function AddToCart({ id, name, price, imageUrl }: Props) {
  const addItem = useCart((state) => state.addItem);

  return (
    <button
      onClick={() => addItem({ id, name, price, imageUrl })}
      className="mt-3 rounded-xl bg-green-700 px-4 py-2 text-white hover:bg-green-800"
    >
      Add to Cart
    </button>
  );
}
