import { prisma } from "~/lib/prisma";

export interface UpsertUserParams {
    email: string;
    name?: string | null;
    icon?: string | null;
}

export function upsertUserForAuth(params: UpsertUserParams) {
    return prisma.user.upsert({
        where: { email: params.email },
        update: {
            name: params.name,
            icon: params.icon,
        },
        create: {
            email: params.email,
            name: params.name,
            icon: params.icon,
        },
        select: {
            id: true,
            email: true,
        },
    });
}

export function findUserById(id: string) {
    return prisma.user.findUnique({
        where: { id },
    });
}
