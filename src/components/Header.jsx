"use client";

export default function Header({ theme, onToggleTheme }) {
  const isDark = theme === "dark";

  return (
    <header className="flex items-center justify-between">
      <a
        href="/"
        className="text-[26px] font-bold leading-[38.51px] tracking-normal transition-colors"
        style={{ color: "var(--logo-color)" }}
      >
        devfinder
      </a>

      <button
        type="button"
        onClick={onToggleTheme}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className="group flex cursor-pointer items-center gap-4 text-[13px] font-bold uppercase tracking-[2.5px] transition-colors"
        style={{ color: "var(--toggle-color)" }}
      >
        <span className="transition-colors group-hover:opacity-80">
          {isDark ? "LIGHT" : "DARK"}
        </span>

        {isDark ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:rotate-12"
          >
            <path d="M12 17.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11Zm0-15a1 1 0 0 1 1 1v1a1 1 0 1 1-2 0V3.5a1 1 0 0 1 1-1Zm0 17a1 1 0 0 1 1 1V22a1 1 0 1 1-2 0v-1a1 1 0 0 1 1-1ZM4.22 5.64a1 1 0 0 1 1.41 0l.71.7a1 1 0 1 1-1.41 1.42l-.71-.71a1 1 0 0 1 0-1.41Zm13.43 13.44a1 1 0 0 1 1.42 0l.7.7a1 1 0 1 1-1.41 1.42l-.71-.71a1 1 0 0 1 0-1.41ZM2 12a1 1 0 0 1 1-1h1a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1Zm17 0a1 1 0 0 1 1-1h1a1 1 0 1 1 0 2h-1a1 1 0 0 1-1-1ZM6.34 17.66a1 1 0 0 1 0 1.41l-.7.71a1 1 0 0 1-1.42-1.41l.71-.71a1 1 0 0 1 1.41 0Zm12.73-12.73a1 1 0 0 1 0 1.41l-.71.71a1 1 0 1 1-1.41-1.41l.7-.71a1 1 0 0 1 1.42 0Z" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="transition-transform duration-200 group-hover:-rotate-12"
          >
            <path d="M21 14.79A9 9 0 0 1 9.21 3a9 9 0 1 0 11.79 11.79Z" />
          </svg>
        )}
      </button>
    </header>
  );
}