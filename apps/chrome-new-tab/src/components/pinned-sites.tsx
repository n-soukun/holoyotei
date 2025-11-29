import { useState } from "react";
import { Plus, Trash, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/components/ui/context-menu";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { PinnedSite } from "../types";

interface PinnedSitesProps {
    sites: PinnedSite[];
    onAdd: (site: PinnedSite) => void;
    onRemove: (id: string) => void;
}

export function PinnedSites({ sites, onAdd, onRemove }: PinnedSitesProps) {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [newSite, setNewSite] = useState({ title: "", url: "" });

    const handleAddSite = () => {
        if (!newSite.title || !newSite.url) return;

        let url = newSite.url;
        if (!/^https?:\/\//.test(url)) {
            if (/^localhost/.test(url) || /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/.test(url)) {
                url = `http://${url}`;
            } else {
                url = `https://${url}`;
            }
        }

        const site: PinnedSite = {
            id: crypto.randomUUID(),
            title: newSite.title,
            url: url,
        };

        onAdd(site);
        setNewSite({ title: "", url: "" });
        setIsDialogOpen(false);
    };

    const getFaviconUrl = (url: string) => {
        try {
            const domain = new URL(url).hostname;
            return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`;
        } catch {
            return "";
        }
    };

    return (
        <div className="grid grid-cols-4 gap-4 pt-8 w-full">
            {sites.map((site) => (
                <ContextMenu key={site.id}>
                    <ContextMenuTrigger>
                        <a
                            href={site.url}
                            className="flex flex-col items-center justify-center p-4 rounded-xl hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors group"
                        >
                            <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-700 rounded-full flex items-center justify-center mb-2 overflow-hidden group-hover:bg-zinc-400 dark:group-hover:bg-zinc-600 transition-colors">
                                <img
                                    src={getFaviconUrl(site.url)}
                                    alt={site.title}
                                    className="w-8 h-8"
                                    onError={(e) => {
                                        e.currentTarget.style.display = "none";
                                    }}
                                />
                            </div>
                            <span className="text-sm text-zinc-800 dark:text-zinc-300 truncate w-full text-center">
                                {site.title}
                            </span>
                        </a>
                    </ContextMenuTrigger>
                    <ContextMenuContent>
                        <ContextMenuItem onClick={() => window.open(site.url, "_blank")}>
                            <ExternalLink />
                            新しいタブで開く
                        </ContextMenuItem>
                        <ContextMenuItem variant="destructive" onClick={() => onRemove(site.id)}>
                            <Trash />
                            削除
                        </ContextMenuItem>
                    </ContextMenuContent>
                </ContextMenu>
            ))}

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                    <button className="flex flex-col items-center justify-center p-4 rounded-xl hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors group">
                        <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-full flex items-center justify-center mb-2 group-hover:bg-zinc-300 dark:group-hover:bg-zinc-700 transition-colors">
                            <Plus className="w-6 h-6 text-zinc-600 dark:text-zinc-400" />
                        </div>
                        <span className="text-sm text-zinc-800 dark:text-zinc-300">追加</span>
                    </button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>ショートカットを追加</DialogTitle>
                        <DialogDescription>よく使うサイトへのショートカットを作成します。</DialogDescription>
                    </DialogHeader>
                    <FieldGroup>
                        <Field>
                            <FieldLabel htmlFor="title">名前</FieldLabel>
                            <Input
                                id="title"
                                value={newSite.title}
                                onChange={(e) => setNewSite({ ...newSite, title: e.target.value })}
                                placeholder="YouTube"
                            />
                        </Field>
                        <Field>
                            <FieldLabel htmlFor="url">URL</FieldLabel>
                            <Input
                                id="url"
                                value={newSite.url}
                                onChange={(e) => setNewSite({ ...newSite, url: e.target.value })}
                                placeholder="youtube.com"
                            />
                        </Field>
                    </FieldGroup>
                    <DialogFooter>
                        <Button onClick={handleAddSite} type="submit">
                            保存
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
