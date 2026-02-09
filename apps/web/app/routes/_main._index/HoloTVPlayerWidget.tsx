"use client";

import { useAtom } from "jotai";
import { Component, useEffect, useState } from "react";
import ReactPlayer from "react-player";
import { holotvPlayerVolumeAtom } from "~/atoms/holotvPlayer.atom";
import { Button } from "~/components/ui/button";
import { useHoloTV } from "~/hooks/useHoloTV";
import { useNonce } from "~/hooks/useNonce";

const isClient = typeof document !== "undefined";

class PlayerErrorBoundary extends Component<{ children: React.ReactNode; nonce?: string }, { hasError: boolean }> {
    constructor(props: { children: React.ReactNode; nonce?: string }) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
        console.error("HoloTV Player Error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div
                    style={{
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: "#1a1a1a",
                        color: "#fff",
                        padding: "20px",
                        textAlign: "center",
                    }}
                    nonce={this.props.nonce}
                >
                    <div>
                        <p>動画の読み込みに失敗しました</p>
                        <Button
                            variant="link"
                            onClick={() => this.setState({ hasError: false })}
                            style={{
                                marginTop: "10px",
                                padding: "8px 16px",
                                cursor: "pointer",
                            }}
                        >
                            再試行
                        </Button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

function HoloTVPlayerWidgetInner() {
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

    const handlePlaying = () => {
        setPlaying(true);
    };

    const handlePause = () => {
        setPlaying(false);
    };

    if (!isClient) {
        return <div style={{ width: "100%", height: "100%" }} nonce={nonce}></div>;
    }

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
                    config={{
                        youtube: { origin: window.location.origin },
                    }}
                    onPause={handlePause}
                    onPlaying={handlePlaying}
                    onVolumeChange={handleVolumeChange}
                />
            ) : (
                <div style={{ width: "100%", height: "100%" }} nonce={nonce}></div>
            )}
        </>
    );
}

export function HoloTVPlayerWidget() {
    const nonce = useNonce();

    return (
        <PlayerErrorBoundary nonce={nonce}>
            <HoloTVPlayerWidgetInner />
        </PlayerErrorBoundary>
    );
}
