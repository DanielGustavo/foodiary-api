export interface QueueEventHandler {
  process(input: Record<string, unknown>): Promise<void>;
}
