import { useFetcher, useLocation } from "@remix-run/react";

export const useSwitchLocal = (callback?: string) => {
  const fetcher = useFetcher();
  const location = useLocation();

  callback = callback || location.pathname;

  return (lng: string) => {
    const formData = new FormData();
    formData.append("lng", lng);
    formData.append("callback", callback);
    fetcher.submit(formData, { method: "post", action: "/api/locales" });
  };
};
