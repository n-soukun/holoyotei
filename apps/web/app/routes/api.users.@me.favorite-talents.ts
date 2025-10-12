import { z } from "zod";
import { User } from "@holoyotei/db";
import { prisma } from "../lib/prisma";
import { sessionStorage } from "../modules/sessions.server";

import type { Route } from "./+types/api.users.@me.favorite-talents";

export async function loader({ request }: Route.LoaderArgs) {
    // セッション情報を取得
    const session = await sessionStorage.getSession(request.headers.get("Cookie"));

    let sessionUser: User | null = null;
    if (session.has("user")) {
        sessionUser = session.get("user")!;
    } else {
        throw new Response("Unauthorized", { status: 401 });
    }

    const user = await prisma.user.findUnique({
        where: { id: sessionUser.id },
        include: {
            favoriteTalents: {
                include: {
                    talent: true,
                },
            },
        },
    });
    const talents = user?.favoriteTalents.map((f) => f.talent) || [];

    return {
        talents,
        size: talents.length,
    };
}

export type LoaderData = Awaited<ReturnType<typeof loader>>;

export async function action({ request }: Route.ActionArgs) {
    // セッション情報を取得
    const session = await sessionStorage.getSession(request.headers.get("Cookie"));

    let sessionUser: User | null = null;
    if (session.has("user")) {
        sessionUser = session.get("user")!;
    } else {
        return new Response("Unauthorized", { status: 401 });
    }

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
                    where: { id: sessionUser.id },
                    data: {
                        favoriteTalents: { deleteMany: {} },
                    },
                }),
                prisma.user.update({
                    where: { id: sessionUser.id },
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
