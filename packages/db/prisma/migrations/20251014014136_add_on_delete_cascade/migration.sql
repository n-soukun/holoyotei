-- DropForeignKey
ALTER TABLE "public"."FavoriteTalentsOnUsers" DROP CONSTRAINT "FavoriteTalentsOnUsers_talentId_fkey";

-- DropForeignKey
ALTER TABLE "public"."FavoriteTalentsOnUsers" DROP CONSTRAINT "FavoriteTalentsOnUsers_userId_fkey";

-- DropForeignKey
ALTER TABLE "public"."WebPushSubscription" DROP CONSTRAINT "WebPushSubscription_userId_fkey";

-- AddForeignKey
ALTER TABLE "WebPushSubscription" ADD CONSTRAINT "WebPushSubscription_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FavoriteTalentsOnUsers" ADD CONSTRAINT "FavoriteTalentsOnUsers_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FavoriteTalentsOnUsers" ADD CONSTRAINT "FavoriteTalentsOnUsers_talentId_fkey" FOREIGN KEY ("talentId") REFERENCES "Talent"("id") ON DELETE CASCADE ON UPDATE CASCADE;
