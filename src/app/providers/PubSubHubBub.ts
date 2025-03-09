export interface WebSubProvider {
    subscribe(topic: string): Promise<void>;
    unsubscribe(topic: string): Promise<void>;
}
