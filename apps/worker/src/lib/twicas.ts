import { TwiCasClient } from "twicas-api";
import { TwiCasWebHookReceiver } from "twicas-api/express";

import env from "../env.js";
import { Prisma } from "@holoyotei/db";
import { createProgram, updateProgram } from "../services/program.js";

export const twicasClient = new TwiCasClient({
    clientId: env.TWICAS_CLIENT_ID,
    clientSecret: env.TWICAS_CLIENT_SECRET,
});

export const twicasWebHookReceiver = new TwiCasWebHookReceiver(env.TWICAS_WEBHOOK_SIGNAITURE);

twicasWebHookReceiver.on("received", async (payload) => {
    if (payload.broadcaster.is_live) {
        const data: Prisma.ProgramCreateInput = {
            videoId: payload.movie.id,
            title: payload.movie.title,
            description: "",
            url: `https://twitcasting.tv/${payload.broadcaster.screen_id}`,
            thumbnail: payload.movie.small_thumbnail,
            status: payload.movie.is_live ? 1 : 2,
            platform: "TwitCasting",
            scheduledStartTime: new Date(payload.movie.created),
            actualStartTime: new Date(payload.movie.created),
            concurrentViewers: payload.movie.current_view_count,
            isEmbeddable: false,
        };
        await createProgram(data, data, (message: string) => {
            console.log(message);
        });
    } else {
        const data: Prisma.ProgramUpdateInput = {
            status: 2,
            actualEndTime: new Date(),
            isEmbeddable: false,
        };
        await updateProgram(
            {
                platform: "TwitCasting",
                videoId: payload.movie.id,
            },
            data,
            (message: string) => {
                console.log(message);
            }
        );
    }
});
