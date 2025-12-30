"use client";

import { useAtom } from "jotai";
import { useEffect, useState } from "react";
import ReactPlayer from "react-player";
import { holotvPlayerVolumeAtom } from "~/atoms/holotvPlayer.atom";
import { useHoloTV } from "~/hooks/useHoloTV";
import { useNonce } from "~/hooks/useNonce";

export function HoloTVPlayerWidget() {
    const nonce = useNonce();
    const { program, isPlaying, setPlaying } = useHoloTV();
    const [volume, setVolume] = useAtom(holotvPlayerVolumeAtom);
    const [muted, setMuted] = useState(true);

    useEffect(() => {
        setMuted(true);
    }, [program?.url]);

    const handleVolumeChange = (e: React.SyntheticEvent<HTMLVideoElement, Event>) => {
        const target = e.target as HTMLVideoElement;
        setVolume(target.volume);
        setMuted(target.muted);
    };

    const handleError = (e: any) => {
        console.error("Error playing video:", e);
    };

    const handleAbort = () => {
        console.warn("Video playback aborted");
    };

    const handlePlaying = () => {
        setPlaying(true);
    };

    const handlePause = () => {
        setPlaying(false);
    };

    return (
        <>
            {program ? (
                <ReactPlayer
                    src={program.url}
                    controls={true}
                    style={{ width: "100%", height: "100%" }}
                    nonce={nonce}
                    muted={muted}
                    volume={volume}
                    playing={isPlaying}
                    playsInline={true}
                    autoPlay={true}
                    pip={true}
                    config={{ youtube: { origin: window.location.origin } }}
                    onPause={handlePause}
                    onPlaying={handlePlaying}
                    onVolumeChange={handleVolumeChange}
                    onError={handleError}
                    onAbort={handleAbort}
                />
            ) : (
                <div style={{ width: "100%", height: "100%" }} nonce={nonce}></div>
            )}
        </>
    );
}
