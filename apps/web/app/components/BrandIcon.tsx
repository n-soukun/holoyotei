import LogoBlack from "../assets/holoyotei_alpha_black.png";
import LogoWhite from "../assets/holoyotei_alpha_white.png";

export interface BrandIconProps {
    width?: number;
    height?: number;
    theme?: "light" | "dark";
}

export const BrandIcon = ({ width, height, theme = "light" }: BrandIconProps) => {
    const Logo = theme === "light" ? LogoBlack : LogoWhite;
    // 36:11
    if (width) {
        const height = (width / 36) * 11;
        return <img src={Logo} alt="logo" width={width} height={height} />;
    } else if (height) {
        const width = (height / 11) * 36;
        return <img src={Logo} alt="logo" width={width} height={height} />;
    } else {
        return <img src={Logo} alt="logo" width="256px" height="78.222px" />;
    }
};
