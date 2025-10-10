import { useSetAtom } from "jotai";
import { MouseEventHandler } from "react";
import { holoTvPlayingAtom } from "../atoms/holotv.atom";

export interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {}

export const Link = (props: LinkProps) => {
    const setPlaying = useSetAtom(holoTvPlayingAtom);

    const handleClick: MouseEventHandler<HTMLAnchorElement> = (e) => {
        props.onClick?.(e);
        setPlaying(false);
    };

    return (
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
        <a {...props} onClick={handleClick}>
            {props.children}
        </a>
    );
};
