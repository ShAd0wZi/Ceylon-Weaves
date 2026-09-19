"use client";

import { useEffect, useState } from "react";
import { ProductForm } from "@/components/admin/ProductForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function EditProductPage({ params }: { params: { id: string } }) {
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch("/api/admin/products"); // We could create a single product GET route, or just filter from all
        if (res.ok) {
          const data = await res.json();
          const p = data.products.find((p: any) => p.id === params.id);
          if (p) setProduct(p);
        }
      } catch (error) {
        console.error("Failed to load product", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [params.id]);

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
