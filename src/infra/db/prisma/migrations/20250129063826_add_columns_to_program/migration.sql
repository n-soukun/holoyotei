/*
  Warnings:

  - Added the required column `scheduledStartTime` to the `Program` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `Program` ADD COLUMN `actualEndTime` DATETIME(3) NULL,
    ADD COLUMN `actualStartTime` DATETIME(3) NULL,
    ADD COLUMN `scheduledEndTime` DATETIME(3) NULL,
    ADD COLUMN `scheduledStartTime` DATETIME(3) NOT NULL;
