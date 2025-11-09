// https://dev.twitch.tv/docs/api/reference/#create-eventsub-subscription

import { jest } from "@jest/globals";

import { type AxiosInstance } from "axios";
import { createEventSubSubscription } from "../../../src/api-client/methods/create-eventsub-subscription.js";

const postMock = jest.fn<(...args: any[]) => any>();

const mockAxios = {
    post: postMock,
} as unknown as AxiosInstance;

describe("createEventSubSubscription", () => {
    it("Pattern 1", async () => {
        const params = {
            type: "user.update",
            version: "1",
            condition: {
                user_id: "1234",
            },
            transport: {
                method: "webhook" as const,
                callback: "https://this-is-a-callback.com",
                secret: "s3cre7",
            },
        };
        const result = {
            data: [
                {
                    id: "26b1c993-bfcf-44d9-b876-379dacafe75a",
                    status: "webhook_callback_verification_pending",
                    type: "user.update",
                    version: "1",
                    condition: {
                        user_id: "1234",
                    },
                    created_at: "2020-11-10T14:32:18.730260295Z",
                    transport: {
                        method: "webhook",
                        callback: "https://this-is-a-callback.com",
                    },
                    cost: 1,
                },
            ],
            total: 1,
            total_cost: 1,
            max_total_cost: 10000,
        };
        postMock.mockResolvedValueOnce({ data: result });

        const response = await createEventSubSubscription(params, mockAxios);
        expect(response).toEqual(result);
    });

    it("Pattern 2", async () => {
        const params = {
            type: "user.update",
            version: "1",
            condition: {
                user_id: "1234",
            },
            transport: {
                method: "websocket" as const,
                session_id: "AQoQexAWVYKSTIu4ec_2VAxyuhAB",
            },
        };
        const result = {
            data: [
                {
                    id: "26b1c993-bfcf-44d9-b876-379dacafe75a",
                    status: "webhook_callback_verification_pending",
                    type: "user.update",
                    version: "1",
                    condition: {
                        user_id: "1234",
                    },
                    created_at: "2020-11-10T14:32:18.730260295Z",
                    transport: {
                        method: "webhook",
                        callback: "https://this-is-a-callback.com",
                    },
                    cost: 1,
                },
            ],
            total: 1,
            total_cost: 1,
            max_total_cost: 10000,
        };
        postMock.mockResolvedValueOnce({ data: result });

        const response = await createEventSubSubscription(params, mockAxios);
        expect(response).toEqual(result);
    });

    it("Pattern 2", async () => {
        const params = {
            type: "user.update",
            version: "1",
            condition: {
                user_id: "1234",
            },
            transport: {
                method: "conduit" as const,
                conduit_id: "bfcfc993-26b1-b876-44d9-afe75a379dac",
            },
        };
        const result = {
            data: [
                {
                    id: "26b1c993-bfcf-44d9-b876-379dacafe75a",
                    status: "enabled",
                    type: "user.update",
                    version: "1",
                    condition: {
                        user_id: "1234",
                    },
                    created_at: "2020-11-10T14:32:18.730260295Z",
                    transport: {
                        method: "conduit",
                        conduit_id: "bfcfc993-26b1-b876-44d9-afe75a379dac",
                    },
                    cost: 1,
                },
            ],
            total: 1,
            total_cost: 1,
            max_total_cost: 10000,
        };
        postMock.mockResolvedValueOnce({ data: result });

        const response = await createEventSubSubscription(params, mockAxios);
        expect(response).toEqual(result);
    });
});
