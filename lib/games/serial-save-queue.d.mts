export function createSerialSaveQueue<T>(save: (checkpoint: T) => Promise<void>): (checkpoint: T) => Promise<void>;
