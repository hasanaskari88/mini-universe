// Serialize sparse checkpoint RPCs so later progress cannot overtake an in-flight write.
export function createSerialSaveQueue(save) {
  if (typeof save !== "function") throw new TypeError("A checkpoint save function is required");
  let tail = Promise.resolve();
  return (checkpoint) => {
    const task = tail.then(() => save(checkpoint));
    // A failed save is returned to its caller but must not poison later retries.
    tail = task.catch(() => undefined);
    return task;
  };
}
