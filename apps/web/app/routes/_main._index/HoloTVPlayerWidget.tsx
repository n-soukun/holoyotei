import ReactPlayer from "react-player";
import { useHoloTV } from "~/hooks/useHoloTV";

export function HoloTVPlayerWidget() {
    const { program, isPlaying, setPlaying } = useHoloTV();

    return (
        <ReactPlayer
            url={program?.url}
            controls
            width="100%"
            height="100%"
            muted
            playing={isPlaying}
            config={{
                youtube: {
                    onUnstarted: () => {
                        setPlaying(false);
                    },
                },
            }}
            pip={true}
            stopOnUnmount={false}
            onReady={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onPlay={() => setPlaying(true)}
        />
    );
}
