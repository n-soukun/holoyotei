import { useFormattedDate } from "~/hooks/useFormattedDate";

export interface DateTextProps {
  date: Date;
  type: "full" | "short" | "relative";
}

export const DateText = ({ date, type }: DateTextProps) => {
  const getFormattedDate = useFormattedDate();
  return <span>{getFormattedDate(date, type)}</span>;
};
