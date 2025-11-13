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

export function LoginForm({
    className,
    ...props
}: React.ComponentProps<"div">) {
    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <Card>
                <CardHeader>
                    <CardTitle>ログイン</CardTitle>
                    <CardDescription>
                        Auth0で管理者アカウントにログインしてください。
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
