"use client";

import { useAtom } from "jotai";
import { useState } from "react";
import ReactPlayer from "react-player";
import { holotvPlayerVolumeAtom } from "~/atoms/holotvPlayer.atom";
import { useHoloTV } from "~/hooks/useHoloTV";
import { useNonce } from "~/hooks/useNonce";

export function HoloTVPlayerWidget() {
    const nonce = useNonce();
    const { program, isPlaying, setPlaying } = useHoloTV();
    const [volume, setVolume] = useAtom(holotvPlayerVolumeAtom);
    const [muted, setMuted] = useState(true);
    const [actuallyPlaying, setActuallyPlaying] = useState(false);

    const handleVolumeChange = (e: React.SyntheticEvent<HTMLVideoElement, Event>) => {
        const target = e.target as HTMLVideoElement;
        setVolume(target.volume);
        setMuted(target.muted);
    };

    const handleError = (e: any) => {
        console.error("Error playing video:", e);
    };

    const handlePlaying = () => {
        setActuallyPlaying(true);
        setPlaying(true);
    };

    const handlePause = () => {
        setActuallyPlaying(false);
        setPlaying(false);
    };

    const _muted = isPlaying !== actuallyPlaying ? true : muted;

    return (
        <>
            {program ? (
                <ReactPlayer
                    src={program.url}
                    controls={true}
                    style={{ width: "100%", height: "100%" }}
                    nonce={nonce}
                    muted={_muted}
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
                />
            ) : (
                <div style={{ width: "100%", height: "100%" }} nonce={nonce}></div>
            )}
        </>
    );
}
