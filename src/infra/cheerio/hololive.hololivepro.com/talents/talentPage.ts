import axios from "axios";
import * as cheerio from "cheerio";

export interface TalentData {
    birthday: string;
    debut: string;
    height: string;
    unitName: string;
    illustrator: string;
}

export interface PageData {
    name_jp: string;
    name_en: string;
    catchphrase: string;
    description: string;
    data: TalentData;
    links: {
        name: string;
        url: string;
    }[];
    isGraduated: boolean;
}

export default async function run(path: string): Promise<PageData> {
    const response = await axios.get("https://hololive.hololivepro.com/talents/" + path);
    const $ = cheerio.load(response.data);

    const jpNameRaw = $()
        .find("h1")
        .contents()
        .filter(function () {
            return this.nodeType === 3;
        })
        .text()
        .trim();

    // 名前の先頭に"【卒業】TALENT_NAME"のようなカッコが付いている場合は卒業フラグをつける
    const isGraduated = jpNameRaw.startsWith("【");

    const name_jp = isGraduated ? jpNameRaw.slice(jpNameRaw.indexOf("】") + 1).trim() : jpNameRaw;
    const name_en = $().find("h1 span").text().trim();

    const catchphrase = $().find(".catch").text();
    const description = $().find("p.txt").text();

    const links = $(".t_sns li a")
        .map((_, el) => {
            return {
                name: $(el).text(),
                url: $(el).attr("href") ?? "",
            };
        })
        .toArray();

    const data = $(".talent_data dl")
        .map((_, el) => {
            const key = $(el).find("dt").text();
            const value = $(el).find("dd").text();
            return {
                key,
                value,
            };
        })
        .toArray();

    const birthday = data.find((d) => d.key === "誕生日")?.value ?? "";
    const debut = data.find((d) => d.key === "初配信日")?.value ?? "";
    const height = data.find((d) => d.key === "身長")?.value ?? "";
    const unitName = data.find((d) => d.key === "ユニット")?.value ?? "";
    const illustrator = data.find((d) => d.key === "イラストレーター")?.value ?? "";

    return {
        name_jp,
        name_en: name_en !== "" ? name_en : name_jp,
        catchphrase,
        description,
        data: {
            birthday,
            debut,
            height,
            unitName,
            illustrator,
        },
        links,
        isGraduated,
    };
}
