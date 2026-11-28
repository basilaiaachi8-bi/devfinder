export async function fetchGitHubUser(username, { revalidate = 300 } = {}) {
  const cleanUsername = typeof username === "string" ? username.trim() : "";
  if (!cleanUsername) {
    return { status: 400, data: null, error: "Username is required" };
  }

  const response = await fetch(
    `https://api.github.com/users/${encodeURIComponent(cleanUsername)}`,
    {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "devfinder-app",
      },
      next: { revalidate },
    }
  );

  if (response.status === 404) {
    return { status: 404, data: null, error: "User not found" };
  }

  if (!response.ok) {
    return {
      status: response.status,
      data: null,
      error: "Failed to fetch GitHub user",
    };
  }

  const raw = await response.json();

  return {
    status: 200,
    data: {
      login: raw.login,
      name: raw.name,
      avatar_url: raw.avatar_url,
      html_url: raw.html_url,
      bio: raw.bio,
      public_repos: raw.public_repos,
      followers: raw.followers,
      following: raw.following,
      location: raw.location,
      blog: raw.blog,
      twitter_username: raw.twitter_username,
      company: raw.company,
      created_at: raw.created_at,
    },
    error: null,
  };
}