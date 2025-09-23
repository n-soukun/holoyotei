import { Queue, Worker } from "bullmq";
import { connection } from "../../db/ioredis";
import { Talent } from "@/core/entities/Talent";
import { initHoloDataService } from "@/infra/factories/services";
import { AdditionalInputData } from "@/app/services/misc/initHoloData";

const additionalData: AdditionalInputData = {
    talents: [
        {
            groups: ["ホロライブ"],
            channelId: "UCJFZiqLMntJufDCHc6bQixg",
            talent: new Talent({
                nameJp: "hololive",
                nameEn: "hololive",
                icon: "",
                birthday: new Date("2016-9-7"),
                debut: new Date("2017-9-7"),
                youtubeSubscribers: 0,
                activeScore: null,
                isGraduated: false,
                isGroup: true,
            }),
        },
        {
            groups: ["ホロライブEnglish"],
            channelId: "UCotXwY6s8pWmuWd_snKYjhg",
            talent: new Talent({
                nameJp: "hololive English",
                nameEn: "hololive English",
                icon: "",
                birthday: new Date("2016-9-9"),
                debut: new Date("2020-9-9"),
                youtubeSubscribers: 0,
                activeScore: null,
                isGraduated: false,
                isGroup: true,
            }),
        },
        {
            groups: ["ホロライブインドネシア"],
            channelId: "UCfrWoRGlawPQDQxxeIDRP0Q",
            talent: new Talent({
                nameJp: "hololive Indonesia",
                nameEn: "hololive Indonesia",
                icon: "",
                birthday: new Date("2016-4-10"),
                debut: new Date("2020-4-10"),
                youtubeSubscribers: 0,
                activeScore: null,
                isGraduated: false,
                isGroup: true,
            }),
        },
        {
            groups: ["ReGLOSS"],
            channelId: "UC10wVt6hoQiwySRhz7RdOUA",
            talent: new Talent({
                nameJp: "ReGLOSS",
                nameEn: "ReGLOSS",
                icon: "",
                birthday: new Date("2016-9-4"),
                debut: new Date("2023-9-9"),
                youtubeSubscribers: 0,
                activeScore: null,
                isGraduated: false,
                isGroup: true,
            }),
        },
        {
            groups: ["FLOW GLOW"],
            channelId: "UCu2n3qHuOuQIygREMnWeQWg",
            talent: new Talent({
                nameJp: "FLOW GLOW",
                nameEn: "FLOW GLOW",
                icon: "",
                birthday: new Date("2016-11-7"),
                debut: new Date("2023-11-9"),
                youtubeSubscribers: 0,
                activeScore: null,
                isGraduated: false,
                isGroup: true,
            }),
        },
    ],
};

export const fetchHololiveMembersQueue = new Queue("fetchHololiveMembers", { connection });

export const fetchHololiveMembersWorker = new Worker(
    "fetchHololiveMembers",
    async (job) => {
        await initHoloDataService((mes) => {
            job.log(mes);
        }, additionalData);
    },
    { connection, autorun: false }
);
