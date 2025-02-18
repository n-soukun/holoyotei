import { createBullBoard } from "@bull-board/api";
import { BullMQAdapter } from "@bull-board/api/bullMQAdapter";
import { HonoAdapter } from "@bull-board/hono";
import { serveStatic } from "hono/bun";

import { fetchHololiveMembersQueue } from "../bullmq/queues/fetchHololiveMembers";
import { fetchYouTubeChannelFeedQueue } from "../bullmq/queues/fetchYouTubeChannelFeed";
import { fetchYouTubeVideoInfoQueue } from "../bullmq/queues/fetchYouTubeVideoInfo";
import { syncLiveScheduleQueue } from "../bullmq/queues/syncLiveSchedule";
import { syncLiveStateQueue } from "../bullmq/queues/syncLiveState";
import { syncTalentsInfoQueue } from "../bullmq/queues/syncTalentsInfo";
import { fetchYouTubeChannelInfoQueue } from "../bullmq/queues/fetchYouTubeChannelInfo";
import { subscribeYouTubeChannelFeedQueue } from "../bullmq/queues/subscribeYouTubeChannelFeed";
import { updateSubscribesQueue } from "../bullmq/queues/updateSubscribes";

const serverAdapter = new HonoAdapter(serveStatic);
createBullBoard({
    queues: [
        new BullMQAdapter(fetchHololiveMembersQueue),
        new BullMQAdapter(fetchYouTubeChannelFeedQueue),
        new BullMQAdapter(fetchYouTubeVideoInfoQueue),
        new BullMQAdapter(fetchYouTubeChannelInfoQueue),
        new BullMQAdapter(syncLiveScheduleQueue),
        new BullMQAdapter(syncLiveStateQueue),
        new BullMQAdapter(syncTalentsInfoQueue),
        new BullMQAdapter(subscribeYouTubeChannelFeedQueue),
        new BullMQAdapter(updateSubscribesQueue),
    ],
    serverAdapter,
});

const basePath = "/admin/bull";
serverAdapter.setBasePath(basePath);

export { basePath, serverAdapter };
