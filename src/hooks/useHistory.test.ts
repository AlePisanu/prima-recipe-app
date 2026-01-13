import { describe, it, expect, beforeEach } from "vitest";
import { appendHistory, loadHistory } from "./useHistory";
import type { HistoryEntry, HistoryItem } from "../types/history";

describe("appendHistory", () => {
    it("adds a new entry to the top of the history", () => {
        const prevHistory: HistoryItem[] = [
            {
                recipe: {
                    id: "1",
                    title: "Test 1",
                    image: "123456789.jpg",
                    url: 'test'
                },
                feedback: "like",
                inputs: {
                    area: "British",
                    ingredient: "Beef",
                },
                timestamp: 1767972203367,
            },
            {
                recipe: {
                    id: "2",
                    title: "Test 2",
                    image: "123456789.jpg",
                    url: 'test'
                },
                feedback: "like",
                inputs: {
                    area: "British",
                    ingredient: "Beef",
                },
                timestamp: 1767972203368,
            },
        ];
        const newEntry: HistoryEntry = {
            recipe: {
                id: "3",
                title: "Test 3",
                image: "123456789.jpg",
                url: 'test'
            },
            feedback: "like",
            inputs: {
                area: "British",
                ingredient: "Beef",
            },
        };

        const result = appendHistory(prevHistory, newEntry);

        expect(result[0]).toMatchObject({
            recipe: {
                id: "3",
                title: "Test 3",
                image: "123456789.jpg",
                url: 'test'
            },
            feedback: "like",
            inputs: {
                area: "British",
                ingredient: "Beef",
            },
        });
        expect(result).toHaveLength(3);
    });
});

describe("loadHistory", () => {
    beforeEach(() => {
        localStorage.clear();
    });
    it("return empty array if localStorage is empty", () => {
        const result = loadHistory();
        expect(result).toEqual([]);
    });

    it("return array from localStorage", () => {
        const data = [
            {
                recipe: {
                    id: "1",
                    title: "Test 1",
                    image: "123456789.jpg",
                    url: 'test'
                },
                feedback: "like",
                inputs: {
                    area: "British",
                    ingredient: "Beef",
                },
                timestamp: 1767972203367,
            },
            {
                recipe: {
                    id: "2",
                    title: "Test 2",
                    image: "123456789.jpg",
                    url: 'test'
                },
                feedback: "like",
                inputs: {
                    area: "British",
                    ingredient: "Beef",
                },
                timestamp: 1767972203368,
            },
        ];
        localStorage.setItem("recipe-app-history", JSON.stringify(data));

        const result = loadHistory();
        expect(result).toEqual(data);
    });

    it("return empty array if localStorage is invalid", () => {
        localStorage.setItem("recipe-app-history", "{invalid}");

        const result = loadHistory();

        expect(result).toEqual([]);
    });
});
