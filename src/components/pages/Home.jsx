import React, { useState } from "react";
import { FaPlusCircle } from "react-icons/fa";
import FaqData from "../../Data/FaqData";
import { FaMinusCircle } from "react-icons/fa";
import Header from "../common/Header";
import Footer from "../common/Footer";

export default function Home() {
  let [openAns, setOpenAns] = useState(0);

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-4xl border border-slate-200 bg-white p-8 shadow-[0_20px_60px_-15px_rgba(15,23,42,0.12)] sm:p-10 lg:p-12">
          <div className="mb-8 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
              FAQ
            </p>
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FaqData.map((obj, idx) => {
              return (
                <div
                  key={idx}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50"
                >
                  <h3
                    onClick={() => setOpenAns(obj.id == openAns ? 0 : obj.id)}
                    className="flex cursor-pointer items-center justify-between bg-white px-4 py-4 text-left text-[18px] font-semibold text-slate-800 transition hover:bg-slate-100"
                  >
                    <span>{obj.question}</span>
                    <span className="ml-3 text-blue-600">
                      {obj.id == openAns ? <FaMinusCircle /> : <FaPlusCircle />}
                    </span>
                  </h3>
                  <p
                    className={`px-4 pb-4 text-sm leading-7 text-slate-600 ${obj.id == openAns ? "block" : "hidden"}`}
                  >
                    {obj.answer}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
