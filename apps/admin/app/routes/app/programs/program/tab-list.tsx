import { useNavigate } from "react-router";
import { Button } from "~/components/ui/button";
import { ButtonGroup } from "~/components/ui/button-group";

const data = [
  { id: "home", title: "詳細", link: "/app/programs/:programId/" },
  {
    id: "colabo-talents",
    title: "コラボタレント一覧",
    link: "/app/programs/:programId/colabo-talents",
  },
];

function replaceProgramIdInLink(link: string, programId: string) {
  return link.replace(":programId", programId);
}

export function TabList({
  programId,
  activeTab,
}: {
  programId: string;
  activeTab?: string;
}) {
  const navigate = useNavigate();

  function onClickTab(tabId: string) {
    const tab = data.find((t) => t.id === tabId);
    if (tab) {
      const link = replaceProgramIdInLink(tab.link, programId);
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
