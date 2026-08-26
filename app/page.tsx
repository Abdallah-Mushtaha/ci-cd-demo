import { ProductCard } from "@/app/components/ProductCard";
import { Counter } from "@/app/components/Counter";
import { Product } from "@/app/types/product";

const sampleProduct: Product = {
  id: "1",
  title: "Next.js & Tailwind Masterclass",
  price: 49.99,
  description:
    "Learn how to build scalable enterprise web applications using modern React patterns and Tailwind CSS v4.",
  inStock: true,
};

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-black text-gray-900 mb-2">
          CI/CD Demo Store
        </h1>
        <p className="text-gray-500">
          Testing automated workflows in real-world scenarios
        </p>
      </div>

      <ProductCard product={sampleProduct} />

      <Counter />
    </main>
  );
}
