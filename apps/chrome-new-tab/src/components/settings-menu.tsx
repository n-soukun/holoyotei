import { Settings } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { BackgroundSettings } from "../types";

interface SettingsMenuProps {
    backgroundSettings: BackgroundSettings;
    setBackgroundSettings: (settings: BackgroundSettings) => void;
}

export function SettingsMenu({ backgroundSettings, setBackgroundSettings }: SettingsMenuProps) {
    const { theme, setTheme } = useTheme();

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="ghost" size="icon-lg" className="absolute top-4 right-4 z-10">
                    <Settings size={24} />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 mr-4">
                <div className="grid gap-4">
                    <div className="space-y-2">
                        <h4 className="font-medium leading-none">設定</h4>
                        <p className="text-sm text-muted-foreground">外観をカスタマイズします。</p>
                    </div>
                    <div className="grid gap-2">
                        <Label>テーマ</Label>
                        <RadioGroup
                            defaultValue={theme}
                            onValueChange={(value) => setTheme(value as "light" | "dark" | "system")}
                            className="grid grid-cols-3 gap-4"
                        >
                            <div>
                                <RadioGroupItem value="light" id="light" className="peer sr-only" />
                                <Label
                                    htmlFor="light"
                                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                                >
                                    Light
                                </Label>
                            </div>
                            <div>
                                <RadioGroupItem value="dark" id="dark" className="peer sr-only" />
                                <Label
                                    htmlFor="dark"
                                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                                >
                                    Dark
                                </Label>
                            </div>
                            <div>
                                <RadioGroupItem value="system" id="system" className="peer sr-only" />
                                <Label
                                    htmlFor="system"
                                    className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
                                >
                                    System
                                </Label>
                            </div>
                        </RadioGroup>
                    </div>
                    <div className="grid gap-2">
                        <Label>背景</Label>
                        <Tabs
                            defaultValue={backgroundSettings.type}
                            onValueChange={(val) =>
                                setBackgroundSettings({ ...backgroundSettings, type: val as "color" | "image" })
                            }
                        >
                            <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger value="color">色</TabsTrigger>
                                <TabsTrigger value="image">画像</TabsTrigger>
                            </TabsList>
                            <TabsContent value="color">
                                <div className="grid gap-2">
                                    <Label htmlFor="color">背景色</Label>
                                    <div className="flex gap-2">
                                        <Input
                                            id="color"
                                            type="color"
                                            className="w-12 h-10 p-1 cursor-pointer"
                                            value={
                                                backgroundSettings.type === "color"
                                                    ? backgroundSettings.value
                                                    : "#000000"
                                            }
                                            onChange={(e) =>
                                                setBackgroundSettings({
                                                    type: "color",
                                                    value: e.target.value,
                                                    fileName: undefined,
                                                })
                                            }
                                        />
                                        <Input
                                            type="text"
                                            value={backgroundSettings.type === "color" ? backgroundSettings.value : ""}
                                            onChange={(e) =>
                                                setBackgroundSettings({
                                                    type: "color",
                                                    value: e.target.value,
                                                    fileName: undefined,
                                                })
                                            }
                                            placeholder="#000000"
                                            className="flex-1"
                                        />
                                    </div>
                                </div>
                            </TabsContent>
                            <TabsContent value="image">
                                <div className="grid gap-2">
                                    <Label htmlFor="image-file">画像を選択</Label>
                                    {backgroundSettings.type === "image" && backgroundSettings.fileName && (
                                        <p className="text-xs text-muted-foreground truncate">
                                            現在の画像: {backgroundSettings.fileName}
                                        </p>
                                    )}
                                    <Input
                                        id="image-file"
                                        type="file"
                                        accept="image/*"
                                        className="cursor-pointer"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file) {
                                                if (file.size > 100 * 1024 * 1024) {
                                                    alert(
                                                        "画像サイズが大きすぎます。100MB以下の画像を使用してください。"
                                                    );
                                                    return;
                                                }
                                                const reader = new FileReader();
                                                reader.onloadend = () => {
                                                    setBackgroundSettings({
                                                        type: "image",
                                                        value: reader.result as string,
                                                        fileName: file.name,
                                                    });
                                                };
                                                reader.readAsDataURL(file);
                                            }
                                        }}
                                    />
                                    <p className="text-[10px] text-muted-foreground">
                                        ※画像はブラウザ内に保存されます。大きな画像は保存できない場合があります。
                                    </p>
                                </div>
                            </TabsContent>
                        </Tabs>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    );
}
