import { Outlet } from "react-router";

export const handle = {
  breadcrumb: "プログラム一覧",
};

export default function ProgramLayout() {
  return <Outlet />;
}
