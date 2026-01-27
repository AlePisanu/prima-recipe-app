import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Autocomplete } from "./Autocomplete";

describe("autocomplete", () => {
    it("check if autocomplete options are showed correctly", () => {
        const fn = vi.fn();

        render(
            <Autocomplete
                label="test"
                placeholder="test"
                value=""
                onChange={fn}
                suggestions={["Chicken"]}
            />
        );

        const input = screen.getByLabelText("test");

        fireEvent.change(input, { target: { value: "ch" } });
        fireEvent.click(screen.getByText("Chicken"));

        expect(fn).toHaveBeenCalledWith("Chicken");
    })
})


vi.mock("../../../services/api", () => ({
  api: {
    getIngredients: vi.fn().mockResolvedValue([
      "Chicken",
      "Beef",
      "Pork",
    ]),
  },
}));

import { waitFor } from "@testing-library/react";
import { StepTwo } from "../../features/stepper/StepTwo";
import { MemoryRouter } from "react-router-dom";

describe("Dynamic ingredient search (integration)", () => {
  it("shows filtered suggestions while typing", async () => {
    
    render(
        <MemoryRouter>
            <StepTwo />
        </MemoryRouter>
    );

    const input = screen.getByLabelText(/ingredient/i);

    fireEvent.change(input, { target: { value: "ch" } });

    await waitFor(() => {
      expect(screen.getByText("Chicken")).toBeInTheDocument();
    });
  });
});