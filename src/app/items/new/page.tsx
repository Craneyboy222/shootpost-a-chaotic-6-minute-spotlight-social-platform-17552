"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function NewItemPage(){
  const [title,setTitle] = useState("");
  const [description,setDescription] = useState("");
  const [error,setError] = useState<string|null>(null);
  const router = useRouter();
  const createItem = async () => {
    setError(null);
    const res = await fetch("/api/items", { method: "POST", headers: { "Content-Type":"application/json" }, body: JSON.stringify({ title, description }) });
    if (!res.ok) { setError("Failed to create item"); return; }
    router.push("/items");
  };
  return (
    <main className="max-w-xl mx-auto p-6 space-y-4">
      <h1 className="text-2xl font-bold">Create Item</h1>
      {error && <div className="text-red-600">{error}</div>}
      <input className="border rounded w-full px-3 py-2" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} />
      <textarea className="border rounded w-full px-3 py-2" placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} />
      <button className="px-4 py-2 rounded bg-blue-600 text-white" onClick={createItem}>Create</button>
    </main>
  );
}
