/*
  Warnings:

  - Added the required column `subscriberCount` to the `YouTubeChannel` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `YouTubeChannel` ADD COLUMN `subscriberCount` INTEGER NOT NULL;
