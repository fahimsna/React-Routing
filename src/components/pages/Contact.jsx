import React from "react";
import Header from "../common/Header";
import Footer from "../common/Footer";

export default function Contact() {
  return (
    <div className="min-h-screen bg-slate-50">
     

      <main className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl rounded-4xl border border-slate-200 bg-white p-8 shadow-[0_20px_60px_-15px_rgba(15,23,42,0.12)] lg:p-12">
          <div className="mb-10 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
              Contact Us
            </p>
            <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              We’d love to hear from you
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
              Reach out with your ideas, questions, or project goals. Our team
              is ready to help.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-3xl bg-slate-900 p-8 text-white">
              <h2 className="mb-4 text-2xl font-semibold">Get in touch</h2>
              <p className="mb-8 text-slate-300">
                Whether you need a new website, app, or design support, we’re
                here to guide you.
              </p>

              <div className="space-y-4 text-sm">
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-slate-300">hello@company.com</p>
                </div>
                <div>
                  <p className="font-semibold">Phone</p>
                  <p className="text-slate-300">+1 (555) 123-4567</p>
                </div>
                <div>
                  <p className="font-semibold">Address</p>
                  <p className="text-slate-300">
                    123 Business Avenue, New York, NY
                  </p>
                </div>
              </div>
            </div>

            <form className="space-y-5 rounded-3xl border border-slate-200 bg-slate-50 p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Full Name
                  </label>
                  <input
                    type="text"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Subject
                </label>
                <input
                  type="text"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
                  placeholder="What is this about?"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Message
                </label>
                <textarea
                  rows="5"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
                  placeholder="Tell us more about your project..."
                />
              </div>

              <button className="w-full rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </main>

      
    </div>
  );
}
