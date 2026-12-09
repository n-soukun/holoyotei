import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "./ui/dialog";

import { useEffect, useState } from "react";
import { RxDragHandleDots2 } from "react-icons/rx";
import { FaTrash } from "react-icons/fa";

import { LoaderData as MyFavoriteLoaderData } from "../routes/api.users.@me.favorite-talents";
import { LoaderData as TalentLoaderData } from "../routes/api.talents.$id";
import type { TalentSummary } from "~/types/internalApi";
import { SortableList } from "./SortableList";
import { Button } from "./ui/button";
import { AddTalentPopover } from "./AddTalentPopover";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";
import { IoAddCircle } from "react-icons/io5";

type TalentItemData = {
    id: number;
    nameJp: string;
    nameEn: string;
    icon: string;
};

interface TalentItemProps {
    talent: TalentItemData;
    onDelete?: (talentId: number) => void;
}

const TalentItem: React.FC<TalentItemProps> = ({ talent, onDelete }) => {
    const { t, i18n } = useTranslation();
    const isJP = i18n.language === "ja";
    const handleDelete = () => {
        if (onDelete) {
            onDelete(talent.id);
        }
    };
    return (
        <div className=" flex items-center border border-border rounded-lg p-2 bg-card">
            <RxDragHandleDots2 />
            <img src={talent.icon} alt={talent.nameEn} className="inline-block w-8 h-8 rounded-full mx-2" />
            <div className=" grow">{isJP ? talent.nameJp : talent.nameEn}</div>
            <button
                className=" ml-1.5 p-2 text-xs text-gray-400 hover:text-red-500 hover:bg-red-100 dark:hover:bg-red-900 rounded-lg transition-colors duration-100 "
                onClick={handleDelete}
            >
                <FaTrash />
            </button>
        </div>
    );
};

export interface EditMyoshiDialogProps {
    children?: React.ReactNode;
    open?: boolean;
    /** 保存する。成功したら true（ダイアログを閉じる）、失敗したら false（開いたまま） */
    onSave?: (idList: number[]) => Promise<boolean>;
    onOpenChange?: (isOpen: boolean) => void;
}

type LoadState = "loading" | "loaded" | "error";

export const EditMyoshiDialog = ({ children, open, onSave, onOpenChange }: EditMyoshiDialogProps) => {
    const { t } = useTranslation();
    const [_open, setOpen] = useState(false);
    const [loadState, setLoadState] = useState<LoadState>("loading");
    const [saving, setSaving] = useState(false);
    const [favoriteTalents, setFavoriteTalents] = useState<TalentItemData[]>([]);

    useEffect(() => {
        setOpen(open === true);
    }, [open]);

    // 開くたびに、保存されている推しを読み込み直す（前回開いたときの一覧を使い回さない）
    useEffect(() => {
        if (!_open) return;
        let cancelled = false;
        setLoadState("loading");
        (async () => {
            try {
                const res = await fetch("/api/users/@me/favorite-talents");
                if (!res.ok) throw new Error(`Failed to load favorite talents: ${res.status}`);
                const data = (await res.json()) as MyFavoriteLoaderData;
                if (cancelled) return;
                setFavoriteTalents(data.talents);
                setLoadState("loaded");
            } catch (error) {
                console.error(error);
                if (!cancelled) setLoadState("error");
            }
        })();
        return () => {
            cancelled = true;
        };
    }, [_open]);

    const handleOpenChange = (isOpen: boolean) => {
        setOpen(isOpen);
        if (onOpenChange) {
            onOpenChange(isOpen);
        }
    };

    const handleFavoriteTalentsChange = (items: { id: string; component: React.ReactNode }[]) => {
        const newFavoriteTalents = items
            .map((item) => favoriteTalents.find((t) => t.id.toString() === item.id))
            .filter((t): t is TalentSummary => t !== undefined);
        setFavoriteTalents(newFavoriteTalents);
    };

    const handleAddTalent = async (talentId: number) => {
        const res = await fetch("/api/talents/" + talentId);
        if (res.ok) {
            const talent = (await res.json()) as TalentLoaderData;
            if (talent && !favoriteTalents.find((t) => t.id === talent.id) && favoriteTalents.length < 5) {
                setFavoriteTalents([...favoriteTalents, talent]);
            } else if (favoriteTalents.length >= 5) {
                toast.error("My推しは5人までです");
            } else {
                toast.error("そのタレントはすでに登録されています");
            }
        } else {
            toast.error("タレントの情報の取得に失敗しました");
        }
    };

    const handleDeleteTalent = (talentId: number) => {
        setFavoriteTalents(favoriteTalents.filter((t) => t.id !== talentId));
    };

    const handleSave = async () => {
        if (!onSave) {
            handleOpenChange(false);
            return;
        }
        setSaving(true);
        const saved = await onSave(favoriteTalents.map((t) => t.id));
        setSaving(false);
        // 失敗したときは、編集内容を残したまま開いておく
        if (saved) handleOpenChange(false);
    };

    return (
        <Dialog open={_open} onOpenChange={handleOpenChange}>
            {children && <DialogTrigger asChild>{children}</DialogTrigger>}
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{t("talent_list.myoshi")}</DialogTitle>
                    <DialogDescription>{t("talent_list.myoshi_description")}</DialogDescription>
                </DialogHeader>
                {loadState === "loading" ? (
                    <div className=" h-[218px] bg-gray-100 dark:bg-zinc-900 rounded-lg animate-pulse"></div>
                ) : loadState === "loaded" ? (
                    <div className="border rounded-lg  mt-4">
                        <div className=" p-2 flex items-center justify-between border-b">
                            <div className="px-2">
                                <span className=" mr-2 text-sm">{t("talent_list.register_count")}</span>
                                <span>{favoriteTalents.length} / 5</span>
                            </div>
                            <AddTalentPopover onClose={() => {}} onSelected={handleAddTalent}>
                                <Button variant="outline" disabled={favoriteTalents.length >= 5}>
                                    <IoAddCircle />
                                    {t("button_text.add")}
                                </Button>
                            </AddTalentPopover>
                        </div>
                        <div className="p-2 overflow-hidden">
                            <SortableList
                                className=" flex flex-col gap-2"
                                items={favoriteTalents.map((t) => ({
                                    id: t.id.toString(),
                                    component: <TalentItem talent={t} onDelete={handleDeleteTalent} />,
                                }))}
                                onChange={handleFavoriteTalentsChange}
                            />
                        </div>
                    </div>
                ) : (
                    <div className=" mt-4 text-sm text-red-500">{t("talent_list.myoshi_load_error")}</div>
                )}
                <DialogFooter className=" justify-end gap-2">
                    <DialogClose asChild>
                        <Button type="button" variant="ghost">
                            {t("button_text.cancel")}
                        </Button>
                    </DialogClose>
                    <Button
                        type="button"
                        variant="default"
                        onClick={handleSave}
                        disabled={loadState !== "loaded" || saving}
                    >
                        {t("button_text.save")}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
