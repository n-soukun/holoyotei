// https://dev.twitch.tv/docs/api/reference/#get-eventsub-subscriptions

import { jest } from "@jest/globals";

import { type AxiosInstance } from "axios";
import { deleteEventSubSubscription } from "../../../src/api-client/methods/delete-eventsub-subscription.js";

const deleteMock = jest.fn<(...args: any[]) => any>();

const mockAxios = {
    delete: deleteMock,
} as unknown as AxiosInstance;

describe("deleteEventSubSubscription", () => {
    it("Pattern 1", async () => {
        const params = {
            id: "26b1c993-bfcf-44d9-b876-379dacafe75a",
        };

        const result = undefined;

        deleteMock.mockResolvedValueOnce({ data: result });

        const response = await deleteEventSubSubscription(params, mockAxios);
        expect(response).toEqual(result);
    });
});
