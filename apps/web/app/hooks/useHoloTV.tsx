import { createContext, PropsWithChildren, useContext, useEffect, useState } from "react";
import { toast } from "sonner";
import { Program, Talent } from "@holoyotei/db";

import { LoaderData as ProgramsItemLoaderData } from "~/routes/api.programs.$id";
import { LoaderData as ProgramsStatusLoaderData } from "~/routes/api.programs.$id.status";
import { LoaderData as RecomendProgramLoaderData } from "~/routes/api.programs.recommended";

type ProgramPickKeys =
    | "id"
    | "videoId"
    | "title"
    | "status"
    | "url"
    | "scheduledStartTime"
    | "topicId"
    | "platform"
    | "isEmbeddable";
type TalentPickKeys = "id" | "nameJp" | "nameEn" | "icon" | "youtubeChannelUrl";

export type ProgramWithTalent = Pick<Program, ProgramPickKeys> & {
    talent?: Pick<Talent, TalentPickKeys> | null;
};

export interface HoloTvState {
    program: ProgramWithTalent | null;
    isFavorite: boolean;
    isPlaying: boolean;
    omit: number[];
}

export interface UseHoloTVReturn {
    program: ProgramWithTalent | null;
    isPlaying: boolean;
    setProgramById: (id: number | null) => Promise<void>;
    setPlaying: (playing: boolean) => void;
    syncProgram: () => Promise<void>;
}

const HoloTVContext = createContext<UseHoloTVReturn | null>(null);

export const HoloTVProvider: React.FC<PropsWithChildren> = ({ children }) => {
    const [program, setProgram] = useState<ProgramWithTalent | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isFavorite, setIsFavorite] = useState(false);
    const [omit, setOmit] = useState<number[]>([]);

    const getProgram = async (id: number) => {
        const res = await fetch(`/api/programs/${id}`);
        if (!res.ok) {
            toast.error("番組情報の取得に失敗しました");
            return null;
        }
        const data = (await res.json()) as ProgramsItemLoaderData;
        return data;
    };

    const getProgramStatus = async (id: number) => {
        const res = await fetch(`/api/programs/${id}/status`);
        if (!res.ok) {
            toast.error("番組情報の取得に失敗しました");
            return null;
        }
        const data = (await res.json()) as ProgramsStatusLoaderData;
        return data.status;
    };

    const getRecomendedProgram = async (omit: number[] = []) => {
        const res = await fetch(`/api/programs/recommended?omit=${omit.join(",")}`);
        if (!res.ok) {
            toast.error("おすすめ番組の取得に失敗しました");
            return null;
        }
        const data = (await res.json()) as RecomendProgramLoaderData;
        return data;
    };

    const setProgramById = async (id: number | null) => {
        if (!id) {
            setProgram(null);
            setIsFavorite(false);
            return;
        }
        const data = await getProgram(id);
        if (!data) return;
        setProgram(data);
        setIsFavorite(true);
    };

    const setPlaying = (playing: boolean) => {
        setIsPlaying(playing);
    };

    const syncProgram = async () => {
        const data = await getRecomendedProgram();
        if (!data) {
            // setState((prev) => ({ ...prev, program: null, isFavorite: false }));
            setProgram(null);
            setIsFavorite(false);
            return;
        }

        // お気に入り番組へ変わった場合は更新
        if (data.program && data?.isFavorite && !isFavorite && !omit.includes(data.program.id)) {
            const beforeProgram = program;
            // setState((prev) => ({ ...prev, program: data.program, isFavorite: true }));
            setProgram(data.program);
            setIsFavorite(true);
            toast.success("お気に入りの配信に切り替えました", {
                action: {
                    label: "キャンセル",
                    onClick: () => {
                        const newOmit = beforeProgram ? [...omit, data.program!.id] : omit;
                        setProgram(beforeProgram);
                        setIsFavorite(false);
                        setOmit(newOmit);
                    },
                },
            });
        }
    };

    useEffect(() => {
        if (program == null) {
            getRecomendedProgram().then((data) => {
                if (data) {
                    setProgram(data.program);
                    setIsFavorite(data.isFavorite);
                }
            });
        }
    }, []);

    useEffect(() => {
        if (program && isPlaying) {
            const programId = program.id;

            const sync = async () => {
                console.log("sync program status", programId);
                const status = await getProgramStatus(programId);
                if (!status) {
                    setPlaying(false);
                    return;
                }

                if (status === 2) {
                    setPlaying(false);
                    const nextData = await getRecomendedProgram([programId]);
                    if (nextData) {
                        setProgram(nextData.program);
                        setIsFavorite(nextData.isFavorite);
                    } else {
                        setProgram(null);
                        setIsFavorite(false);
                    }
                    return;
                }

                await syncProgram();
            };

            const interval = setInterval(sync, 30_000); // 30秒ごとに同期
            return () => {
                clearInterval(interval);
            };
        }
    }, [isPlaying]);

    const data = {
        program,
        isPlaying,
        setProgramById,
        setPlaying,
        syncProgram,
    };

    return <HoloTVContext.Provider value={data}>{children}</HoloTVContext.Provider>;
};

export const useHoloTV = (): UseHoloTVReturn => {
    const data = useContext(HoloTVContext);
    if (data === null) {
        throw new Error("useHoloTV must be used within a HoloTVProvider");
    }
    return data;
};
