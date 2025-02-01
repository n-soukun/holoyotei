-- DropForeignKey
ALTER TABLE `YouTubeChannel` DROP FOREIGN KEY `YouTubeChannel_talentId_fkey`;

-- DropIndex
DROP INDEX `YouTubeChannel_talentId_fkey` ON `YouTubeChannel`;

-- AlterTable
ALTER TABLE `YouTubeChannel` MODIFY `talentId` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `YouTubeChannel` ADD CONSTRAINT `YouTubeChannel_talentId_fkey` FOREIGN KEY (`talentId`) REFERENCES `Talent`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
