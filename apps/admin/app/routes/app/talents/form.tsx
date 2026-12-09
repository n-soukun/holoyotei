import { useForm } from "@tanstack/react-form";
import * as z from "zod";

import { Button } from "~/components/ui/button";
import { Card, CardContent, CardFooter } from "~/components/ui/card";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "~/components/ui/field";
import { Input } from "~/components/ui/input";
import { Switch } from "~/components/ui/switch";
import { toDateInputValue } from "~/lib/utils";

export const formSchema = z.object({
  nameJp: z.string().min(1, "Name (JP) is required"),
  nameEn: z.string().min(1, "Name (EN) is required"),
  birthday: z.string(),
  debut: z.string(),
  youtubeChannelUrl: z.url(),
  isGraduated: z.boolean(),
  isGroup: z.boolean(),
});

/**
 * action で受け取ったフォーム（data に JSON 文字列）を検証する。
 * JSON として読めない場合も、入力が不正として扱う。
 */
export function parseTalentFormData(formData: FormData) {
  let value: unknown = null;
  try {
    value = JSON.parse(String(formData.get("data") ?? "null"));
  } catch {
    // 不正な JSON は下の検証で失敗にする
  }
  return formSchema.safeParse(value);
}

export function TalentForm({
  defaultValues,
  onSubmit,
}: {
  defaultValues?: Partial<z.infer<typeof formSchema>>;
  onSubmit?: (values: z.infer<typeof formSchema>) => void;
}) {
  const form = useForm({
    defaultValues: {
      nameJp: "",
      nameEn: "",
      birthday: toDateInputValue(new Date().toISOString()),
      debut: toDateInputValue(new Date().toISOString()),
      youtubeChannelUrl: "",
      isGraduated: false,
      isGroup: false,
      ...defaultValues,
    },
    validators: {
      onSubmit: formSchema,
    },
    onSubmit: async ({ value }) => {
      onSubmit?.(value);
    },
  });

  return (
    <Card>
      <CardContent>
        <form
          id="create-talent-form"
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        >
          <FieldGroup>
            <form.Field
              name="nameJp"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field>
                    <FieldLabel>名前 (JP)</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      placeholder="ときのそら"
                      autoComplete="off"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            />
            <form.Field
              name="nameEn"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field>
                    <FieldLabel>名前 (EN)</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      placeholder="Tokino Sora"
                      autoComplete="off"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            />
            <form.Field
              name="birthday"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field>
                    <FieldLabel>誕生日</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) =>
                        e.target.value
                          ? field.handleChange(e.target.value)
                          : null
                      }
                      aria-invalid={isInvalid}
                      autoComplete="off"
                      type="date"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            />
            <form.Field
              name="debut"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field>
                    <FieldLabel>デビュー日</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) =>
                        e.target.value
                          ? field.handleChange(e.target.value)
                          : null
                      }
                      aria-invalid={isInvalid}
                      autoComplete="off"
                      type="date"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            />
            <form.Field
              name="youtubeChannelUrl"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field>
                    <FieldLabel>YouTubeチャンネルのURL</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      placeholder="https://www.youtube.com/..."
                      autoComplete="off"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            />
            <form.Field
              name="isGraduated"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field orientation="horizontal" data-invalid={isInvalid}>
                    <FieldContent>
                      <FieldLabel htmlFor="form-tanstack-switch-isGraduated">
                        卒業済み
                      </FieldLabel>
                      <FieldDescription>
                        タレントが卒業している場合はオンにしてください。
                      </FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </FieldContent>
                    <Switch
                      id="form-tanstack-switch-isGraduated"
                      name={field.name}
                      checked={field.state.value}
                      onCheckedChange={field.handleChange}
                      aria-invalid={isInvalid}
                    />
                  </Field>
                );
              }}
            />
            <form.Field
              name="isGroup"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field orientation="horizontal" data-invalid={isInvalid}>
                    <FieldContent>
                      <FieldLabel htmlFor="form-tanstack-switch-isGroup">
                        グループ
                      </FieldLabel>
                      <FieldDescription>
                        タレントがグループの場合はオンにしてください。
                      </FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </FieldContent>
                    <Switch
                      id="form-tanstack-switch-isGroup"
                      name={field.name}
                      checked={field.state.value}
                      onCheckedChange={field.handleChange}
                      aria-invalid={isInvalid}
                    />
                  </Field>
                );
              }}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal" className="justify-end">
          <Button type="button" variant="outline" onClick={() => form.reset()}>
            リセット
          </Button>
          <Button type="submit" form="create-talent-form">
            保存
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
