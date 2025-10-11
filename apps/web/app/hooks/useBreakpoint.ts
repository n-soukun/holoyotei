import { useEffect, useState } from "react";
import isMobile from "is-mobile";

const TAILWIND_SM = 640;
const TAILWIND_MD = 768;
const TAILWIND_LG = 1024;
const TAILWIND_XL = 1280;
const CUSTOM_XL = 1440;
const TAILWIND_2XL = 1536;

export const useBreakpoint = () => {
    const [width, setWidth] = useState(isMobile() ? 1024 : 1440);

    useEffect(() => {
        const handleResize = () => {
            setWidth(window.innerWidth);
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const sm = width >= TAILWIND_SM;
    const md = width >= TAILWIND_MD;
    const lg = width >= TAILWIND_LG;
    const xl = width >= TAILWIND_XL;
    const cxl = width >= CUSTOM_XL;
    const xxl = width >= TAILWIND_2XL;

    return { sm, md, lg, xl, cxl, xxl };
};
