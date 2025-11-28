/*
  Warnings:

  - A unique constraint covering the columns `[name]` on the table `TalentGroup` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "TalentGroup_name_key" ON "TalentGroup"("name");
