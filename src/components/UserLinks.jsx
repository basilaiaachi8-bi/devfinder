function normalizeUrl(url) {
  if (!url) return "";
  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export default function UserLinks({ location, blog, twitterUsername, company }) {
  const cleanLocation = location && location.trim() ? location.trim() : null;
  const cleanBlog = blog && blog.trim() ? blog.trim() : null;
  const cleanTwitter =
    twitterUsername && twitterUsername.trim()
      ? twitterUsername.trim().replace(/^@/, "")
      : null;
  const cleanCompany =
    company && company.trim()
      ? company.trim().replace(/^@+/, "")
      : null;

  const items = [
    {
      key: "location",
      label: cleanLocation || "Not Available",
      available: Boolean(cleanLocation),
      href: null,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="20"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="h-5 w-5 shrink-0"
        >
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
        </svg>
      ),
    },
    {
      key: "blog",
      label: cleanBlog || "Not Available",
      available: Boolean(cleanBlog),
      href: cleanBlog ? normalizeUrl(cleanBlog) : null,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className="h-5 w-5 shrink-0"
        >
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </svg>
      ),
    },
    {
      key: "twitter",
      label: cleanTwitter ? `@${cleanTwitter}` : "Not Available",
      available: Boolean(cleanTwitter),
      href: cleanTwitter ? `https://twitter.com/${cleanTwitter}` : null,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="17"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="h-5 w-5 shrink-0"
        >
          <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23Z" />
        </svg>
      ),
    },
    {
      key: "company",
      label: cleanCompany ? `@${cleanCompany}` : "Not Available",
      available: Boolean(cleanCompany),
      href: cleanCompany ? `https://github.com/${cleanCompany}` : null,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="h-5 w-5 shrink-0"
        >
          <path d="M12 2a2 2 0 0 0-2 2v16h12V8a2 2 0 0 0-2-2h-6V4a2 2 0 0 0-2-2ZM4 10a2 2 0 0 0-2 2v8h6v-8a2 2 0 0 0-2-2H4Zm8-4h6v12h-6V6Zm-6 6v6H4v-6h2Z" />
        </svg>
      ),
    },
  ];

  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-[19px]">
      {items.map((item) => (
        <li
          key={item.key}
          className="flex min-w-0 items-center gap-4 text-[13px] leading-[19.25px] sm:text-[15px] sm:leading-[22.22px]"
          style={{
            color: "var(--text-secondary)",
            opacity: item.available ? 1 : 0.5,
          }}
        >
          {item.icon}
          {item.available && item.href ? (
            <a
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="truncate hover:underline"
            >
              {item.label}
            </a>
          ) : (
            <span className="truncate">{item.label}</span>
          )}
        </li>
      ))}
    </ul>
  );
}