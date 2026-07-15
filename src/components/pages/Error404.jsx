import React from "react";

export default function Error404() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-[0_20px_60px_-15px_rgba(15,23,42,0.15)] sm:p-12">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
          404 Error
        </p>
        <h1 className="mb-4 text-4xl font-bold text-slate-900 sm:text-5xl">
          Page not found
        </h1>
        <p className="mb-8 text-lg leading-8 text-slate-600">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>
        <a
          href="/"
          className="inline-flex rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Go back home
        </a>
      </div>
    </div>
  );
}
