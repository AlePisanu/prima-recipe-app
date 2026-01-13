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