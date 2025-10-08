import { LoaderFunctionArgs } from "@remix-run/node";
import { User } from "@holoyotei/db";
import { prisma } from "../lib/prisma";
import { sessionStorage } from "../modules/sessions.server";

export async function loader({ request }: LoaderFunctionArgs) {
    // セッション情報を取得
    const session = await sessionStorage.getSession(request.headers.get("Cookie"));

    let user: User | null = null;
    if (session.has("user")) {
        user = await prisma.user.findUnique({
            where: { id: session.get("user")!.id },
        });
    }

    if (!user) {
        return new Response("Unauthorized", { status: 401 });
    }

    return Response.json(user, { status: 200 });
}
