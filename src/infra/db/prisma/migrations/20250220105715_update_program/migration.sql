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
    "talentId" INTEGER,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Program_talentId_fkey" FOREIGN KEY ("talentId") REFERENCES "Talent" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);
INSERT INTO "new_Program" ("actualEndTime", "actualStartTime", "concurrentViewers", "createdAt", "description", "duration", "id", "platform", "scheduledEndTime", "scheduledStartTime", "status", "talentId", "thumbnail", "title", "updatedAt", "url", "videoId", "viewCount") SELECT "actualEndTime", "actualStartTime", "concurrentViewers", "createdAt", "description", "duration", "id", "platform", "scheduledEndTime", "scheduledStartTime", "status", "talentId", "thumbnail", "title", "updatedAt", "url", "videoId", "viewCount" FROM "Program";
DROP TABLE "Program";
ALTER TABLE "new_Program" RENAME TO "Program";
CREATE UNIQUE INDEX "Program_videoId_key" ON "Program"("videoId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
