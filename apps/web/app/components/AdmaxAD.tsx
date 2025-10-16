/* eslint-disable @typescript-eslint/ban-ts-comment */
import { useLocation } from "react-router";
import { useEffect, useRef } from "react";

export interface AdmaxADProps {
    admaxId: string;
    width: number;
    height: number;
    type: "banner" | "switch";
    nonce: string;
}

type AdmaxAdType = {
    admax_id: string; // 広告ID
    type: string; // PC/SP切替広告なら"switch"
};

export const AdmaxAD: React.FC<AdmaxADProps> = ({ admaxId, width, height, type, nonce }: AdmaxADProps) => {
    const location = useLocation();

    const containerRef = useRef<HTMLDivElement>(null);

    const tagId = "admax-tag-" + admaxId;

    useEffect(() => {
        // windowオブジェクトの広告リストを初期化
        // @ts-ignore
        if (!window["admaxads"]) window["admaxads"] = [];
        // 広告リストを取得
        // @ts-ignore
        const admaxads: AdmaxAdType[] = window["admaxads"];
        // 広告リストになかったら追加
        if (!admaxads.some((ad) => ad.admax_id === admaxId))
            admaxads.push({
                admax_id: admaxId,
                type: type,
            });
        // 外部JSを読み込んで広告リストを実際に表示
        const tag = document.createElement("script");
        tag.src = "https://adm.shinobi.jp/st/t.js";
        tag.nonce = `nonce-${nonce}`;
        tag.async = true;
        document.body.appendChild(tag);
        // アンマウント時にJSタグと広告情報を削除
        return () => {
            // tag が既に DOM から外れている場合に removeChild で例外が出るので
            // element.remove() を使うか親が存在するか確認してから削除する
            try {
                // HTMLElement.remove は DOM 標準だが型安全に扱う
                const maybeElem = tag as HTMLElement;
                if (typeof maybeElem.remove === "function") {
                    // 親が無くても安全（存在しなければ noop）
                    maybeElem.remove();
                } else if (tag.parentNode) {
                    tag.parentNode.removeChild(tag);
                }
            } catch (e) {
                // 失敗しても無視（開発モードの二度マウント/アンマウント等に対応）
            }

            // 配列から削除する際、見つからなければ splice を呼ばない
            const idx = admaxads.findIndex((ad) => ad.admax_id === admaxId);
            if (idx >= 0) admaxads.splice(idx, 1);

            // @ts-ignore
            window["__admax_tag__"] = undefined;
            // @ts-ignore
            window["__admax_render__"] = undefined;
        };
    }, [location.pathname, admaxId, type]);

    useEffect(() => {
        if (!containerRef.current) return;

        // MutationObserverを作成
        const observer = new MutationObserver((mutationsList) => {
            for (const mutation of mutationsList) {
                if (mutation.type === "childList") {
                    // 子要素が追加された場合
                    // tagId内の子要素を一つ残して削除
                    const elem = document.getElementById(tagId);
                    if (elem) {
                        while (elem.childNodes.length > 1) {
                            const first: ChildNode | null = elem.firstChild;
                            if (!first) break;
                            // 親が一致するか確認してから削除
                            if (first.parentNode === elem) {
                                elem.removeChild(first);
                            } else {
                                break;
                            }
                        }
                    }
                }
            }
        });

        // 監視するオプションを指定
        const config = { childList: true, subtree: true };

        // 親要素を監視開始
        observer.observe(containerRef.current, config);

        // コンポーネントがアンマウントされるときに監視を停止
        return () => {
            observer.disconnect();
        };
    }, [tagId]);

    return (
        <div
            nonce={"nonce-" + nonce}
            ref={containerRef}
            id={tagId}
            className="admax-ads"
            data-admax-id={admaxId}
            style={{
                display: "inline-block",
                width: `${width}px`,
                height: `${height}px`,
            }}
        />
    );
};
