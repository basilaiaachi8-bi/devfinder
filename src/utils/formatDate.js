export function formatJoinedDate(isoDateString) {
  if (!isoDateString) return "";

  const date = new Date(isoDateString);
  if (Number.isNaN(date.getTime())) return "";

  const day = date.getUTCDate();
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const month = months[date.getUTCMonth()];
  const year = date.getUTCFullYear();

  return `Joined ${day} ${month} ${year}`;
}