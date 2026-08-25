"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Category = { id: string; name: string };

type ProductPayload = {
  name: string;
  slug: string;
  description: string;
  price: number;
  imageUrl: string;
  stock: number;
  categoryId: string;
  isActive: boolean;
};

type ProductFormProps = {
  categories: Category[];
  submitLabel: string;
  endpoint: string;
  method: "POST" | "PATCH";
  initialValues?: ProductPayload;
};

const defaultValues: ProductPayload = {
  name: "",
  slug: "",
  description: "",
  price: 0,
  imageUrl: "",
  stock: 0,
  categoryId: "",
  isActive: true,
};

export default function ProductForm({
  categories,
  submitLabel,
  endpoint,
  method,
  initialValues,
}: ProductFormProps) {
  const [values, setValues] = useState<ProductPayload>(initialValues ?? defaultValues);
  const [file, setFile] = useState<File | null>(null);
  const [uploadError, setUploadError] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  const uploadImage = async () => {
    if (!file) return values.imageUrl;

    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/admin/upload", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const data = (await response.json()) as { error?: string };
      const message = data.error || "Upload failed";
      setUploadError(message);
      return values.imageUrl;
    }

    const data = (await response.json()) as { imageUrl: string };
    setUploadError("");
    return data.imageUrl;
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const imageUrl = await uploadImage();

      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, imageUrl }),
      });

      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        setError(data.error || "Unable to save product");
        return;
      }

      setSuccess("Product saved successfully");
      router.push("/admin/products");
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-xl border p-4">
      <input
        required
        className="w-full rounded border p-3"
        placeholder="Product name"
        value={values.name}
        onChange={(event) => setValues((prev) => ({ ...prev, name: event.target.value }))}
      />
      <input
        required
        className="w-full rounded border p-3"
        placeholder="Slug (lowercase-with-hyphens)"
        value={values.slug}
        onChange={(event) => setValues((prev) => ({ ...prev, slug: event.target.value }))}
      />
      <textarea
        required
        className="w-full rounded border p-3"
        placeholder="Description"
        rows={4}
        value={values.description}
        onChange={(event) => setValues((prev) => ({ ...prev, description: event.target.value }))}
      />
      <input
        required
        type="number"
        min={0.01}
        step="0.01"
        className="w-full rounded border p-3"
        placeholder="Price"
        value={values.price}
        onChange={(event) => setValues((prev) => ({ ...prev, price: Number(event.target.value) }))}
      />
      <input
        required
        type="number"
        min={0}
        className="w-full rounded border p-3"
        placeholder="Stock"
        value={values.stock}
        onChange={(event) => setValues((prev) => ({ ...prev, stock: Number(event.target.value) }))}
      />
      <select
        required
        className="w-full rounded border p-3"
        value={values.categoryId}
        onChange={(event) => setValues((prev) => ({ ...prev, categoryId: event.target.value }))}
      >
        <option value="">Select category</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>

      <input
        className="w-full rounded border p-3"
        placeholder="Image URL"
        value={values.imageUrl}
        onChange={(event) => setValues((prev) => ({ ...prev, imageUrl: event.target.value }))}
      />
      <input type="file" accept="image/*" onChange={(event) => setFile(event.target.files?.[0] ?? null)} />

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={values.isActive}
          onChange={(event) => setValues((prev) => ({ ...prev, isActive: event.target.checked }))}
        />
        Product is active
      </label>

      {uploadError ? <p className="text-sm text-amber-700">Upload fallback: {uploadError}</p> : null}
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      {success ? <p className="text-sm text-green-700">{success}</p> : null}

      <button disabled={saving} className="rounded bg-green-700 px-4 py-2 text-white hover:bg-green-800 disabled:opacity-70">
        {saving ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}
