/*
  Warnings:

  - A unique constraint covering the columns `[platform,videoId]` on the table `Program` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[platform,channelId]` on the table `YouTubeChannel` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[platform,customUrl]` on the table `YouTubeChannel` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "public"."Program_videoId_key";

-- DropIndex
DROP INDEX "public"."YouTubeChannel_channelId_key";

-- DropIndex
DROP INDEX "public"."YouTubeChannel_customUrl_key";

-- CreateIndex
CREATE UNIQUE INDEX "Program_platform_videoId_key" ON "Program"("platform", "videoId");

-- CreateIndex
CREATE UNIQUE INDEX "YouTubeChannel_platform_channelId_key" ON "YouTubeChannel"("platform", "channelId");

-- CreateIndex
CREATE UNIQUE INDEX "YouTubeChannel_platform_customUrl_key" ON "YouTubeChannel"("platform", "customUrl");
