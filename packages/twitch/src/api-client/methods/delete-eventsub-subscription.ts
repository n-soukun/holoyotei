import { twitchAPIClient } from "../axiosInstance.js";
import { AxiosError } from "axios";

export interface DeleteEventSubSubscriptionParams {
    id: string;
}

export async function deleteEventSubSubscription(
    params?: DeleteEventSubSubscriptionParams,
    axiosInstance = twitchAPIClient
): Promise<void> {
    try {
        await axiosInstance.delete("/eventsub/subscriptions", {
            params,
        });
    } catch (error) {
        if (error instanceof AxiosError && error.response?.status === 404) {
            return;
        } else if (error instanceof AxiosError && error.response) {
            console.error("Twitch API Error:", error.response.data);
        }
        return Promise.reject(error);
    }
}
