import { createContext, PropsWithChildren, useContext, useEffect, useState } from "react";
import { toast } from "sonner";
import { Program, Talent } from "@holoyotei/db";

import { LoaderData as ProgramsItemLoaderData } from "~/routes/api.programs.$id";
import { LoaderData as ProgramsStatusLoaderData } from "~/routes/api.programs.$id.status";
import { LoaderData as RecomendProgramLoaderData } from "~/routes/api.programs.recommended";
import { useRevalidator } from "react-router";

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

/**
 * 番組情報を取得する
 * @param id 番組ID
 */
const fetchProgram = async (id: number): Promise<ProgramsItemLoaderData | null> => {
    const res = await fetch(`/api/programs/${id}`);
    if (!res.ok) {
        toast.error("番組情報の取得に失敗しました");
        return null;
    }
    const data = (await res.json()) as ProgramsItemLoaderData;
    return data;
};

/**
 * 番組の配信状況を取得する
 * @param id 番組ID
 */
const fetchProgramStatus = async (id: number): Promise<number | null> => {
    const res = await fetch(`/api/programs/${id}/status`);
    if (!res.ok) {
        toast.error("番組情報の取得に失敗しました");
        return null;
    }
    const data = (await res.json()) as ProgramsStatusLoaderData;
    return data.status;
};

/**
 * おすすめ番組を取得する
 * @param omit 除外する番組IDリスト
 */
const fetchRecomendedProgram = async (omit: number[] = []): Promise<RecomendProgramLoaderData | null> => {
    const res = await fetch(`/api/programs/recommended?omit=${omit.join(",")}`);
    if (!res.ok) {
        toast.error("おすすめ番組の取得に失敗しました");
        return null;
    }
    const data = (await res.json()) as RecomendProgramLoaderData;
    return data;
};

const HoloTVContext = createContext<UseHoloTVReturn | null>(null);

export const HoloTVProvider: React.FC<PropsWithChildren> = ({ children }) => {
    const revalidator = useRevalidator();
    const [program, setProgram] = useState<ProgramWithTalent | null>(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [isFavorite, setIsFavorite] = useState(false);
    const [omit, setOmit] = useState<number[]>([]);

    const setProgramById = async (id: number | null, isFavorite: boolean = true) => {
        if (!id) {
            setProgram(null);
            setIsFavorite(false);
            return;
        }
        const data = await fetchProgram(id);
        if (!data) return;
        setProgram(data);
        setIsFavorite(isFavorite);
    };

    const setPlaying = (playing: boolean) => {
        setIsPlaying(playing);
    };

    const syncProgram = async () => {
        const data = await fetchRecomendedProgram();
        if (!data) {
            // setState((prev) => ({ ...prev, program: null, isFavorite: false }));
            setProgram(null);
            setIsFavorite(false);
            return;
        }

        if (!program) {
            // 初回取得時はそのままセット
            setProgramById(data.program?.id ?? null, data.isFavorite);
        } else if (data.program && data?.isFavorite && !isFavorite && !omit.includes(data.program.id)) {
            // お気に入り番組へ変わった場合は更新
            const beforeProgram = program;
            console.log("お気に入りの番組へ変わったので更新", data.program.id);
            setProgramById(data.program.id, true);
            // ページ全体も更新
            revalidator.revalidate();
            toast.success("お気に入りの配信に切り替えました", {
                action: {
                    label: "キャンセル",
                    onClick: () => {
                        const newOmit = beforeProgram ? [...omit, data.program!.id!] : omit;
                        setProgram(beforeProgram);
                        setIsFavorite(false);
                        setOmit(newOmit);
                    },
                },
            });
        } else if (program?.status === 0 && data.program?.status === 1) {
            console.log("放送中の番組へ変わったので更新", data.program.id);
            // 放送中の番組へ変わった場合は更新
            setProgramById(data.program.id, data.isFavorite);
            // ページ全体も更新
            revalidator.revalidate();
        }
    };

    useEffect(() => {
        const sync = async () => {
            if (program) {
                const programId = program.id;
                const status = await fetchProgramStatus(programId);
                if (status === null) {
                    setPlaying(false);
                    return;
                }

                // 状態データを更新
                if (program.status !== status) {
                    setProgram((prev) => {
                        if (!prev) return prev;
                        return { ...prev, status };
                    });
                }

                // 配信が終了した場合
                if (status === 2) {
                    setPlaying(false);
                    const nextProgramData = await fetchRecomendedProgram([programId]);
                    if (nextProgramData && nextProgramData.program) {
                        setProgramById(nextProgramData.program.id, nextProgramData.isFavorite);
                    } else {
                        setProgram(null);
                        setIsFavorite(false);
                    }
                    return;
                }

                await syncProgram();
            } else {
                await syncProgram();
            }
        };

        const interval = setInterval(sync, 30_000); // 30秒ごとに同期
        sync();
        return () => {
            clearInterval(interval);
        };
    }, [program]);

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
