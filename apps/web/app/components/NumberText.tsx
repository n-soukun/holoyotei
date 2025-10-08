import { useFormattedNumber } from "~/hooks/useFormattedNumber";

export interface NumberTextProps {
  value: number;
}

export const NumberText = ({ value }: NumberTextProps) => {
  const format = useFormattedNumber();
  return <span>{format(value)}</span>;
};
