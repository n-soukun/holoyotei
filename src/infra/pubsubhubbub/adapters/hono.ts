import { Context } from "hono";

type MeybePromise<T> = T | Promise<T>;

export async function pubsubHonoAdapter(
    c: Context,
    fun: (req: Request, res: Response) => MeybePromise<Response>
): Promise<Context> {
    c.res = await fun(c.req.raw, c.res);
    return c;
}
