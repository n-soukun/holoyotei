import { useEffect, useState } from "react";
import { ThemeProvider } from "@/components/theme-provider";
import { apiClient } from "./lib/api-client";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Button } from "./components/ui/button";
import { get, set } from "idb-keyval";
import { SettingsMenu } from "./components/settings-menu";
import { Sidebar } from "./components/sidebar";
import { SearchForm } from "./components/search-form";
import { PinnedSites } from "./components/pinned-sites";
import type { BackgroundSettings, PinnedSite } from "./types";
import type { ProgramData } from "./components/program-item";

const fetchPrograms = async (): Promise<ProgramData[]> => {
    const { data, error } = await apiClient.GET("/rest/v1/programs/recommended");
    if (error) {
        throw new Error("API Error");
    }
    return data.programs as unknown as ProgramData[];
};

function BackgroundImage({ src }: { src: string }) {
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const img = new Image();
        img.src = src;
        img.onload = () => setLoaded(true);
    }, [src]);

    return (
        <div
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
                loaded ? "opacity-100" : "opacity-0"
            }`}
            style={{
                backgroundImage: `url(${src})`,
            }}
        />
    );
}

export default function App() {
    const [programs, setPrograms] = useState<ProgramData[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchPrograms()
            .then(setPrograms)
            .catch(console.error)
            .finally(() => setIsLoading(false));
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

    const [backgroundSettings, setBackgroundSettings] = useState<BackgroundSettings>({ type: "color", value: "" });

    useEffect(() => {
        get("background_settings").then((val) => {
            if (val) {
                setBackgroundSettings(val);
            } else {
                const saved = localStorage.getItem("background_settings");
                if (saved) {
                    try {
                        const parsed = JSON.parse(saved);
                        setBackgroundSettings(parsed);
                        set("background_settings", parsed);
                    } catch (e) {
                        console.error(e);
                    }
                }
            }
        });
    }, []);

    const saveBackgroundSettings = (settings: BackgroundSettings) => {
        setBackgroundSettings(settings);
        set("background_settings", settings).catch((err) => {
            console.error("Failed to save background settings", err);
            alert("設定の保存に失敗しました。");
        });
    };

    const savePinnedSites = (sites: PinnedSite[]) => {
        setPinnedSites(sites);
        localStorage.setItem("pinned_sites", JSON.stringify(sites));
    };

    const handleAddSite = (site: PinnedSite) => {
        savePinnedSites([...pinnedSites, site]);
    };

    const handleRemoveSite = (id: string) => {
        savePinnedSites(pinnedSites.filter((s) => s.id !== id));
    };

    const handleEditSite = (site: PinnedSite) => {
        savePinnedSites(pinnedSites.map((s) => (s.id === site.id ? site : s)));
    };

    return (
        <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
            <div className="relative flex h-screen w-screen bg-background text-foreground overflow-hidden">
                {backgroundSettings.type === "image" && backgroundSettings.value && (
                    <BackgroundImage key={backgroundSettings.value} src={backgroundSettings.value} />
                )}
                {backgroundSettings.type === "color" && backgroundSettings.value && (
                    <div
                        className="absolute inset-0 transition-colors duration-300"
                        style={{ backgroundColor: backgroundSettings.value }}
                    />
                )}
                {backgroundSettings.type === "image" && backgroundSettings.value && (
                    <div className="absolute inset-0 bg-white/30 dark:bg-black/30 pointer-events-none" />
                )}

                <div className="relative z-10 flex w-full h-full">
                    <SettingsMenu
                        backgroundSettings={backgroundSettings}
                        setBackgroundSettings={saveBackgroundSettings}
                    />

                    {/* Left Sidebar: Recommended Programs */}
                    <Sidebar programs={programs} isOpen={isSidebarOpen} isLoading={isLoading} />

                    {/* Right Main Content: Search */}
                    <div className="flex-1 flex flex-col relative">
                        <Button
                            className="absolute top-4 left-4 z-10"
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            size="icon-lg"
                            variant="ghost"
                        >
                            {isSidebarOpen ? <PanelLeftClose size={24} /> : <PanelLeftOpen size={24} />}
                        </Button>

                        <div className="flex-1 flex flex-col items-center justify-center p-8">
                            <div className="w-full max-w-2xl space-y-8">
                                <div className="text-center">
                                    <h1 className="text-4xl font-bold text-foreground">{greet}</h1>
                                </div>

                                <SearchForm onSearch={handleSearch} />

                                <PinnedSites
                                    sites={pinnedSites}
                                    onAdd={handleAddSite}
                                    onRemove={handleRemoveSite}
                                    onEdit={handleEditSite}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ThemeProvider>
    );
}
