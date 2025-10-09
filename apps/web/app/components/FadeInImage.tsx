import React, { useState } from "react";
import { clsx } from "clsx";

export const FadeInImage: React.FC<{ src: string; alt?: string; className?: string }> = ({
    src,
    alt = "",
    className = "",
}) => {
    const [loaded, setLoaded] = useState(false);

    return (
        <img
            src={src}
            alt={alt}
            onLoad={() => setLoaded(true)}
            className={clsx(" transition-opacity", loaded ? "opacity-100" : "opacity-0", className)}
        />
    );
};
