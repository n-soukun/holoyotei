import useSWR from "swr";
import { FaSearch } from "react-icons/fa";
import { Popover, PopoverContent, PopoverTrigger } from "../components/ui/popover";
import { ScrollArea } from "../components/ui/scroll-area";
import { Input } from "../components/ui/input";
import { useMemo, useState } from "react";
import type { TalentSummary } from "~/types/internalApi";
import { useTranslation } from "react-i18next";

import { LoaderData as TalentListLoaderData } from "../routes/api.talents";

export interface AddTalentPopoverProps {
    children: React.ReactNode;
    onSelected: (talentId: number) => void;
    onClose: () => void;
}

interface TalentList {
    talents: TalentSummary[];
    size: number;
}

const getTalents = async (): Promise<TalentListLoaderData> => {
    return fetch("/api/talents?isGroup=false&isGraduated=false").then((res) => res.json());
};

export const AddTalentPopover = ({ children, onSelected, onClose }: AddTalentPopoverProps) => {
    const { t, i18n } = useTranslation();
    const [open, setOpen] = useState(false);
    const { data, isLoading } = useSWR("/api/talents", getTalents);
    const [filter, setFilter] = useState("");

    const handleOpenChange = (nextOpen: boolean) => {
        if (!nextOpen) {
            onClose();
        } else {
            setFilter("");
        }
        setOpen(nextOpen);
    };

    const handleClickTalent = (talentId: number) => {
        onSelected(talentId);
        setOpen(false);
    };

    const handleChangeSearchInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFilter(e.target.value);
    };

    const talents = useMemo(() => {
        if (!data) return [];
        if (!filter) return data.talents;
        return data.talents.filter((talent) => talent.nameJp.includes(filter) || talent.nameEn.includes(filter));
    }, [data, filter]);
    return (
        <Popover open={open} onOpenChange={handleOpenChange}>
            <PopoverTrigger asChild>{children}</PopoverTrigger>
            <PopoverContent className=" p-0">
                {isLoading ? (
                    <>Loading../</>
                ) : (
                    <div>
                        <div className=" flex items-center border-b border-border">
                            <div className=" pl-3 text-gray-500">
                                <FaSearch />
                            </div>
                            <Input
                                placeholder={t("talent_list.search_member")}
                                className="w-full border-none shadow-none focus-visible:ring-0"
                                onChange={handleChangeSearchInput}
                            />
                        </div>
                        <ScrollArea
                            className="h-[200px] px-1.5 flex flex-col"
                            onWheelCapture={(e) => e.stopPropagation()}
                            onTouchMove={(e) => e.stopPropagation()}
                        >
                            <div className="mb-1.5"></div>
                            {talents.map((talent, i) => (
                                <button
                                    key={i}
                                    className=" w-full flex items-center gap-2 p-1.5 hover:bg-gray-100 dark:hover:bg-zinc-900 rounded-lg"
                                    onClick={() => handleClickTalent(talent.id)}
                                >
                                    <img
                                        className=" w-9 h-9 rounded-full"
                                        src={talent.icon}
                                        alt={i18n.language === "ja" ? talent.nameJp : talent.nameEn}
                                    />
                                    <div className=" text-sm line-clamp-1">
                                        {i18n.language === "ja" ? talent.nameJp : talent.nameEn}
                                    </div>
                                </button>
                            ))}
                            <div className="mt-1.5"></div>
                        </ScrollArea>
                    </div>
                )}
            </PopoverContent>
        </Popover>
    );
};
