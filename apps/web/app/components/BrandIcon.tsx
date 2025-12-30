import LogoBlack from "../assets/holoyotei_black.svg";
import LogoWhite from "../assets/holoyotei_white.svg";

export interface BrandIconProps {
    width?: number;
    height?: number;
}

export const BrandIcon = ({ width, height }: BrandIconProps) => {
    // 36:11
    let _width: number | string | undefined = width;
    let _height: number | string | undefined = height;
    if (_width) {
        _height = (_width / 36) * 11;
    } else if (_height) {
        _width = (_height / 11) * 36;
    } else {
        _width = "256px";
        _height = "78.222px";
    }

    return (
        <>
            <img className=" dark:hidden" src={LogoBlack} alt="logo" width={_width} height={_height} />
            <img className=" hidden dark:inline" src={LogoWhite} alt="logo" width={_width} height={_height} />
        </>
    );
};
