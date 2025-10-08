import { useFetcher } from "@remix-run/react";

export const useAuthFetcher = () => {
  const fetcher = useFetcher();

  const login = () => {
    fetcher.submit(new FormData(), { method: "post", action: "/auth/auth0" });
  };

  const logout = () => {
    fetcher.submit(new FormData(), { method: "post", action: "/auth/logout" });
  };

  return { login, logout };
};
