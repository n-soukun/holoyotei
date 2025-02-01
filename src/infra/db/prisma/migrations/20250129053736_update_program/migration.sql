/*
  Warnings:

  - A unique constraint covering the columns `[videoId]` on the table `Program` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX `Program_videoId_key` ON `Program`(`videoId`);
