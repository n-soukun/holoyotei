import { createProgram } from "./createProgram";
import { ProgramsRepository } from "@/infra/db/memory/repositories/ProgramsRepository";
import { ProgramStatus } from "@/core/enums/program/ProgramStatus";
import { StreamingPlatform } from "@/core/enums/program/StreamingPlatform";

describe("createProgram", () => {
    it("creates a program", async () => {
        const repo = new ProgramsRepository();
        const data = {
            videoId: "abc123",
            title: "My Program",
            description: "A program description",
            url: "https://example.com",
            thumbnail: "https://example.com/image.png",
            status: ProgramStatus.SCHEDULED,
            platform: StreamingPlatform.YouTube,
            scheduledStartTime: new Date(),
            scheduledEndTime: null,
            actualStartTime: null,
            actualEndTime: null,
            viewCount: null,
            concurrentViewers: null,
            duration: null,
        };
        const program = await createProgram(data, repo);
        expect(program.id).toBe(0);
        expect(program.title).toBe("My Program");
        expect(program.description.value).toBe("A program description");
        expect(program.url).toBe("https://example.com");
        expect(program.thumbnail).toBe("https://example.com/image.png");
        expect(program.status).toBe(ProgramStatus.SCHEDULED);
    });

    it("saves the program to the repository", async () => {
        const repo = new ProgramsRepository();
        const data = {
            videoId: "abc123",
            title: "My Program",
            description: "A program description",
            url: "https://example.com",
            thumbnail: "https://example.com/image.png",
            status: ProgramStatus.SCHEDULED,
            platform: StreamingPlatform.YouTube,
        };
        await createProgram(data, repo);
        const programs = await repo.findMany();
        expect(programs.length).toBe(1);
        expect(programs[0].title).toBe("My Program");
    });
});
