import { CircleX } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";

/** action が返したエラーの文言を表示する。message がなければ何も表示しない */
export function ActionError({ message }: { message?: string | null }) {
  if (!message) return null;
  return (
    <Alert variant="destructive" className="mb-4">
      <CircleX />
      <AlertTitle>エラー</AlertTitle>
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  );
}
