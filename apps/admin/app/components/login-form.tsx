import { cn } from "~/lib/utils";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Field, FieldGroup } from "~/components/ui/field";
import { Alert, AlertDescription, AlertTitle } from "./ui/alert";
import { CircleX } from "lucide-react";

export interface LoginFormProps extends React.ComponentProps<"div"> {
  error?: string | null;
}

export function LoginForm({ className, error, ...props }: LoginFormProps) {
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      {error && (
        <Alert variant="destructive">
          <CircleX />
          <AlertTitle>エラー</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      <Card>
        <CardHeader>
          <CardTitle>ログイン</CardTitle>
          <CardDescription>
            管理者アカウントでログインしてください。
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action="/auth/auth0" method="post">
            <FieldGroup>
              <Field>
                <Button variant="outline" type="submit">
                  Auth0でログイン
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
