import React from "react";
import Header from "../common/Header";
import Footer from "../common/Footer";
import ProductData from "../../Data/ProductData";
import { Link } from "react-router-dom";

export default function Product() {
  return (
    <div className="min-h-screen bg-slate-50">
      <main className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
              Our Products
            </p>
            <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Explore our featured collection
            </h1>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {ProductData.map((product) => (
              <div
                key={product.id}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/70 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
                    {product.badge}
                  </span>
                  <span className="text-sm font-medium text-slate-500">
                    {product.category}
                  </span>
                </div>

                <div className="mb-4 flex h-32 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-100 to-blue-50 text-5xl">
                  {product.title.includes("Headphones") && "🎧"}
                  {product.title.includes("Watch") && "⌚"}
                  {product.title.includes("Speaker") && "🔊"}
                  {product.title.includes("Stand") && "💻"}
                  {product.title.includes("Mouse") && "🖱️"}
                  {product.title.includes("Keyboard") && "⌨️"}
                </div>

                <h2 className="mb-2 text-xl font-semibold text-slate-900">
                  {product.title}
                </h2>
                <p className="mb-4 text-sm leading-6 text-slate-600">
                  {product.description}
                </p>
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-2xl font-bold text-slate-900">
                    {product.price}
                  </span>

                  <Link to={`/product/${product.id}`}>
                    <button className="rounded-lg bg-slate-900 px-4 py-2.5 font-semibold text-white transition hover:bg-slate-700">
                      View Details
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
