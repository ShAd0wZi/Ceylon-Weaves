"use client";

import { useEffect, useState } from "react";
import { ProductForm } from "@/components/admin/ProductForm";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { use } from "react";
import Loading from "@/app/admin/loading";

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
        const res = await fetch(`/api/admin/products/${id}`);
        if (res.ok) {
          const data = await res.json();
          if (data.product) setProduct(data.product);
        }
      } catch (error) {
        console.error("Failed to load product", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  if (loading) return <Loading />;
  if (!product) return <div className="bg-red-50 text-red-600 p-6 rounded-lg text-sm">Error loading data.</div>;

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
