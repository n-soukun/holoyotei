import { prisma } from "../lib/prisma";

export const getTotalLiveViewers = async (): Promise<number> => {
    const result = await prisma.program.aggregate({
        where: {
            status: 1,
        },
        _sum: {
            concurrentViewers: true,
        },
    });
    return result._sum.concurrentViewers || 0;
};
