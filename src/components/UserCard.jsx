import { formatJoinedDate } from "@/utils/formatDate";
import UserStats from "./UserStats";
import UserLinks from "./UserLinks";

export default function UserCard({ user, theme }) {
  if (!user) return null;

  const displayName = user.name && user.name.trim() ? user.name : user.login;
  const bioText =
    user.bio && user.bio.trim() ? user.bio : "This profile has no bio";
  const isBioEmpty = !(user.bio && user.bio.trim());
  const joinedLabel = formatJoinedDate(user.created_at);

  return (
    <article
      className="rounded-[15px] px-6 py-8 sm:p-10 lg:p-12"
      style={{
        backgroundColor: "var(--bg-card)",
        boxShadow: "var(--card-shadow)",
      }}
    >
      <div className="flex flex-col gap-6 sm:gap-8 lg:flex-row lg:items-start lg:gap-[37px]">
        <img
          src={user.avatar_url}
          alt={`${displayName} avatar`}
          className="hidden h-[117px] w-[117px] shrink-0 rounded-full object-cover lg:block"
        />

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-5 sm:gap-[41px]">
            <img
              src={user.avatar_url}
              alt={`${displayName} avatar`}
              className="h-[70px] w-[70px] shrink-0 rounded-full object-cover sm:h-[117px] sm:w-[117px] lg:hidden"
            />

            <div className="flex min-w-0 flex-1 flex-col justify-between gap-0.5 lg:flex-row lg:items-baseline">
              <div className="min-w-0">
                <h1
                  className="truncate text-[16px] font-bold leading-[23.69px] sm:text-[26px] sm:leading-[38.51px]"
                  style={{ color: "var(--text-primary)" }}
                >
                  {displayName}
                </h1>
                <a
                  href={user.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block text-[13px] leading-[19.25px] text-[#0079FF] hover:underline sm:text-[16px] sm:leading-[23.69px]"
                >
                  @{user.login}
                </a>
              </div>

              <p
                className="mt-1 text-[13px] leading-[19.25px] sm:mt-0 sm:text-[15px] sm:leading-[22.22px]"
                style={{ color: "var(--text-muted)" }}
              >
                {joinedLabel}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-6 sm:mt-6 sm:gap-8 lg:mt-5">
            <p
              className="text-[13px] leading-[25px] sm:text-[15px]"
              style={{
                color: "var(--text-secondary)",
                opacity: isBioEmpty ? 0.75 : 1,
              }}
            >
              {bioText}
            </p>

            <UserStats
              repos={user.public_repos}
              followers={user.followers}
              following={user.following}
              theme={theme}
            />

            <UserLinks
              location={user.location}
              blog={user.blog}
              twitterUsername={user.twitter_username}
              company={user.company}
            />
          </div>
        </div>
      </div>
    </article>
  );
}