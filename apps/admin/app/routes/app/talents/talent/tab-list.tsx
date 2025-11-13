import { Link, useNavigate } from "react-router";
import { Button } from "~/components/ui/button";
import { ButtonGroup } from "~/components/ui/button-group";

const data = [
  { id: "home", title: "詳細", link: "/app/talents/:talentId/" },
  {
    id: "programs",
    title: "プログラム一覧",
    link: "/app/talents/:talentId/programs",
  },
  {
    id: "colabo-programs",
    title: "コラボプログラム一覧",
    link: "/app/talents/:talentId/colabo-programs",
  },
  {
    id: "channels",
    title: "チャンネル一覧",
    link: "/app/talents/:talentId/channels",
  },
];

function replaceTalentIdInLink(link: string, talentId: string) {
  return link.replace(":talentId", talentId);
}

export function TabList({
  talentId,
  activeTab,
}: {
  talentId: string;
  activeTab?: string;
}) {
  const navigate = useNavigate();

  function onClickTab(tabId: string) {
    const tab = data.find((t) => t.id === tabId);
    if (tab) {
      const link = replaceTalentIdInLink(tab.link, talentId);
      navigate(link);
    }
  }

  return (
    <div className=" container mx-auto py-4">
      <ButtonGroup>
        {data.map((tab) => (
          <Button
            key={tab.id}
            variant={tab.id === activeTab ? "default" : "outline"}
            onClick={() => onClickTab(tab.id)}
          >
            {tab.title}
          </Button>
        ))}
      </ButtonGroup>
    </div>
  );
}
