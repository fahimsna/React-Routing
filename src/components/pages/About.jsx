import React from "react";
import Header from "../common/Header";
import Footer from "../common/Footer";

const highlights = [
  {
    title: "Trusted by clients",
    text: "We build reliable digital experiences with focus and care.",
  },
  {
    title: "Modern approach",
    text: "Our solutions combine clean design with practical functionality.",
  },
  {
    title: "Long-term support",
    text: "We stay involved to help your product grow and improve.",
  },
];

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50">
      

      <main className="px-4 py-12 sm:px-6 lg:px-8">
        <section className="mx-auto max-w-6xl rounded-4xl border border-slate-200 bg-white p-8 shadow-[0_20px_60px_-15px_rgba(15,23,42,0.12)] lg:p-12">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
                About Us
              </p>
              <h1 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl">
                We create thoughtful digital experiences.
              </h1>
              <p className="text-lg leading-8 text-slate-600">
                We are a creative team focused on building modern websites and
                products that feel polished, useful, and easy to use.
              </p>
            </div>

            <div className="rounded-3xl bg-slate-900 p-8 text-white">
              <h2 className="mb-4 text-2xl font-semibold">Why choose us?</h2>
              <p className="text-slate-300 leading-7">
                Our work blends strategy, design, and development to help
                businesses stand out and connect better with their audience.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
              >
                <h3 className="mb-2 text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-sm leading-6 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      
    </div>
  );
}
