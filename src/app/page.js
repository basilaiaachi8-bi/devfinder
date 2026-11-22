"use client";

import { useState, useEffect, useCallback } from "react";
import { useTheme } from "@/hooks/useTheme";
import Header from "@/components/Header";
import SearchBar from "@/components/SearchBar";
import UserCard from "@/components/UserCard";

const DEFAULT_USERNAME = "octocat";

export default function HomePage() {
  const { theme, toggleTheme } = useTheme();
  const [user, setUser] = useState(null);
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const fetchUser = useCallback(async (username, { keepCurrentOnError = true } = {}) => {
    setIsLoading(true);
    setHasError(false);

    try {
      const res = await fetch(
        `/api/github?username=${encodeURIComponent(username)}`
      );

      if (!res.ok) {
        setHasError(true);
        if (!keepCurrentOnError) {
          setUser(null);
        }
        return;
      }

      const data = await res.json();
      setUser(data);
      setHasError(false);
    } catch {
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUser(DEFAULT_USERNAME, { keepCurrentOnError: false });
  }, [fetchUser]);

  const handleSearch = (username) => {
    fetchUser(username, { keepCurrentOnError: true });
  };

  const handleClearError = () => {
    setHasError(false);
  };

  return (
    <main className="min-h-screen px-6 py-8 sm:px-10 sm:py-20 lg:flex lg:items-center lg:justify-center lg:py-12">
      <div className="mx-auto flex w-full max-w-[573px] flex-col gap-6 lg:max-w-[730px]">
        <Header theme={theme} onToggleTheme={toggleTheme} />

        <SearchBar
          onSearch={handleSearch}
          hasError={hasError}
          isLoading={isLoading}
          onClearError={handleClearError}
        />

        <UserCard user={user} theme={theme} />
      </div>
    </main>
  );
}