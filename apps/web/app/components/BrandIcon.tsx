import Logo from "../assets/holoyotei_alpha.svg";

export interface BrandIconProps {
  width?: number;
  height?: number;
}

export const BrandIcon = ({ width, height }: BrandIconProps) => {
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
