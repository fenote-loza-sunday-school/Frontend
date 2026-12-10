import { describe, expect, it } from "vitest";
import { validateFile } from "./upload";

const png = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 0]);

describe("validateFile", () => {
  it("accepts a real PNG", async () => {
    expect(await validateFile(new File([png], "a.png", { type: "image/png" }))).toBeNull();
  });
  it("rejects a renamed file whose bytes don't match", async () => {
    const error = await validateFile(
      new File([new Uint8Array([1, 2, 3, 4])], "a.png", { type: "image/png" }),
    );
    expect(error?.messageKey).toBe("upload.badType");
  });
  it("rejects files over the limit", async () => {
    const error = await validateFile(new File([png], "a.png", { type: "image/png" }), {
      accept: ["image/png"],
      maxBytes: 4,
    });
    expect(error?.messageKey).toBe("upload.tooLarge");
  });
});
