import React, { PropsWithChildren, useEffect, useState } from "react";

interface SPOnlyProps {
    pc?: boolean;
    children: React.ReactNode;
}

export const SPOnly: React.FC<SPOnlyProps> = ({ pc = false, children }) => {
    const [sp, setSp] = useState(false);
    useEffect(() => {
        const handleResize = () => {
            if (pc) {
                if (window.innerWidth >= 1024) {
                    setSp(true);
                } else {
                    setSp(false);
                }
            } else {
                if (window.innerWidth < 1024) {
                    setSp(true);
                } else {
                    setSp(false);
                }
            }
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    if (!sp) {
        return null;
    }

    return <>{children}</>;
};
