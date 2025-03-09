import axios from "axios";
import * as cheerio from "cheerio";

interface TalentData {
    url: string;
    name_jp: string;
    name_en: string;
    isGraduated: boolean;
}

interface GroupData {
    name: string;
    url: string;
}

export interface PageData {
    talents: TalentData[];
    groups: GroupData[];
    currentGroup: string;
}

export default async function run(gp?: string): Promise<PageData> {
    const response = await axios.get("https://hololive.hololivepro.com/talents", {
        params: {
            gp,
        },
    });
    const $ = cheerio.load(response.data);

    // タレントの一覧を取得
    const talents: TalentData[] = $(".talent_list li a")
        .map((_, el) => {
            const url = $(el).attr("href")!.toString();
            const pathname = new URL(url).pathname;
            const talentPagtUrl = pathname.split("/").filter(Boolean).pop();

            const jpNameRaw = $(el)
                .find("h3")
                .contents()
                .filter(function () {
                    return this.nodeType === 3;
                })
                .text()
                .trim();

            // 名前の先頭に"【卒業】TALENT_NAME"のようなカッコが付いている場合は卒業フラグをつける
            const isGraduated = jpNameRaw.startsWith("【");

            const name_jp = isGraduated ? jpNameRaw.slice(jpNameRaw.indexOf("】") + 1).trim() : jpNameRaw;
            const name_en = $(el).find("h3 span").text().trim();

            return {
                url: talentPagtUrl ?? "",
                name_jp,
                name_en: name_en !== "" ? name_en : name_jp,
                isGraduated,
            };
        })
        .toArray();

    const groups = $(".talent ul li a")
        .map((_, el) => {
            const url = new URL($(el).attr("href")!.toString());
            const name = $(el).text();
            return {
                url: url.searchParams.get("gp") ?? "",
                name: name,
            };
        })
        .toArray();

    const currentGroup = $(".talent ul li.active a").text();

    return {
        talents,
        groups,
        currentGroup,
    };
}
