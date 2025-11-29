import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Thumbnail } from "@/components/thumbnail";

// Define a compatible interface for the program data used in the sidebar
export interface SidebarProgram {
    id: string;
    title: string;
    url: string;
    thumbnail: string;
    status: number;
    duration?: number;
}

interface SidebarProps {
    programs: SidebarProgram[];
    isOpen: boolean;
}

export function Sidebar({ programs, isOpen }: SidebarProps) {
    return (
        <div
            className={`flex flex-col border shadow bg-card text-card-foreground rounded-2xl transition-all duration-300 ease-in-out overflow-hidden ${
                isOpen ? "w-72 ml-4 mt-4 mr-0 opacity-100" : "w-0 ml-0 mt-4 opacity-0"
            }`}
        >
            <ScrollArea className="w-72 flex-1 overflow-y-auto px-4">
                <ul className="space-y-4 py-4">
                    {programs.map((program) => (
                        <li key={program.id}>
                            <a href={program.url} className="block">
                                <Thumbnail
                                    url={program.url}
                                    src={program.thumbnail}
                                    isLive={program.status === 1}
                                    isScheduled={program.status === 0}
                                    duration={program.duration ?? 0}
                                    className="w-full rounded-t-lg"
                                />
                                <h2 className="font-semibold text-md line-clamp-2 mt-2">{program.title}</h2>
                            </a>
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
    );
}
