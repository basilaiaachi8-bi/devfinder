import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const rawUsername = searchParams.get("username");
  const username = rawUsername ? rawUsername.trim() : "";

  if (!username) {
    return NextResponse.json(
      { error: "Username is required" },
      { status: 400 }
    );
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "devfinder-app",
        },
        cache: "no-store",
      }
    );

    if (response.status === 404) {
      return NextResponse.json(
        { error: "User not found" },
        { status: 404 }
      );
    }

    if (!response.ok) {
      return NextResponse.json(
        { error: "Failed to fetch GitHub user" },
        { status: response.status }
      );
    }

    const data = await response.json();

    return NextResponse.json({
      login: data.login,
      name: data.name,
      avatar_url: data.avatar_url,
      html_url: data.html_url,
      bio: data.bio,
      public_repos: data.public_repos,
      followers: data.followers,
      following: data.following,
      location: data.location,
      blog: data.blog,
      twitter_username: data.twitter_username,
      company: data.company,
      created_at: data.created_at,
    });
  } catch (error) {
    console.error("GitHub Route Handler error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}