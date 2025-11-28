// https://dev.twitch.tv/docs/api/get-started/

import { jest } from "@jest/globals";

jest.mock("axios");

import axios from "axios";
import { getTwitchAppAccessToken } from "../../src/api-client/token.js";

const exampleData = {
    access_token: "jostpf5q0puzmxmkba9iyug38kjtg",
    expires_in: 5011271,
    token_type: "bearer",
};

const mockedAxios = axios as jest.Mocked<typeof axios>;
mockedAxios.post = jest.fn() as jest.MockedFunction<typeof axios.post>;
mockedAxios.post.mockResolvedValue({ data: exampleData });

describe("getTwitchAppAccessToken", () => {
    it("should return access token", async () => {
        const token = await getTwitchAppAccessToken();
        expect(token).toBe(exampleData.access_token);
    });
});
