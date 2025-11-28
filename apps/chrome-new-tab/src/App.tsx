import { useEffect, useState } from "react";
import { apiClient } from "./lib/api-client";
import { Thumbnail } from "./components/thumbnail";
import { ScrollArea } from "./components/ui/scroll-area";
import { PanelLeftClose, PanelLeftOpen, Plus, Trash } from "lucide-react";
import { Button } from "./components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "./components/ui/dialog";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "./components/ui/context-menu";

const fetchPrograms = async () => {
    const { data, error } = await apiClient.GET("/rest/v1/programs/recommended");
    if (error) {
        throw new Error("API Error");
    }
    return data.programs;
};

export default function App() {
    const [programs, setPrograms] = useState<Awaited<ReturnType<typeof fetchPrograms>>>([]);

    useEffect(() => {
        fetchPrograms().then(setPrograms).catch(console.error);
    }, []);

    const [isSidebarOpen, setIsSidebarOpen] = useState(() => window.innerWidth >= 1024);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 1024) {
                setIsSidebarOpen(false);
            } else {
                setIsSidebarOpen(true);
            }
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const now = new Date();

    let greet;
    const hour = now.getHours();
    if (hour >= 4 && hour < 12) {
        greet = "おはようございます";
    } else if (hour >= 12 && hour < 18) {
        greet = "こんにちは";
    } else {
        greet = "こんばんは";
    }

    const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const query = formData.get("q") as string;

        if (!query.trim()) return;

        // URL判定: http(s)://で始まる、localhostで始まる、またはスペースを含まずドットを含む文字列
        const isUrl = /^(https?:\/\/)|(^localhost)|(^[^ ]+\.[^ ]+$)/.test(query);

        if (isUrl) {
            let url = query;
            if (!/^https?:\/\//.test(url)) {
                // localhostやIPアドレスの場合はhttp、それ以外はhttpsをデフォルトにする
                if (/^localhost/.test(url) || /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/.test(url)) {
                    url = `http://${url}`;
                } else {
                    url = `https://${url}`;
                }
            }
            window.location.href = url;
        } else {
            window.location.href = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
        }
    };

    type PinnedSite = {
        id: string;
        title: string;
        url: string;
    };

    const [pinnedSites, setPinnedSites] = useState<PinnedSite[]>(() => {
        const saved = localStorage.getItem("pinned_sites");
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) {
                console.error("Failed to parse pinned sites", e);
            }
        }
        return [];
    });
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [newSite, setNewSite] = useState({ title: "", url: "" });

    const savePinnedSites = (sites: PinnedSite[]) => {
        setPinnedSites(sites);
        localStorage.setItem("pinned_sites", JSON.stringify(sites));
    };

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

        savePinnedSites([...pinnedSites, site]);
        setNewSite({ title: "", url: "" });
        setIsDialogOpen(false);
    };

    const handleRemoveSite = (id: string) => {
        savePinnedSites(pinnedSites.filter((s) => s.id !== id));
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
        <div className="flex h-screen w-screen bg-zinc-900 text-white overflow-hidden">
            {/* Left Sidebar: Recommended Programs */}
            <div
                className={`flex flex-col bg-zinc-800 rounded-2xl transition-all duration-300 ease-in-out ${
                    isSidebarOpen ? "w-72 m-4 mr-0 opacity-100" : "w-0 m-0 opacity-0 overflow-hidden"
                }`}
            >
                <ScrollArea className=" flex-1 overflow-y-auto px-4">
                    <ul className="space-y-4 py-4">
                        {programs.map((program) => (
                            <li
                                key={program.id}
                                className="bg-zinc-800/50 rounded-xl hover:bg-zinc-800 transition-colors cursor-pointer"
                            >
                                <Thumbnail
                                    url={program.url}
                                    src={program.thumbnail}
                                    isLive={program.status === 1}
                                    isScheduled={program.status === 0}
                                    duration={program.duration ?? 0}
                                    className="w-full rounded-t-lg"
                                />
                                <h2 className="font-semibold text-md line-clamp-2 mt-2">{program.title}</h2>
                            </li>
                        ))}
                    </ul>
                    <div className="flex justify-center pb-4">
                        <a href="https://www.holoyotei.net">
                            <Button variant="outline">もっと見る</Button>
                        </a>
                    </div>
                </ScrollArea>
            </div>

            {/* Right Main Content: Search */}
            <div className="flex-1 flex flex-col relative bg-zinc-900">
                <button
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    className="absolute top-4 left-4 p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors z-10"
                >
                    {isSidebarOpen ? <PanelLeftClose size={24} /> : <PanelLeftOpen size={24} />}
                </button>

                <div className="flex-1 flex flex-col items-center justify-center p-8 bg-zinc-900">
                    <div className="w-full max-w-2xl space-y-8">
                        <div className="text-center">
                            <h1 className="text-4xl font-bold text-zinc-200">{greet}</h1>
                        </div>

                        <form
                            onSubmit={handleSearch}
                            action="https://www.google.com/search"
                            method="get"
                            className="w-full"
                        >
                            <input
                                type="text"
                                name="q"
                                placeholder="Google検索"
                                className="w-full px-6 py-4 text-base bg-zinc-800 text-white rounded-full border border-zinc-700 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 shadow-lg transition-all"
                                autoComplete="off"
                                autoFocus
                            />
                        </form>

                        <div className="grid grid-cols-4 gap-4 pt-8 w-full">
                            {pinnedSites.map((site) => (
                                <ContextMenu key={site.id}>
                                    <ContextMenuTrigger>
                                        <a
                                            href={site.url}
                                            className="flex flex-col items-center justify-center p-4 rounded-xl hover:bg-zinc-800 transition-colors group"
                                        >
                                            <div className="w-12 h-12 bg-zinc-700 rounded-full flex items-center justify-center mb-2 overflow-hidden group-hover:bg-zinc-600 transition-colors">
                                                <img
                                                    src={getFaviconUrl(site.url)}
                                                    alt={site.title}
                                                    className="w-8 h-8"
                                                    onError={(e) => {
                                                        e.currentTarget.style.display = "none";
                                                    }}
                                                />
                                            </div>
                                            <span className="text-sm text-zinc-300 truncate w-full text-center">
                                                {site.title}
                                            </span>
                                        </a>
                                    </ContextMenuTrigger>
                                    <ContextMenuContent>
                                        <ContextMenuItem
                                            className="text-red-500 focus:text-red-500"
                                            onClick={() => handleRemoveSite(site.id)}
                                        >
                                            <Trash className="w-4 h-4 mr-2" />
                                            削除
                                        </ContextMenuItem>
                                    </ContextMenuContent>
                                </ContextMenu>
                            ))}

                            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                                <DialogTrigger asChild>
                                    <button className="flex flex-col items-center justify-center p-4 rounded-xl hover:bg-zinc-800 transition-colors group">
                                        <div className="w-12 h-12 bg-zinc-800 border border-zinc-700 rounded-full flex items-center justify-center mb-2 group-hover:bg-zinc-700 transition-colors">
                                            <Plus className="w-6 h-6 text-zinc-400" />
                                        </div>
                                        <span className="text-sm text-zinc-400">ショートカットを追加</span>
                                    </button>
                                </DialogTrigger>
                                <DialogContent className="bg-zinc-900 border-zinc-800 text-white sm:max-w-[425px]">
                                    <DialogHeader>
                                        <DialogTitle>ショートカットを追加</DialogTitle>
                                        <DialogDescription className="text-zinc-400">
                                            よく使うサイトへのショートカットを作成します。
                                        </DialogDescription>
                                    </DialogHeader>
                                    <div className="grid gap-4 py-4">
                                        <div className="grid grid-cols-4 items-center gap-4">
                                            <Label htmlFor="title" className="text-right">
                                                名前
                                            </Label>
                                            <Input
                                                id="title"
                                                value={newSite.title}
                                                onChange={(e) => setNewSite({ ...newSite, title: e.target.value })}
                                                className="col-span-3 bg-zinc-800 border-zinc-700 text-white"
                                                placeholder="YouTube"
                                            />
                                        </div>
                                        <div className="grid grid-cols-4 items-center gap-4">
                                            <Label htmlFor="url" className="text-right">
                                                URL
                                            </Label>
                                            <Input
                                                id="url"
                                                value={newSite.url}
                                                onChange={(e) => setNewSite({ ...newSite, url: e.target.value })}
                                                className="col-span-3 bg-zinc-800 border-zinc-700 text-white"
                                                placeholder="youtube.com"
                                            />
                                        </div>
                                    </div>
                                    <DialogFooter>
                                        <Button onClick={handleAddSite} type="submit">
                                            保存
                                        </Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
