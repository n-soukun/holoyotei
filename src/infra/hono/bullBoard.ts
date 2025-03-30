import { createBullBoard } from "@bull-board/api";
import { BullMQAdapter } from "@bull-board/api/bullMQAdapter";
import { HonoAdapter } from "@bull-board/hono";
import { serveStatic } from "@hono/node-server/serve-static";

import { fetchHololiveMembersQueue } from "../bullmq/queues/fetchHololiveMembers";
import { fetchYouTubeChannelFeedQueue } from "../bullmq/queues/fetchYouTubeChannelFeed";
import { fetchYouTubeVideoInfoQueue } from "../bullmq/queues/fetchYouTubeVideoInfo";
import { syncLiveScheduleQueue } from "../bullmq/queues/syncLiveSchedule";
import { syncLiveStateQueue } from "../bullmq/queues/syncLiveState";
import { syncTalentsInfoQueue } from "../bullmq/queues/syncTalentsInfo";
import { fetchYouTubeChannelInfoQueue } from "../bullmq/queues/fetchYouTubeChannelInfo";
import { subscribeYouTubeChannelFeedQueue } from "../bullmq/queues/subscribeYouTubeChannelFeed";
import { updateSubscribesQueue } from "../bullmq/queues/updateSubscribes";
import { syncD1DataQueue } from "../bullmq/queues/syncD1Data";
import { everyMinutesQueue } from "../bullmq/queues/everyMinutes";
import { everyHourQueue } from "../bullmq/queues/everyHour";
import { sendNotificationsQueue } from "../bullmq/queues/sendNotifications";
import { takeDBSnapshotQueue } from "../bullmq/queues/takeDBSnapshot";
import { loadDBSnapshotQueue } from "../bullmq/queues/loadDBSnapshot";

const serverAdapter = new HonoAdapter(serveStatic);
createBullBoard({
    queues: [
        new BullMQAdapter(everyMinutesQueue),
        new BullMQAdapter(everyHourQueue),
        new BullMQAdapter(fetchHololiveMembersQueue),
        new BullMQAdapter(fetchYouTubeChannelFeedQueue),
        new BullMQAdapter(fetchYouTubeVideoInfoQueue),
        new BullMQAdapter(fetchYouTubeChannelInfoQueue),
        new BullMQAdapter(syncLiveScheduleQueue),
        new BullMQAdapter(syncLiveStateQueue),
        new BullMQAdapter(syncTalentsInfoQueue),
        new BullMQAdapter(subscribeYouTubeChannelFeedQueue),
        new BullMQAdapter(updateSubscribesQueue),
        new BullMQAdapter(syncD1DataQueue),
        new BullMQAdapter(sendNotificationsQueue),
        new BullMQAdapter(takeDBSnapshotQueue),
        new BullMQAdapter(loadDBSnapshotQueue),
    ],
    serverAdapter,
});

const basePath = "/admin/bull";
serverAdapter.setBasePath(basePath);

export { basePath, serverAdapter };
