export const useFormattedNumber = () => {
    return (value: number) => {
        const digits = value.toString().length;
        if (digits <= 3) {
            return value;
        } else if (digits <= 4) {
            // JA: 1100
            return value;
        } else if (digits <= 5) {
            // JA: 1.1万
            return Math.floor((value / 10_000) * 10) / 10 + "万";
        } else if (digits <= 6) {
            // JA: 11万
            return Math.floor(value / 10_000) + "万";
        } else if (digits <= 7) {
            // JA: 110万
            return Math.floor(value / 1_000_000) + "万";
        } else if (digits <= 8) {
            // JA: 1.1億
            return Math.floor((value / 10_000_000) * 10) / 10 + "億";
        } else if (digits <= 9) {
            // JA: 11億
            return Math.floor(value / 100_000_000) + "億";
        } else {
            // JA: 110億
            return Math.floor(value / 100_000_000) + "億";
        }
    };
};
