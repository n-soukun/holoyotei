import { Form, useNavigation } from "react-router";

import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";

/**
 * 削除ボタン。押すと確認ダイアログを開き、「削除する」で action に POST する。
 * fields は一緒に送る hidden の値。
 */
export function ConfirmDeleteButton({
  action,
  title,
  description,
  fields,
}: {
  action: string;
  title: string;
  description: string;
  fields?: Record<string, string>;
}) {
  const navigation = useNavigation();
  const submitting =
    navigation.state !== "idle" && navigation.formAction === action;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button" variant="destructive">
          削除
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <Form method="post" action={action}>
          {Object.entries(fields ?? {}).map(([name, value]) => (
            <input key={name} type="hidden" name={name} value={value} />
          ))}
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">
                キャンセル
              </Button>
            </DialogClose>
            <Button type="submit" variant="destructive" disabled={submitting}>
              {submitting ? "削除中..." : "削除する"}
            </Button>
          </DialogFooter>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
