import { LoginForm } from "~/components/login-form";
import type { Route } from "./+types/login";

export async function loader({ request }: Route.LoaderArgs) {
  const url = new URL(request.url);
  const errorType = url.searchParams.get("error");

  if (!errorType) {
    return { error: null };
  }

  let error: string = "不明なエラーが発生しました。";
  if (errorType === "auth0") {
    error = "Auth0での認証に失敗しました。";
  } else if (errorType === "forbidden") {
    error = "このアカウントには管理者の権限がありません。";
  } else if (errorType === "unavailable") {
    error = "サーバーに接続できませんでした。しばらくしてからもう一度お試しください。";
  }

  return { error };
}

export default function Page({ loaderData }: Route.ComponentProps) {
  return (
    <div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
      <div className="w-full max-w-sm">
        <LoginForm error={loaderData.error} />
      </div>
    </div>
  );
}
