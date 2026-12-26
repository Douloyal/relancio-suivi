import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { toast } from "sonner";

const mocks = vi.hoisted(() => ({
  saveProspect: vi.fn(),
  classifyProspect: vi.fn(),
}));

vi.mock("@tanstack/react-start", () => ({ useServerFn: (fn: unknown) => fn }));
vi.mock("@/lib/crm.functions", () => ({
  saveProspect: mocks.saveProspect,
  saveQuote: vi.fn(),
  deleteRecord: vi.fn(),
}));
vi.mock("@/lib/ai.functions", () => ({ classifyProspect: mocks.classifyProspect }));
vi.mock("sonner", () => ({ toast: { success: vi.fn(), error: vi.fn() } }));

import { ProspectForm } from "@/components/relancio/forms";
import { LanguageProvider } from "@/lib/language";

describe("prospect creation feedback", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.localStorage.clear();
    mocks.saveProspect.mockResolvedValue({ id: "new-prospect-id" });
    mocks.classifyProspect.mockRejectedValue(new Error("AI unavailable"));
  });

  afterEach(() => cleanup());

  it("keeps the save confirmation and reports a separate AI ranking failure", async () => {
    const onClose = vi.fn();
    const queryClient = new QueryClient();
    render(
      <QueryClientProvider client={queryClient}>
        <LanguageProvider>
          <ProspectForm item={null} onClose={onClose} />
        </LanguageProvider>
      </QueryClientProvider>,
    );

    fireEvent.change(screen.getByLabelText("Nom du contact"), {
      target: { value: "Test prospect" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Enregistrer" }));

    await waitFor(() => expect(onClose).toHaveBeenCalledTimes(1));
    await waitFor(() =>
      expect(toast.error).toHaveBeenCalledWith(
        "Prospect enregistré, mais classement IA non effectué. Vous pouvez le relancer depuis sa fiche.",
      ),
    );
    expect(toast.success).toHaveBeenCalledWith("Enregistrement effectué");
    expect(mocks.saveProspect).toHaveBeenCalledTimes(1);
    expect(mocks.classifyProspect).toHaveBeenCalledWith({
      data: { prospect_id: "new-prospect-id", lang: "fr" },
    });
  });
});
