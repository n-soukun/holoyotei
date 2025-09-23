import { ITalentsRepository } from "@/app/repositories/ITalentsRepository";

export async function syncTalentsInfo(repo: ITalentsRepository) {
    const list = await repo.findMany({
        ytChannels: true,
    });

    for (const talent of list) {
        if (!talent.ytChannels?.length) continue;
        const iconURL = talent.ytChannels.sort((a, b) => b.subscriberCount - a.subscriberCount)[0].icon;
        const subscriberCount = talent.ytChannels.sort((a, b) => b.subscriberCount - a.subscriberCount)[0]
            .subscriberCount;
        const newTalent = talent.update({ icon: iconURL, youtubeSubscribers: subscriberCount });
        await repo.save(newTalent);
    }
}
