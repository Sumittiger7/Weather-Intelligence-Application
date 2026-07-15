import React from "react";

export default function SkeletonLoader() {
  return (
    <div className="w-full space-y-8 animate-pulse" id="skeleton-container">
      {/* Search and Hero Block skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white rounded-3xl border border-slate-100 p-8 shadow-sm">
        {/* Hero visual panel skeleton */}
        <div className="lg:col-span-5 h-[320px] bg-slate-200 rounded-2xl flex flex-col justify-between p-6">
          <div className="space-y-2">
            <div className="h-4 w-28 bg-slate-300 rounded-md"></div>
            <div className="h-8 w-48 bg-slate-300 rounded-md"></div>
            <div className="h-4 w-32 bg-slate-300 rounded-md"></div>
          </div>
          <div className="flex justify-between items-center">
            <div className="h-16 w-24 bg-slate-300 rounded-md"></div>
            <div className="h-16 w-16 bg-slate-300 rounded-full"></div>
          </div>
          <div className="h-6 w-full bg-slate-300 rounded-md"></div>
        </div>

        {/* Hero metrics panel skeleton */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <div className="h-3 w-36 bg-slate-200 rounded-md"></div>
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="flex items-center space-x-3 p-4 bg-slate-50 rounded-xl">
                <div className="h-10 w-10 bg-slate-200 rounded-full"></div>
                <div className="space-y-1.5 flex-1">
                  <div className="h-3 w-14 bg-slate-200 rounded-md"></div>
                  <div className="h-4 w-20 bg-slate-200 rounded-md"></div>
                </div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100">
            <div className="h-4 w-28 bg-slate-200 rounded-md mx-auto"></div>
            <div className="h-4 w-28 bg-slate-200 rounded-md mx-auto"></div>
          </div>
        </div>
      </div>

      {/* Recommendations engine skeleton */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm space-y-4">
        <div className="h-4 w-44 bg-slate-200 rounded-md"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2].map((n) => (
            <div key={n} className="flex items-start space-x-4 p-5 bg-slate-50 rounded-xl border border-slate-100">
              <div className="h-10 w-10 bg-slate-200 rounded-xl shrink-0"></div>
              <div className="space-y-2 flex-1">
                <div className="h-4 w-24 bg-slate-200 rounded-md"></div>
                <div className="h-3 w-full bg-slate-200 rounded-md"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 7-Day forecast cards skeleton */}
      <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm space-y-4">
        <div className="h-4 w-40 bg-slate-200 rounded-md"></div>
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-4">
          {[1, 2, 3, 4, 5, 6, 7].map((n) => (
            <div key={n} className="flex flex-col items-center p-4 bg-slate-50/50 rounded-2xl border border-slate-100 space-y-4">
              <div className="space-y-1.5 text-center w-full flex flex-col items-center">
                <div className="h-4.5 w-10 bg-slate-200 rounded-md"></div>
                <div className="h-3 w-14 bg-slate-200 rounded-md"></div>
              </div>
              <div className="h-12 w-12 bg-slate-200 rounded-full"></div>
              <div className="h-4 w-14 bg-slate-200 rounded-md"></div>
              <div className="h-3 w-10 bg-slate-200 rounded-md"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
