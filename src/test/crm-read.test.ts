import { describe, expect, it, vi } from "vitest";
import { readAllRows } from "@/lib/crm-read.server";

describe("CRM paginated reads", () => {
  it("continues after shortened batches using the actual received count", async () => {
    const read = vi
      .fn()
      .mockResolvedValueOnce({ data: [{ id: "a" }, { id: "b" }], error: null })
      .mockResolvedValueOnce({ data: [{ id: "c" }], error: null })
      .mockResolvedValueOnce({ data: [], error: null });

    await expect(readAllRows<{ id: string }>(read)).resolves.toEqual([
      { id: "a" },
      { id: "b" },
      { id: "c" },
    ]);
    expect(read.mock.calls.map((call) => call[0])).toEqual([0, 2, 3]);
  });

  it("does not hide a failed read after a partial batch", async () => {
    const read = vi
      .fn()
      .mockResolvedValueOnce({ data: [{ id: "a" }], error: null })
      .mockResolvedValueOnce({ data: null, error: new Error("read failed") });

    await expect(readAllRows<{ id: string }>(read)).rejects.toThrow(
      "Impossible de charger les données.",
    );
    expect(read).toHaveBeenCalledTimes(2);
  });
});
