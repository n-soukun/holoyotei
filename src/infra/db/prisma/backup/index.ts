import fs from "fs";
import path from "path";
import { createPrismaClient } from "..";
import { DataPackerV1 } from "./v1/packer";
import { JsonLoaderV1 } from "./v1/jsonloader";

export async function TakeDBSnapshot(log?: (mes: string) => void): Promise<void> {
    log = log ?? console.log;
    log("TakeDBSnapshot start");
    const prisma = createPrismaClient();
    try {
        const __dirname = import.meta.dirname;
        const outputPath = path.join(__dirname, "../../../../../snapshots");
        log("outputPath: " + outputPath);
        // ディレクトリがなければ作る
        if (!fs.existsSync(outputPath)) {
            fs.mkdirSync(outputPath);
        }
        const packer = new DataPackerV1({ outputPath });
        log("initailize packer:  " + packer.outputPath);

        // Talent
        const talentCount = await prisma.talent.count();
        for (let i = 0; i < Math.ceil(talentCount / 100); i++) {
            const talents = await prisma.talent.findMany({
                skip: i * 100,
                take: 100,
            });
            packer.push("talent", talents);
        }

        // TalentGroup
        const talentGroupCount = await prisma.talentGroup.count();
        for (let i = 0; i < Math.ceil(talentGroupCount / 100); i++) {
            const talentGroups = await prisma.talentGroup.findMany({
                skip: i * 100,
                take: 100,
                include: {
                    talents: {
                        select: {
                            id: true,
                        },
                    },
                },
            });
            packer.push("talentGroup", talentGroups);
        }

        // Program
        const programCount = await prisma.program.count();
        for (let i = 0; i < Math.ceil(programCount / 100); i++) {
            const programs = await prisma.program.findMany({
                skip: i * 100,
                take: 100,
                include: {
                    colaboTalents: {
                        select: {
                            id: true,
                        },
                    },
                },
            });
            packer.push("program", programs);
        }

        // YtChannel
        const ytChannelCount = await prisma.youTubeChannel.count();
        for (let i = 0; i < Math.ceil(ytChannelCount / 100); i++) {
            const ytChannels = await prisma.youTubeChannel.findMany({
                skip: i * 100,
                take: 100,
            });
            packer.push("ytChannel", ytChannels);
        }
    } catch (error) {
        if (error instanceof Error) {
            log("TakeDBSnapshot error: " + error.message);
            throw error;
        } else {
            log("TakeDBSnapshot error: Unknown error");
            throw error;
        }
    } finally {
        prisma.$disconnect();
    }
}

export async function loadDBSnapshot(path: string, log?: (mes: string) => void): Promise<void> {
    log = log ?? console.log;
    log("loadSnapshot start");

    const loader = new JsonLoaderV1({
        inputPath: path,
    });

    // Talent
    loader.onLoad("talent", async (items) => {
        const prisma = createPrismaClient();
        await prisma.talent.createMany({
            data: items,
        });
        await prisma.$disconnect();
    });

    // TalentGroup
    loader.onLoad("talentGroup", async (items) => {
        const prisma = createPrismaClient();
        await prisma.$transaction(
            items.map((item) =>
                prisma.talentGroup.create({
                    data: {
                        ...item,
                        talents: {
                            connect: item.talents,
                        },
                    },
                })
            )
        );
        await prisma.$disconnect();
    });

    // Program
    loader.onLoad("program", async (items) => {
        const prisma = createPrismaClient();
        await prisma.$transaction(
            items.map((item) =>
                prisma.program.create({
                    data: {
                        ...item,
                        colaboTalents: {
                            connect: item.colaboTalents,
                        },
                    },
                })
            )
        );
        await prisma.$disconnect();
    });

    // YtChannel
    loader.onLoad("ytChannel", async (items) => {
        const prisma = createPrismaClient();
        await prisma.youTubeChannel.createMany({
            data: items,
        });
        await prisma.$disconnect();
    });

    await loader.start();
    log("All data loaded.");

    // オートインクリメントのリセット
    log("Resetting auto increment values...");
    const prisma = createPrismaClient();

    const resetAutoIncrement = async (table: string) => {
        const maxIdResult = (await prisma.$queryRawUnsafe(`SELECT MAX(id) FROM "${table}"`)) as { max: number }[];
        const maxId = maxIdResult[0].max;
        if (maxId === null) {
            log(`No data found in ${table}. Skipping auto increment reset.`);
            return;
        }
        const result = (await prisma.$queryRawUnsafe(`SELECT pg_get_serial_sequence('"${table}"', 'id')`)) as {
            pg_get_serial_sequence: string;
        }[];
        const sequenceName = result[0].pg_get_serial_sequence;
        await prisma.$executeRawUnsafe(`ALTER SEQUENCE ${sequenceName} RESTART WITH ${maxId + 1}`);
        log(`${table} auto increment reset to ${maxId + 1}`);
    };

    await resetAutoIncrement("Talent");
    await resetAutoIncrement("TalentGroup");
    await resetAutoIncrement("Program");
    await resetAutoIncrement("YouTubeChannel");
    await prisma.$disconnect();
    log("Snapshot loaded successfully.");
}
