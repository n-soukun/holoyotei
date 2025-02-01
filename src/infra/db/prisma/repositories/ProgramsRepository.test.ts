import { StreamingPlatform } from "@/core/enums/program/StreamingPlatform";
import { createPrismaClient } from "../index";
import { ProgramsRepository } from "./ProgramsRepository";
import { Program } from "@/core/entities/Program";
import { ProgramStatus } from "@/core/enums/program/ProgramStatus";

const testProgram = new Program({
    videoId: "Video ID",
    title: "Title",
    description: "Description",
    url: "URL",
    thumbnail: "Thumbnail",
    status: ProgramStatus.SCHEDULED,
    platform: StreamingPlatform.YouTube,
    scheduledStartTime: new Date(),
    scheduledEndTime: null,
    actualStartTime: null,
    actualEndTime: null,
    concurrentViewers: 0,
    viewCount: 0,
});

describe("ProgramsRepository", () => {
    it("番組の作成", async () => {
        const prisma = createPrismaClient();
        const repository = new ProgramsRepository(prisma);

        const created = await repository.save(testProgram);
        expect(created.title).toBe(testProgram.title);
    });

    it("番組の取得", async () => {
        const prisma = createPrismaClient();
        const repository = new ProgramsRepository(prisma);

        const created = await repository.save(testProgram);
        const found = await repository.findById(created.id);
        expect(found?.title).toBe(testProgram.title);
    });

    it("番組の更新", async () => {
        const prisma = createPrismaClient();
        const repository = new ProgramsRepository(prisma);

        const created = await repository.save(testProgram);
        const updated = created.update({ title: "New Title" });
        const saved = await repository.save(updated);
        expect(saved.title).toBe("New Title");
    });

    it("番組の削除", async () => {
        const prisma = createPrismaClient();
        const repository = new ProgramsRepository(prisma);

        const created = await repository.save(testProgram);
        await repository.delete(created.id);
        const found = await repository.findById(created.id);
        expect(found).toBeNull();
    });
});
