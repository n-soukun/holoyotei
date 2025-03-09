/*
  Warnings:

  - You are about to drop the column `name` on the `Talent` table. All the data in the column will be lost.
  - Added the required column `birthday` to the `Talent` table without a default value. This is not possible if the table is not empty.
  - Added the required column `debut` to the `Talent` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nameEn` to the `Talent` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nameJp` to the `Talent` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Talent" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nameJp" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "birthday" DATETIME NOT NULL,
    "debut" DATETIME NOT NULL,
    "icon" TEXT NOT NULL,
    "youtubeSubscribers" INTEGER NOT NULL DEFAULT 0,
    "isGraduated" BOOLEAN NOT NULL DEFAULT false,
    "isGroup" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Talent" ("createdAt", "icon", "id", "isGraduated", "isGroup", "updatedAt", "youtubeSubscribers") SELECT "createdAt", "icon", "id", "isGraduated", "isGroup", "updatedAt", "youtubeSubscribers" FROM "Talent";
DROP TABLE "Talent";
ALTER TABLE "new_Talent" RENAME TO "Talent";
CREATE UNIQUE INDEX "Talent_nameJp_key" ON "Talent"("nameJp");
CREATE UNIQUE INDEX "Talent_nameEn_key" ON "Talent"("nameEn");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
