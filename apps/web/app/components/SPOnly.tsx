import React, { PropsWithChildren, useEffect, useState } from "react";

export const SPOnly: React.FC<PropsWithChildren> = ({ children }) => {
    const [sp, setSp] = useState(false);
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 1024) {
                setSp(true);
            } else {
                setSp(false);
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
