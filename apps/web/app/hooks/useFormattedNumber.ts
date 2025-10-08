import { useTranslation } from "react-i18next";

export const useFormattedNumber = () => {
  const { t } = useTranslation();

  return (value: number) => {
    const digits = value.toString().length;
    if (digits <= 3) {
      return value;
    } else if (digits <= 4) {
      // JA: 1100
      // EN: 1.1K
      return t("unit.z3", {
        ja: value,
        en: Math.floor((value / 1000) * 10) / 10,
      });
    } else if (digits <= 5) {
      // JA: 1.1万
      // EN: 11K
      return t("unit.z4", {
        ja: Math.floor((value / 10_000) * 10) / 10,
        en: Math.floor(value / 1_000),
      });
    } else if (digits <= 6) {
      // JA: 11万
      // EN: 110K
      return t("unit.z5", {
        ja: Math.floor(value / 10_000),
        en: Math.floor(value / 1_000),
      });
    } else if (digits <= 7) {
      // JA: 110万
      // EN: 1.1M
      return t("unit.z6", {
        ja: Math.floor(value / 1_000_000),
        en: Math.floor((value / 100_000) * 10) / 10,
      });
    } else if (digits <= 8) {
      // JA: 1.1億
      // EN: 11M
      return t("unit.z7", {
        ja: Math.floor((value / 10_000_000) * 10) / 10,
        en: Math.floor(value / 1_000_000),
      });
    } else if (digits <= 9) {
      // JA: 11億
      // EN: 110M
      return t("unit.z8", {
        ja: Math.floor(value / 100_000_000),
        en: Math.floor(value / 1_000_000),
      });
    } else {
      // JA: 110億
      // EN: 1.1B
      return t("unit.zn", {
        ja: Math.floor(value / 100_000_000),
        en: Math.floor((value / 100_000_000) * 10) / 10,
      });
    }
  };
};
