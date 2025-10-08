export interface TimeTextProps {
  sec: number;
}

export const TimeText = ({ sec }: TimeTextProps) => {
  const zero = (num: number) => String(num).padStart(2, "0");
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;

  if (h > 0) {
    return (
      <span>
        {h}:{zero(m)}:{zero(s)}
      </span>
    );
  } else {
    return (
      <span>
        {m}:{zero(s)}
      </span>
    );
  }
};
