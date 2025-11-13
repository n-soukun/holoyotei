import { Outlet } from "react-router";

export const handle = {
  breadcrumb: "プログラム一覧",
};

export default async function ProgramLayout() {
  return <Outlet />;
}
