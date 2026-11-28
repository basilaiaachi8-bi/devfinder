import DevfinderClient from "@/components/DevfinderClient";
import { fetchGitHubUser } from "@/lib/github";

const DEFAULT_USERNAME = "octocat";

async function getInitialUser(username) {
  try {
    const result = await fetchGitHubUser(username, { revalidate: 300 });
    return result.data || null;
  } catch {
    return null;
  }
}

export default async function HomePage() {
  const initialUser = await getInitialUser(DEFAULT_USERNAME);

  return <DevfinderClient initialUser={initialUser} />;
}