"use client";
import Image from "next/image";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Upload, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase-browser";

interface ProductFormProps {
  initialData?: {
    id?: string;
    name?: string;
    slug?: string;
    description?: string;
    price?: number;
    category?: string;
    material?: string;
    care_instructions?: string;
    origin?: string;
    stock_quantity?: number;
    is_bestseller?: boolean;
    images?: string[];
    variants?: { size: string; price: number }[];
  };
  isEdit?: boolean;
}

export function ProductForm({ initialData, isEdit }: ProductFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const supabase = createClient();
  const [formData, setFormData] = useState({
    name: initialData?.name || "",
    slug: initialData?.slug || "",
    description: initialData?.description || "",
    price: initialData?.price || 0,
    category: initialData?.category || "",
    material: initialData?.material || "",
    care_instructions: initialData?.care_instructions || "",
    origin: initialData?.origin || "Woven in Sri Lanka",
    stock_quantity: initialData?.stock_quantity || 999,
    is_bestseller: initialData?.is_bestseller || false,
    images: initialData?.images || [],
    variants: initialData?.variants || [],
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const generateSlug = () => {
    const slug = formData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    setFormData(prev => ({ ...prev, slug }));
  };

  const removeImage = (index: number) => {
    setFormData(prev => {
      const activeImages = prev.images.filter((img: string) => img.trim() !== "");
      return { ...prev, images: activeImages.filter((_: string, i: number) => i !== index) };
    });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploadingImage(true);
    try {
      const file = files[0];
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 15)}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from('products')
        .upload(fileName, file);

      if (uploadError) {
        throw uploadError;
      }

      const { data } = supabase.storage
        .from('products')
        .getPublicUrl(fileName);

      setFormData(prev => ({
        ...prev,
        images: [...prev.images.filter((url: string) => url.trim() !== ""), data.publicUrl]
      }));
    } catch (error) {
      console.error("Error uploading image:", error);
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      alert(`Error uploading image: ${errorMessage}. Make sure the 'products' storage bucket exists and is public.`);
    } finally {
      setUploadingImage(false);
    }
  };

  const handleVariantChange = (index: number, field: string, value: string | number) => {
    const newVariants = [...formData.variants];
    newVariants[index] = { ...newVariants[index], [field]: value };
    setFormData(prev => ({ ...prev, variants: newVariants }));
  };

  const addVariant = () => {
    setFormData(prev => ({ ...prev, variants: [...prev.variants, { size: "", price: formData.price }] }));
  };

  const removeVariant = (index: number) => {
    setFormData(prev => ({ ...prev, variants: prev.variants.filter((_, i: number) => i !== index) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const url = isEdit ? `/api/admin/products/${initialData?.id}` : "/api/admin/products";
      const method = isEdit ? "PUT" : "POST";

      // Filter out empty images
      const cleanedData = {
        ...formData,
        images: formData.images.filter((img: string) => img.trim() !== "")
      };

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cleanedData),
      });

      if (res.ok) {
        router.push("/admin/products");
        router.refresh();
      } else {
        const error = await res.json();
        alert(`Error: ${error.error || "Failed to save product"}`);
      }
    } catch (error) {
      console.error("Error saving product:", error);
      alert("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl">
      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-6">
        <h2 className="text-xl font-serif text-gray-900 border-b border-brand-sand/30 pb-4">Basic Details</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Product Name</label>
            <input
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-brand-orange focus:border-brand-orange"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Slug</label>
            <div className="flex gap-2">
              <input
                type="text"
                name="slug"
                required
                value={formData.slug}
                onChange={handleChange}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-brand-orange focus:border-brand-orange"
              />
              <button 
                type="button"
                onClick={generateSlug}
                className="px-3 py-2 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 text-sm font-medium"
              >
                Generate
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea
            name="description"
            rows={4}
            value={formData.description}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-brand-orange focus:border-brand-orange"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Base Price (£)</label>
            <input
              type="number"
              name="price"
              step="0.01"
              required
              value={formData.price}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-brand-orange focus:border-brand-orange"
            />
          </div>
          
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Category</label>
            <input
              type="text"
              name="category"
              required
              value={formData.category}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-brand-orange focus:border-brand-orange"
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Stock Quantity</label>
            <input
              type="number"
              name="stock_quantity"
              value={formData.stock_quantity}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-brand-orange focus:border-brand-orange"
            />
          </div>
        </div>
        
        <div className="flex items-center gap-2 pt-2">
          <input
            type="checkbox"
            id="is_bestseller"
            name="is_bestseller"
            checked={formData.is_bestseller}
            onChange={handleChange}
            className="h-4 w-4 text-brand-orange focus:ring-brand-orange border-gray-300 rounded"
          />
          <label htmlFor="is_bestseller" className="text-sm font-medium text-gray-700">
            Mark as Bestseller
          </label>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-6">
        <h2 className="text-xl font-serif text-gray-900 border-b border-brand-sand/30 pb-4">Product Attributes</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Material</label>
            <input
              type="text"
              name="material"
              value={formData.material}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-brand-orange focus:border-brand-orange"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Origin</label>
            <input
              type="text"
              name="origin"
              value={formData.origin}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-brand-orange focus:border-brand-orange"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">Care Instructions</label>
            <input
              type="text"
              name="care_instructions"
              value={formData.care_instructions}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-brand-orange focus:border-brand-orange"
            />
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-6">
        <div className="flex justify-between items-center border-b border-brand-sand/30 pb-4">
          <h2 className="text-xl font-serif text-gray-900">Images</h2>
        </div>
        
        <div className="space-y-4">
          <div className="flex flex-wrap gap-4">
            {formData.images.filter((img: string) => img.trim() !== "").map((img: string, index: number) => (
              <div key={index} className="relative group w-32 h-32 rounded-lg border border-gray-200 overflow-hidden bg-gray-50">
                <Image src={img} width={128} height={128} alt={`Product ${index + 1}`} className="w-full h-full object-cover" />
                <button 
                  type="button" 
                  onClick={() => removeImage(index)}
                  aria-label={`Remove image ${index + 1}`}
                  title={`Remove image ${index + 1}`}
                  className="absolute top-1 right-1 p-1.5 bg-white/90 text-red-500 hover:text-red-700 rounded-md shadow-sm opacity-0 group-hover:opacity-100 transition-opacity focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:outline-none focus-visible:opacity-100"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
            
            <label className="w-32 h-32 flex flex-col items-center justify-center gap-2 border-2 border-dashed border-gray-300 rounded-lg hover:border-brand-orange hover:bg-orange-50/50 cursor-pointer transition-colors bg-gray-50">
              {uploadingImage ? (
                <Loader2 className="w-6 h-6 text-brand-orange animate-spin" />
              ) : (
                <>
                  <Upload className="w-6 h-6 text-gray-400" />
                  <span className="text-xs text-gray-500 font-medium text-center px-2">Upload Image</span>
                </>
              )}
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleFileUpload} 
                disabled={uploadingImage}
                className="hidden" 
              />
            </label>
          </div>

          <div className="pt-4 border-t border-gray-100 mt-6">
            <p className="text-sm font-medium text-gray-700 mb-2">Or paste image URL directly:</p>
            <div className="flex gap-2">
              <input
                type="text"
                id="manual-url"
                placeholder="https://example.com/image.jpg"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-brand-orange focus:border-brand-orange text-sm"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    const input = e.currentTarget;
                    if (input.value.trim()) {
                      setFormData(prev => ({ ...prev, images: [...prev.images, input.value.trim()] }));
                      input.value = '';
                    }
                  }
                }}
              />
              <button 
                type="button" 
                onClick={() => {
                  const input = document.getElementById('manual-url') as HTMLInputElement;
                  if (input.value.trim()) {
                    setFormData(prev => ({ ...prev, images: [...prev.images.filter((i: string) => i.trim() !== ''), input.value.trim()] }));
                    input.value = '';
                  }
                }}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md text-sm font-medium"
              >
                Add URL
              </button>
            </div>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Upload directly to Supabase storage, or paste external URLs. Note: Ensure you have a Supabase storage bucket named &apos;products&apos; and it is set to public.
        </p>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm space-y-6">
        <div className="flex justify-between items-center border-b border-brand-sand/30 pb-4">
          <h2 className="text-xl font-serif text-gray-900">Variants (e.g. Sizes)</h2>
          <button 
            type="button" 
            onClick={addVariant}
            className="text-sm text-brand-orange hover:text-brand-orange/90 flex items-center"
          >
            <Plus className="w-4 h-4 mr-1" /> Add Variant
          </button>
        </div>
        
        <div className="space-y-4">
          {formData.variants.map((variant: { size: string; price: number }, index: number) => (
            <div key={index} className="flex gap-4 items-end bg-gray-50 p-4 rounded-lg">
              <div className="flex-1 space-y-1">
                <label className="block text-xs font-medium text-gray-500">Size / Name</label>
                <input
                  type="text"
                  value={variant.size}
                  onChange={(e) => handleVariantChange(index, 'size', e.target.value)}
                  placeholder="e.g. Small"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-brand-orange focus:border-brand-orange"
                />
              </div>
              <div className="flex-1 space-y-1">
                <label className="block text-xs font-medium text-gray-500">Price (£)</label>
                <input
                  type="number"
                  step="0.01"
                  value={variant.price}
                  onChange={(e) => handleVariantChange(index, 'price', parseFloat(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-brand-orange focus:border-brand-orange"
                />
              </div>
              <button 
                type="button" 
                onClick={() => removeVariant(index)}
                aria-label={variant.size ? `Remove variant ${variant.size}` : "Remove variant"}
                title={variant.size ? `Remove variant ${variant.size}` : "Remove variant"}
                className="p-2 mb-0.5 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-md focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:outline-none"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          ))}
          {formData.variants.length === 0 && (
            <p className="text-sm text-gray-500">No variants added. Product will use the base price.</p>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-4 pb-12">
        <button
          type="button"
          onClick={() => router.back()}
          className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 font-medium"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 bg-brand-orange text-white rounded-md hover:bg-brand-orange/90 font-medium disabled:opacity-50"
        >
          {loading ? "Saving..." : isEdit ? "Update Product" : "Create Product"}
        </button>
      </div>
    </form>
  );
}
