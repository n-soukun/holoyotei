import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

import HoloyoteiLogoWhite from "../assets/holoyotei_white.svg";
import HoloyoteiLogoBlack from "../assets/holoyotei_black.svg";
import { ProgramItem, ProgramItemSkeleton, type ProgramData } from "./program-item";

// Define a compatible interface for the program data used in the sidebar

interface SidebarProps {
    programs: ProgramData[];
    isOpen: boolean;
    isLoading?: boolean;
}

export function Sidebar({ programs, isOpen, isLoading }: SidebarProps) {
    return (
        <div
            className={`flex flex-col border shadow bg-card text-card-foreground rounded-2xl transition-[width,opacity,margin] duration-300 ease-in-out overflow-hidden ${
                isOpen ? "w-72 ml-4 my-4 mr-0 opacity-100" : "w-0 ml-0 my-4 opacity-0"
            }`}
        >
            <ScrollArea className="w-72 flex-1 overflow-y-auto px-4">
                <ul className="space-y-4 py-4 w-64">
                    {isLoading
                        ? Array.from({ length: 5 }).map((_, i) => (
                              <li key={i}>
                                  <ProgramItemSkeleton />
                              </li>
                          ))
                        : programs.map((program) => (
                              <li key={program.id}>
                                  <ProgramItem program={program} />
                              </li>
                          ))}
                </ul>
                <div className="flex justify-center pb-4">
                    <a href="https://www.holoyotei.net">
                        <Button variant="outline">もっと見る</Button>
                    </a>
                </div>
                <div className="flex flex-col items-center justify-center mt-4 border-t pt-4">
                    <div className="text-xs text-muted-foreground">Powerd by</div>
                    <a href="https://www.holoyotei.net" target="_blank" rel="noopener noreferrer">
                        <img src={HoloyoteiLogoBlack} alt="Holoyotei Logo" className="h-4 mt-2 mb-4 dark:hidden" />
                        <img
                            src={HoloyoteiLogoWhite}
                            alt="Holoyotei Logo"
                            className="h-4 mt-2 mb-4 hidden dark:block"
                        />
                    </a>
                </div>
            </ScrollArea>
        </div>
    );
}
