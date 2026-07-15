import React from "react";
import { useParams, Link } from "react-router-dom";
import ProductData from "../../Data/ProductData";

export default function ProductDetails() {
  let { id } = useParams();
  let getMySingleProduct = ProductData.find((obj) => obj.id === Number(id));

  if (!getMySingleProduct) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-lg">
          <h1 className="mb-3 text-2xl font-bold text-slate-900">
            Product not found
          </h1>
          <p className="mb-6 text-slate-600">
            The requested product could not be found.
          </p>
          <Link
            to="/product"
            className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white"
          >
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-4xl border border-slate-200 bg-white p-8 shadow-[0_20px_60px_-15px_rgba(15,23,42,0.12)] lg:p-12">
        <div className="mb-6 flex items-center justify-between">
          <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
            {getMySingleProduct.badge}
          </span>
          <Link
            to="/product"
            className="text-sm font-semibold text-blue-600 hover:underline"
          >
            ← Back to Products
          </Link>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
              {getMySingleProduct.category}
            </p>
            <h1 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              {getMySingleProduct.title}
            </h1>
            <p className="mb-6 text-lg leading-8 text-slate-600">
              {getMySingleProduct.description}
            </p>
            <div className="flex items-center gap-4">
              <span className="text-3xl font-bold text-slate-900">
                {getMySingleProduct.price}
              </span>
              <button className="rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white">
                Add to Cart
              </button>
            </div>
          </div>

          <div className="flex h-80 items-center justify-center rounded-3xl bg-gradient-to-br from-slate-100 to-blue-50 text-7xl">
            {getMySingleProduct.title.includes("Headphones") && "🎧"}
            {getMySingleProduct.title.includes("Watch") && "⌚"}
            {getMySingleProduct.title.includes("Speaker") && "🔊"}
            {getMySingleProduct.title.includes("Stand") && "💻"}
            {getMySingleProduct.title.includes("Mouse") && "🖱️"}
            {getMySingleProduct.title.includes("Keyboard") && "⌨️"}
          </div>
        </div>
      </div>
    </div>
  );
}
