import { CreateTalentGroupDTO } from "@/core/dtos/talentGroup/CreateTalentGroupDTO";
import { TalentGroup } from "@/core/entities/TalentGroup";
import { ITalentGroupsRepository } from "@/app/repositories/ITalentGroupsRepository";

export async function createTalentGroup(
    data: CreateTalentGroupDTO<"unsaved">,
    repo: ITalentGroupsRepository
): Promise<TalentGroup<"saved">> {
    const talentGroup = new TalentGroup(data);
    const saved = await repo.save(talentGroup);
    return saved;
}
