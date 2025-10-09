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
    "topicId" TEXT,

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
    "topicId" TEXT,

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
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT,
    "icon" TEXT,
    "locale" TEXT,
    "theme" TEXT,
    "notificationGerira" BOOLEAN NOT NULL DEFAULT true,
    "notificationGeriraMode" TEXT NOT NULL DEFAULT 'all',
    "notificationMyoshiStartProgram" BOOLEAN NOT NULL DEFAULT true,
    "notificationMyoshiCreateProgram" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WebPushSubscription" (
    "id" TEXT NOT NULL,
    "endpoint" TEXT NOT NULL,
    "p256dh" TEXT NOT NULL,
    "auth" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WebPushSubscription_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WebPushTopic" (
    "id" TEXT NOT NULL,
    "topic" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "WebPushTopic_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FavoriteTalentsOnUsers" (
    "userId" TEXT NOT NULL,
    "talentId" INTEGER NOT NULL,
    "order" INTEGER NOT NULL,

    CONSTRAINT "FavoriteTalentsOnUsers_pkey" PRIMARY KEY ("userId","talentId")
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

-- CreateTable
CREATE TABLE "_UserToWebPushTopic" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_UserToWebPushTopic_AB_pkey" PRIMARY KEY ("A","B")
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
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "WebPushSubscription_endpoint_key" ON "WebPushSubscription"("endpoint");

-- CreateIndex
CREATE UNIQUE INDEX "WebPushTopic_topic_key" ON "WebPushTopic"("topic");

-- CreateIndex
CREATE INDEX "_TalentsColaboPrograms_B_index" ON "_TalentsColaboPrograms"("B");

-- CreateIndex
CREATE INDEX "_TalentToTalentGroup_B_index" ON "_TalentToTalentGroup"("B");

-- CreateIndex
CREATE INDEX "_UserToWebPushTopic_B_index" ON "_UserToWebPushTopic"("B");

-- AddForeignKey
ALTER TABLE "Program" ADD CONSTRAINT "Program_topicId_fkey" FOREIGN KEY ("topicId") REFERENCES "WebPushTopic"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Program" ADD CONSTRAINT "Program_talentId_fkey" FOREIGN KEY ("talentId") REFERENCES "Talent"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "YouTubeChannel" ADD CONSTRAINT "YouTubeChannel_talentId_fkey" FOREIGN KEY ("talentId") REFERENCES "Talent"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Talent" ADD CONSTRAINT "Talent_topicId_fkey" FOREIGN KEY ("topicId") REFERENCES "WebPushTopic"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "WebPushSubscription" ADD CONSTRAINT "WebPushSubscription_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FavoriteTalentsOnUsers" ADD CONSTRAINT "FavoriteTalentsOnUsers_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FavoriteTalentsOnUsers" ADD CONSTRAINT "FavoriteTalentsOnUsers_talentId_fkey" FOREIGN KEY ("talentId") REFERENCES "Talent"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TalentsColaboPrograms" ADD CONSTRAINT "_TalentsColaboPrograms_A_fkey" FOREIGN KEY ("A") REFERENCES "Program"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TalentsColaboPrograms" ADD CONSTRAINT "_TalentsColaboPrograms_B_fkey" FOREIGN KEY ("B") REFERENCES "Talent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TalentToTalentGroup" ADD CONSTRAINT "_TalentToTalentGroup_A_fkey" FOREIGN KEY ("A") REFERENCES "Talent"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TalentToTalentGroup" ADD CONSTRAINT "_TalentToTalentGroup_B_fkey" FOREIGN KEY ("B") REFERENCES "TalentGroup"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_UserToWebPushTopic" ADD CONSTRAINT "_UserToWebPushTopic_A_fkey" FOREIGN KEY ("A") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_UserToWebPushTopic" ADD CONSTRAINT "_UserToWebPushTopic_B_fkey" FOREIGN KEY ("B") REFERENCES "WebPushTopic"("id") ON DELETE CASCADE ON UPDATE CASCADE;
