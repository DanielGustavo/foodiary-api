export interface FileEventHandler {
  handle(input: { fileKey: string }): void;
}
