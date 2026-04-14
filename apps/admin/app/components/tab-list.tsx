import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { Tabs, TabsList, TabsTrigger } from "~/components/ui/tabs";

export type TabListData = {
  id: string;
  title: string;
  link: string;
}[];

export interface TabListProps {
  data: TabListData;
}

export function TabList({ data }: TabListProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState<string | undefined>();

  function normalizePath(path: string) {
    return path.length > 1 ? path.replace(/\/+$/, "") : path;
  }

  useEffect(() => {
    const currentTab = data.find((tab) => {
      const tabPath = normalizePath(tab.link.split("?")[0].split("#")[0]);
      return normalizePath(location.pathname) === tabPath;
    })?.id;
    setActiveTab(currentTab ?? "");
  }, [location.pathname, data]);

  function onClickTab(tabId: string) {
    const tab = data.find((t) => t.id === tabId);
    if (tab) {
      navigate(tab.link);
    }
  }

  return (
    <div className=" border-b">
      <div className=" container mx-auto px-2">
        <Tabs value={activeTab} onValueChange={onClickTab}>
          <TabsList variant="line">
            {data.map((tab) => (
              <TabsTrigger value={tab.id}>{tab.title}</TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
    </div>
  );
}
