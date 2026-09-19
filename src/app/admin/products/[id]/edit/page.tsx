"use client";

import { useEffect, useState } from "react";
import { ProductForm } from "@/components/admin/ProductForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { use } from "react";

type Product = {
  id: string;
  name: string;
  description?: string;
  price: number;
  category: string;
  stock_quantity?: number;
  images?: string[];
  is_bestseller?: boolean;
};

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch("/api/admin/products");
        if (res.ok) {
          const data = await res.json();
          const p = data.products.find((p: Product) => p.id === id);
          if (p) setProduct(p);
        }
      } catch (error) {
        console.error("Failed to load product", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  if (loading) return <div className="text-gray-500">Loading product data...</div>;
  if (!product) return <div className="text-red-500">Product not found.</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/products" className="text-gray-500 hover:text-gray-900">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <h1 className="text-2xl font-semibold text-gray-900">Edit Product: {product.name}</h1>
      </div>
      
      <ProductForm initialData={product} isEdit={true} />
    </div>
  );
}
