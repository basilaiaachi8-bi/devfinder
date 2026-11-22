export default function UserStats({ repos, followers, following, theme }) {
  const isDark = theme === "dark";

  const stats = [
    { label: "Repos", value: repos ?? 0 },
    { label: "Followers", value: followers ?? 0 },
    { label: "Following", value: following ?? 0 },
  ];

  return (
    <div
      className="grid grid-cols-3 rounded-[10px] px-4 py-[18px] text-center sm:px-8 sm:text-left"
      style={{
        backgroundColor: isDark ? "#141D2F" : "#F6F8FF",
      }}
    >
      {stats.map((item) => (
        <div key={item.label} className="flex flex-col gap-2 sm:gap-[1px]">
          <span
            className="text-[11px] leading-[16.29px] sm:text-[13px] sm:leading-[19.25px]"
            style={{ color: "var(--text-secondary)" }}
          >
            {item.label}
          </span>
          <span
            className="text-[16px] font-bold leading-[23.69px] sm:text-[22px] sm:leading-[32.58px]"
            style={{ color: "var(--text-primary)" }}
          >
            {item.value}
          </span>
        </div>
      ))}
    </div>
  );
}