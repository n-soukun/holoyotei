/*
  Warnings:

  - A unique constraint covering the columns `[customUrl]` on the table `YouTubeChannel` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE `Talent` ADD COLUMN `isGraduated` BOOLEAN NOT NULL DEFAULT false;

-- CreateIndex
CREATE UNIQUE INDEX `YouTubeChannel_customUrl_key` ON `YouTubeChannel`(`customUrl`);
