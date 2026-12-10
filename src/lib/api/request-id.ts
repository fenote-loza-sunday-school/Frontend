export const REQUEST_ID_HEADER = "x-request-id";

export function createRequestId() {
  return globalThis.crypto.randomUUID();
}
