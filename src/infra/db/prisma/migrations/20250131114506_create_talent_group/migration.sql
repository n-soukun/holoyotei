-- AlterTable
ALTER TABLE `Talent` ADD COLUMN `isGroup` BOOLEAN NOT NULL DEFAULT false;

-- CreateTable
CREATE TABLE `TalentGroup` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `icon` VARCHAR(191) NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `_TalentToTalentGroup` (
    `A` INTEGER NOT NULL,
    `B` INTEGER NOT NULL,

    UNIQUE INDEX `_TalentToTalentGroup_AB_unique`(`A`, `B`),
    INDEX `_TalentToTalentGroup_B_index`(`B`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `_TalentToTalentGroup` ADD CONSTRAINT `_TalentToTalentGroup_A_fkey` FOREIGN KEY (`A`) REFERENCES `Talent`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `_TalentToTalentGroup` ADD CONSTRAINT `_TalentToTalentGroup_B_fkey` FOREIGN KEY (`B`) REFERENCES `TalentGroup`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;
