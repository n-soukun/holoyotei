import { ProgramStatus } from "../enums/program/ProgramStatus";
import { StreamingPlatform } from "../enums/program/StreamingPlatform";
import { Program } from "./Program";

const testProgram = new Program({
    videoId: "videoId",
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
});

describe("Program", () => {
    describe("update", () => {
        it("新しいデータがない場合はデータがそのままであること", () => {
            const updatedProgram = testProgram.update({});

            expect(updatedProgram.videoId).toBe("videoId");
            expect(updatedProgram.title).toBe("Title");
            expect(updatedProgram.description.value).toBe("Description");
            expect(updatedProgram.url).toBe("URL");
            expect(updatedProgram.thumbnail).toBe("Thumbnail");
            expect(updatedProgram.status).toBe(ProgramStatus.SCHEDULED);
            expect(updatedProgram.platform).toBe(StreamingPlatform.YouTube);
        });

        it("新しいデータに更新されること", () => {
            const program = testProgram.update({});

            const updatedProgram = program.update({
                title: "New Title",
                description: "New Description",
                url: "New URL",
                thumbnail: "New Thumbnail",
                status: ProgramStatus.LIVE,
            });

            expect(updatedProgram.title).toBe("New Title");
        });

        it("古いステータスに更新しようとしたらエラーを返すこと", () => {
            const program = testProgram.update({
                status: ProgramStatus.ENDED,
            });
            expect(() =>
                program.update({
                    title: "New Title",
                    description: "New Description",
                    url: "New URL",
                    thumbnail: "New Thumbnail",
                    status: ProgramStatus.LIVE,
                    actualStartTime: new Date(),
                })
            ).toThrow("New status value must be bigger than the current status");
        });

        it("保存すると状態が変わること", () => {
            const unsavedProgram = testProgram.update({});

            const savedProgram = unsavedProgram.save({
                id: 1,
                createdAt: new Date(),
                updatedAt: new Date(),
            });

            expect(savedProgram.isSaved()).toBe(true);
        });

        it("自身の状態を正しく返すこと", () => {
            const unsavedProgram = testProgram.update({});
            expect(unsavedProgram.isSaved()).toBe(false);

            const savedProgram = unsavedProgram.save({
                id: 1,
                createdAt: new Date(),
                updatedAt: new Date(),
            });

            expect(savedProgram.isSaved()).toBe(true);
        });
    });

    it("上書き保存は更新日時のみで行えること", () => {
        const savedProgram = new Program<"saved">({
            id: 1,
            createdAt: new Date(),
            updatedAt: new Date(),
            videoId: "videoId",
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
        });

        const updatedAt = new Date();
        const updatedProgram = savedProgram.save({
            updatedAt: new Date(),
        });

        expect(updatedProgram.updatedAt.toString()).toBe(updatedAt.toString());
    });
});
