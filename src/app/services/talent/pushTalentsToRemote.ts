import { Program } from "@/core/entities/Program";
import { Talent } from "@/core/entities/Talent";
import { YouTubeChannel } from "@/core/entities/YouTubeChannel";
import { TalentGroup } from "@/core/entities/TalentGroup";
import { D1Talent, IHoloyoteiWebAPIProvider } from "@/app/providers/holoyoteiWebAPI";

export type TalentWithRelations = Talent<"saved"> & {
    programs: Program<"saved">[];
    colaboPrograms: Program<"saved">[];
    ytChannels: YouTubeChannel<"saved">[];
    talentGroups: TalentGroup<"saved">[];
};

function toD1Talent(talent: TalentWithRelations): D1Talent {
    const program = talent.programs.find((p) => p.status === 1);
    const colabo = talent.colaboPrograms.find((p) => p.status === 1);
    const status = program ? 2 : colabo ? 1 : 0; // 2: 配信中, 1: 出演中, 0: オフライン
    return {
        id: talent.id,
        nameJp: talent.nameJp,
        nameEn: talent.nameEn,
        icon: talent.icon,
        banner: talent.ytChannels[0].bannerExternalUrl,
        status: status,
        youtubeSubscribers: talent.youtubeSubscribers,
        url: program?.url ?? colabo?.url ?? talent.ytChannels[0].url,
        isGroup: talent.isGroup,
        isGraduated: talent.isGraduated,
        createdAt: talent.createdAt.toISOString(),
        updatedAt: talent.updatedAt.toISOString(),
    };
}

function talentDiff(t1: D1Talent, t2: D1Talent): boolean {
    return (
        t1.nameJp !== t2.nameJp ||
        t1.nameEn !== t2.nameEn ||
        t1.icon !== t2.icon ||
        t1.banner !== t2.banner ||
        t1.status !== t2.status ||
        t1.youtubeSubscribers !== t2.youtubeSubscribers ||
        t1.url !== t2.url ||
        t1.isGroup !== t2.isGroup ||
        t1.isGraduated !== t2.isGraduated
    );
}

export async function pushTalentsToRemote(
    talents: TalentWithRelations[],
    api: IHoloyoteiWebAPIProvider
): Promise<void> {
    for (const talent of talents) {
        const d1Talent = toD1Talent(talent);
        const remoteTalent = await api.talents.get(d1Talent.id).catch(() => {
            throw new Error("タレント情報の取得に失敗しました: " + d1Talent.id);
        });
        if (!remoteTalent) {
            await api.talents.create(d1Talent).catch(() => {
                throw new Error("タレント情報の登録に失敗しました: " + d1Talent.id);
            });
        } else {
            if (talentDiff(d1Talent, remoteTalent)) {
                await api.talents.update(d1Talent.id, d1Talent).catch(() => {
                    throw new Error("タレント情報の更新に失敗しました: " + d1Talent.id);
                });
            }
        }
    }
}
