-- CreateTable
CREATE TABLE "Program" (
    "id" SERIAL NOT NULL,
    "videoId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "thumbnail" TEXT NOT NULL,
    "status" INTEGER NOT NULL,
    "platform" TEXT NOT NULL,
    "scheduledStartTime" TIMESTAMP(3) NOT NULL,
    "scheduledEndTime" TIMESTAMP(3),
    "actualStartTime" TIMESTAMP(3),
    "actualEndTime" TIMESTAMP(3),
    "concurrentViewers" INTEGER,
    "viewCount" INTEGER,
    "duration" INTEGER,
    "talentId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Program_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "YouTubeChannel" (
    "id" SERIAL NOT NULL,
    "channelId" TEXT NOT NULL,
    "customUrl" TEXT NOT NULL,
    "talentId" INTEGER,
    "title" TEXT NOT NULL,
    "icon" TEXT NOT NULL,
    "bannerExternalUrl" TEXT,
    "url" TEXT NOT NULL,
    "subscriberCount" INTEGER NOT NULL,
    "callbackUrl" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "YouTubeChannel_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Talent" (
    "id" SERIAL NOT NULL,
    "nameJp" TEXT NOT NULL,
    "nameEn" TEXT NOT NULL,
    "birthday" TIMESTAMP(3) NOT NULL,
    "debut" TIMESTAMP(3) NOT NULL,
    "icon" TEXT NOT NULL,
    "youtubeSubscribers" INTEGER NOT NULL DEFAULT 0,
    "isGraduated" BOOLEAN NOT NULL DEFAULT false,
    "isGroup" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Talent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TalentGroup" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "icon" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TalentGroup_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_TalentsColaboPrograms" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_TalentsColaboPrograms_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_TalentToTalentGroup" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_TalentToTalentGroup_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "Program_videoId_key" ON "Program"("videoId");

-- CreateIndex
CREATE UNIQUE INDEX "YouTubeChannel_channelId_key" ON "YouTubeChannel"("channelId");

-- CreateIndex
CREATE UNIQUE INDEX "YouTubeChannel_customUrl_key" ON "YouTubeChannel"("customUrl");

-- CreateIndex
CREATE UNIQUE INDEX "Talent_nameJp_key" ON "Talent"("nameJp");

-- CreateIndex
CREATE UNIQUE INDEX "Talent_nameEn_key" ON "Talent"("nameEn");

-- CreateIndex
CREATE INDEX "_TalentsColaboPrograms_B_index" ON "_TalentsColaboPrograms"("B");

-- CreateIndex
CREATE INDEX "_TalentToTalentGroup_B_index" ON "_TalentToTalentGroup"("B");

-- AddForeignKey
ALTER TABLE "Program" ADD CONSTRAINT "Program_talentId_fkey" FOREIGN KEY ("talentId") REFERENCES "Talent"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "YouTubeChannel" ADD CONSTRAINT "YouTubeChannel_talentId_fkey" FOREIGN KEY ("talentId") REFERENCES "Talent"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TalentsColaboPrograms" ADD CONSTRAINT "_TalentsColaboPrograms_A_fkey" FOREIGN KEY ("A") REFERENCES "Program"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TalentsColaboPrograms" ADD CONSTRAINT "_TalentsColaboPrograms_B_fkey" FOREIGN KEY ("B") REFERENCES "Talent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TalentToTalentGroup" ADD CONSTRAINT "_TalentToTalentGroup_A_fkey" FOREIGN KEY ("A") REFERENCES "Talent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TalentToTalentGroup" ADD CONSTRAINT "_TalentToTalentGroup_B_fkey" FOREIGN KEY ("B") REFERENCES "TalentGroup"("id") ON DELETE CASCADE ON UPDATE CASCADE;
