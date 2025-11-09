// https://dev.twitch.tv/docs/api/reference/#get-streams

import { jest } from "@jest/globals";

import { type AxiosInstance } from "axios";
import { getStreams } from "../../../src/api-client/methods/get-streams.js";

const getMock = jest.fn<(...args: any[]) => any>();

const mockAxios = {
    get: getMock,
} as unknown as AxiosInstance;

describe("getStreams", () => {
    it("Pattern 1", async () => {
        const result = {
            data: [
                {
                    id: "123456789",
                    user_id: "98765",
                    user_login: "sandysanderman",
                    user_name: "SandySanderman",
                    game_id: "494131",
                    game_name: "Little Nightmares",
                    type: "live",
                    title: "hablamos y le damos a Little Nightmares 1",
                    tags: ["Español"],
                    viewer_count: 78365,
                    started_at: "2021-03-10T15:04:21Z",
                    language: "es",
                    thumbnail_url: "https://static-cdn.jtvnw.net/previews-ttv/live_user_auronplay-{width}x{height}.jpg",
                    tag_ids: [],
                    is_mature: false,
                },
            ],
            pagination: {
                cursor: "eyJiIjp7IkN1cnNvciI6ImV5SnpJam8zT0RNMk5TNDBORFF4TlRjMU1UY3hOU3dpWkNJNlptRnNjMlVzSW5RaU9uUnlkV1Y5In0sImEiOnsiQ3Vyc29yIjoiZXlKeklqb3hOVGs0TkM0MU56RXhNekExTVRZNU1ESXNJbVFpT21aaGJITmxMQ0owSWpwMGNuVmxmUT09In19",
            },
        };
        getMock.mockResolvedValueOnce({ data: result });

        const response = await getStreams({}, mockAxios);
        expect(response).toEqual(result);
    });

    it("Pattern 2", async () => {
        const params = {
            user_login: ["afro", "cohhcarnage", "lana_lux"],
        };
        const result = {
            data: [
                {
                    id: "40952121085",
                    user_id: "101051819",
                    user_login: "afro",
                    user_name: "Afro",
                    game_id: "32982",
                    game_name: "Grand Theft Auto V",
                    type: "live",
                    title: "Jacob: Digital Den Laptops & Routers | NoPixel | !MAINGEAR !FCF",
                    tags: ["English"],
                    viewer_count: 1490,
                    started_at: "2021-03-10T03:18:11Z",
                    language: "en",
                    thumbnail_url: "https://static-cdn.jtvnw.net/previews-ttv/live_user_afro-{width}x{height}.jpg",
                    tag_ids: [],
                    is_mature: false,
                },
            ],
            pagination: {},
        };
        getMock.mockResolvedValueOnce({ data: result });

        const response = await getStreams(params, mockAxios);
        expect(response).toEqual(result);
    });
});
