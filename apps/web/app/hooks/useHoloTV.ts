import { useAtom } from "jotai";
import { useEffect } from "react";
import { toast } from "sonner";
import { ProgramWithTalent, holoTvAtom } from "~/atoms/holotv.atom";

import { LoaderData as ProgramsItemLoaderData } from "~/routes/api.programs.$id";
import { LoaderData as ProgramsStatusLoaderData } from "~/routes/api.programs.$id.status";
import { LoaderData as RecomendProgramLoaderData } from "~/routes/api.programs.recommended";

export interface UseHoloTVReturn {
    program: ProgramWithTalent | null;
    isPlaying: boolean;
    setProgramById: (id: number | null) => Promise<void>;
    setPlaying: (playing: boolean) => void;
    syncProgram: () => Promise<void>;
}

export const useHoloTV = (init: boolean = false): UseHoloTVReturn => {
    const [state, setState] = useAtom(holoTvAtom);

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
            setState((prev) => ({ ...prev, program: null }));
            return;
        }
        const data = await getProgram(id);
        if (!data) return;
        setState((prev) => ({ ...prev, program: data, isFavorite: true }));
    };

    const setPlaying = (playing: boolean) => {
        setState((prev) => ({ ...prev, isPlaying: playing }));
    };

    const syncProgram = async () => {
        const data = await getRecomendedProgram();
        if (!data) {
            setState((prev) => ({ ...prev, program: null, isFavorite: false }));
            return;
        }

        // お気に入り番組へ変わった場合は更新
        if (data.program && data?.isFavorite && !state.isFavorite && !state.omit.includes(data.program.id)) {
            const beforeProgram = state.program;
            setState((prev) => ({ ...prev, program: data.program, isFavorite: true }));
            toast.success("お気に入りの配信に切り替えました", {
                action: {
                    label: "キャンセル",
                    onClick: () => {
                        const newOmit = beforeProgram ? [...state.omit, data.program!.id] : state.omit;
                        setState((prev) => ({
                            ...prev,
                            program: beforeProgram,
                            isFavorite: false,
                            omit: newOmit,
                        }));
                    },
                },
            });
        }
    };

    useEffect(() => {
        if (init) {
            if (state.program == null) {
                getRecomendedProgram().then((data) => {
                    if (data) {
                        setState((prev) => ({ ...prev, program: data.program, isFavorite: data.isFavorite }));
                    }
                });
            }
        }
    }, []);

    useEffect(() => {
        if (init) {
            if (state.program && state.isPlaying) {
                const programId = state.program.id;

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
                            setState((prev) => ({
                                ...prev,
                                program: nextData.program,
                                isFavorite: nextData.isFavorite,
                            }));
                        } else {
                            setState((prev) => ({ ...prev, program: null }));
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
        }
    }, [state.isPlaying]);

    return {
        program: state.program,
        isPlaying: state.isPlaying,
        setProgramById,
        setPlaying,
        syncProgram,
    };
};
