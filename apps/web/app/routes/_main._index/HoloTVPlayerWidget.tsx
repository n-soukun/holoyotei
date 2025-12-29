import { useAtom } from "jotai";
import { useState } from "react";
import ReactPlayer from "react-player";
import { holotvPlayerVolumeAtom } from "~/atoms/holotvPlayer.atom";
import { useHoloTV } from "~/hooks/useHoloTV";

export function HoloTVPlayerWidget() {
    const { program, isPlaying, setPlaying } = useHoloTV();
    const [volume, setVolume] = useAtom(holotvPlayerVolumeAtom);
    const [muted, setMuted] = useState(true);

    const handleVolumeChange = (e: React.SyntheticEvent<HTMLVideoElement, Event>) => {
        const target = e.target as HTMLVideoElement;
        setVolume(target.volume);
        setMuted(target.muted);
    };

    const handleReady = () => {
        setPlaying(true);
    };

    const handleError = (e: any) => {
        console.error("Error playing video:", e);
    };

    return (
        <ReactPlayer
            src={program?.url}
            controls
            style={{ width: "100%", height: "100%" }}
            muted={muted}
            volume={volume}
            playing={isPlaying}
            playsInline={true}
            autoPlay={true}
            pip={true}
            onReady={handleReady}
            onPause={() => setPlaying(false)}
            onPlay={() => setPlaying(true)}
            onVolumeChange={handleVolumeChange}
            onError={handleError}
        />
    );
}
