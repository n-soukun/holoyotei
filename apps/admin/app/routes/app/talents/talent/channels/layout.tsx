import { Outlet } from "react-router";

export const handle = {
  breadcrumb: "タレントのチャンネル一覧",
};

export function TalentChannelsLayout() {
  return <Outlet />;
}
