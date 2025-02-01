/*
  Warnings:

  - A unique constraint covering the columns `[channelId]` on the table `YouTubeChannel` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `YouTubeChannel_channelId_key` ON `YouTubeChannel`(`channelId`);
