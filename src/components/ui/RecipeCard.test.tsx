import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { RecipeCard } from "./RecipeCard";

describe("test button like/dislike", () => {

    it("check if like/dislike function are triggered", () => {
        const fn = vi.fn();
        const fn2 = vi.fn();

        render(<RecipeCard title="1" category="2" area="3" image="2" onLike={fn} onDislike={fn2} />);

        fireEvent.click(screen.getByText("I love it!"));
        fireEvent.click(screen.getByText("Dislike!"));

        expect(fn).toHaveBeenCalled();
        expect(fn2).toHaveBeenCalled();
    })
})