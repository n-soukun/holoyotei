import { useEffect } from "react";
import { useBlocker } from "react-router-dom";

export function useNavigationBlocker(isBlocked: boolean) {
  const blocker = useBlocker(() => isBlocked);

  useEffect(() => {
    if (blocker.state === "blocked") {
      const confirmLeave = window.confirm(
        "変更が保存されていません。本当に移動しますか？"
      );
      if (confirmLeave) {
        blocker.proceed(); // 遷移を続行
      } else {
        blocker.reset(); // 遷移をキャンセル
      }
    }
  }, [blocker]);

  return blocker;
}
