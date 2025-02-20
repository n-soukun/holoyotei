/*
  Warnings:

  - You are about to drop the `_ProgramToTalent` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `talentId` to the `Program` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "_ProgramToTalent_B_index";

-- DropIndex
DROP INDEX "_ProgramToTalent_AB_unique";

-- DropTable
PRAGMA foreign_keys=off;
DROP TABLE "_ProgramToTalent";
PRAGMA foreign_keys=on;

-- CreateTable
CREATE TABLE "_TalentsColaboPrograms" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,
    CONSTRAINT "_TalentsColaboPrograms_A_fkey" FOREIGN KEY ("A") REFERENCES "Program" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "_TalentsColaboPrograms_B_fkey" FOREIGN KEY ("B") REFERENCES "Talent" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Program" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "videoId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "thumbnail" TEXT NOT NULL,
    "status" INTEGER NOT NULL,
    "platform" TEXT NOT NULL,
    "scheduledStartTime" DATETIME NOT NULL,
    "scheduledEndTime" DATETIME,
    "actualStartTime" DATETIME,
    "actualEndTime" DATETIME,
    "concurrentViewers" INTEGER,
    "viewCount" INTEGER,
    "duration" INTEGER,
    "talentId" INTEGER NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Program_talentId_fkey" FOREIGN KEY ("talentId") REFERENCES "Talent" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Program" ("actualEndTime", "actualStartTime", "concurrentViewers", "createdAt", "description", "duration", "id", "platform", "scheduledEndTime", "scheduledStartTime", "status", "thumbnail", "title", "updatedAt", "url", "videoId", "viewCount") SELECT "actualEndTime", "actualStartTime", "concurrentViewers", "createdAt", "description", "duration", "id", "platform", "scheduledEndTime", "scheduledStartTime", "status", "thumbnail", "title", "updatedAt", "url", "videoId", "viewCount" FROM "Program";
DROP TABLE "Program";
ALTER TABLE "new_Program" RENAME TO "Program";
CREATE UNIQUE INDEX "Program_videoId_key" ON "Program"("videoId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE UNIQUE INDEX "_TalentsColaboPrograms_AB_unique" ON "_TalentsColaboPrograms"("A", "B");

-- CreateIndex
CREATE INDEX "_TalentsColaboPrograms_B_index" ON "_TalentsColaboPrograms"("B");
