import { z } from "zod";
import { prisma } from "../lib/prisma";
import { sessionStorage } from "../modules/sessions.server";

import type { Route } from "./+types/api.users.@me.favorite-talents";

export async function loader({ request }: Route.LoaderArgs) {
    const cookie = request.headers.get("Cookie");
    const session = await sessionStorage.getSession(cookie);

    if (!session.has("user")) {
        throw new Response("Unauthorized", { status: 401 });
    }

    const userId = session.get("user")!.id;

    const user = await prisma.user.findUnique({
        where: { id: userId },
        include: {
            favoriteTalents: {
                include: {
                    talent: true,
                },
            },
        },
    });

    if (!user) {
        throw new Response("Internal Server Error", { status: 500 });
    }

    const talents = user.favoriteTalents.map((f) => f.talent);

    return {
        talents,
        size: talents.length,
    };
}

export type LoaderData = Awaited<ReturnType<typeof loader>>;

export async function action({ request }: Route.ActionArgs) {
    const cookie = request.headers.get("Cookie");
    const session = await sessionStorage.getSession(cookie);

    if (!session.has("user")) {
        return new Response("Unauthorized", { status: 401 });
    }

    const userId = session.get("user")!.id;

    switch (request.method) {
        case "POST": {
            const data = await request.json();
            const result = z.object({ talentId: z.string() }).safeParse(data);
            if (!result.success) {
                console.error(result.error);
                return new Response("Bad Request", { status: 400 });
            }
            const idList = result.data.talentId
                .split(",")
                .map((str) => parseInt(str, 10))
                .filter((id) => Number.isInteger(id))
                .slice(0, 5); // 5人まで

            // 既存のトピック情報を取得
            // プログラムのトピックは維持して、タレントのトピックは更新する
            const newTalentTopics = idList.map((id) => `talent-${id}`);

            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            const [_, updatedUser] = await prisma.$transaction([
                prisma.user.update({
                    where: { id: userId },
                    data: {
                        favoriteTalents: { deleteMany: {} },
                    },
                }),
                prisma.user.update({
                    where: { id: userId },
                    data: {
                        favoriteTalents: {
                            create: idList.map((id, i) => ({ order: i, talentId: id })),
                        },
                        topics: {
                            set: newTalentTopics.map((topic) => ({ topic })),
                        },
                    },
                    include: { favoriteTalents: true },
                }),
            ]);
            return Response.json(updatedUser, { status: 200 });
        }
        default:
            return new Response("Method Not Allowed", { status: 405 });
    }
}
