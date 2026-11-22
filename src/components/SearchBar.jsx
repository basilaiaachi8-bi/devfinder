"use client";

import { useState } from "react";

export default function SearchBar({ onSearch, hasError, isLoading, onClearError }) {
  const [query, setQuery] = useState("");

  const handleChange = (e) => {
    setQuery(e.target.value);
    if (hasError && onClearError) {
      onClearError();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    onSearch(trimmed);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center justify-between gap-2 rounded-[15px] py-[7px] pl-4 pr-[7px] sm:gap-4 sm:py-[9.5px] sm:pl-8 sm:pr-[10px]"
      style={{
        backgroundColor: "var(--bg-card)",
        boxShadow: "var(--card-shadow)",
      }}
    >
      <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-6">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0079FF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-5 w-5 shrink-0 sm:h-6 sm:w-6"
        >
          <circle cx="11" cy="11" r="7.5" />
          <path d="m20 20-3.6-3.6" />
        </svg>

        <input
          type="text"
          value={query}
          onChange={handleChange}
          placeholder="Search GitHub username..."
          aria-label="Search GitHub username"
          className="w-full min-w-0 bg-transparent text-[13px] leading-[25px] outline-none sm:text-[18px] placeholder:opacity-80"
          style={{ color: "var(--text-primary)" }}
        />
      </div>

      <div className="flex shrink-0 items-center gap-3 sm:gap-6">
        {hasError && (
          <span className="text-[13px] font-bold leading-[19.25px] text-[#F74646] sm:text-[15px] sm:leading-[22.22px]">
            No results
          </span>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="cursor-pointer rounded-[10px] bg-[#0079FF] px-4 py-3 text-[14px] font-bold leading-[20.73px] text-white transition-colors hover:bg-[#60ABFF] disabled:cursor-not-allowed disabled:opacity-70 sm:px-6 sm:py-[12.5px] sm:text-[16px] sm:leading-[23.69px]"
        >
          {isLoading ? "..." : "Search"}
        </button>
      </div>
    </form>
  );
}