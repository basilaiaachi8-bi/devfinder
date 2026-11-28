import { NextResponse } from "next/server";
import { fetchGitHubUser } from "@/lib/github";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username");

  try {
    const result = await fetchGitHubUser(username, { revalidate: 0 });

    if (!result.data) {
      return NextResponse.json(
        { error: result.error },
        { status: result.status }
      );
    }

    return NextResponse.json(result.data);
  } catch (error) {
    console.error("GitHub Route Handler error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}