import { describe, it, expect } from "vitest";
import { createUser, createBook, calculateArea, getStatusColor, firstGlav, secondCut, getFirstElement, findById } from "./app.ts";

const user = createUser(1, "Max", "max@mail.com");

describe("createUser", () => {
    it("basick", () => {
        const user = createUser(1, "Max", "max@mail.com");

        expect(user).toEqual({
            id: 1,
            name: "Max",
            email: "max@mail.com",
            isActive: true
        });
    });
});
describe("createBook", () => {
    it("book", () => {
        const book = { title: "Test", author: "Author" };
        expect(createBook(book)).toEqual(book);
    });
});

describe("calculateArea", () => {
    it("circle area", () => {
        expect(calculateArea("circle", { radius: 2 })).toBeCloseTo(Math.PI * 4);
    });

    it("square area", () => {
        expect(calculateArea("square", { side: 3 })).toBe(9);
    });

    it("error", () => {
        expect(() => calculateArea("square", { radius: 10 } as any)).toThrow();
    });
});

describe("getStatusColor", () => {
    it("green", () => {
        expect(getStatusColor("active")).toBe("green");
    });
    it("red", () => {
        expect(getStatusColor("inactive")).toBe("red");
    });
    it("yellow", () => {
        expect(getStatusColor("new")).toBe("yellow");
    });
});

describe("formatters", () => {
    it("firstGlav", () => {
        expect(firstGlav("max")).toBe("Max");
    });

    it("secondCut", () => {
        expect(secondCut(" hello ", true)).toBe("HELLO");
    });
});

describe("getFirstElement", () => {
    it("first element", () => {
        expect(getFirstElement([1, 2, 3])).toBe(1);
    });

    it("undefined", () => {
        expect(getFirstElement([])).toBeUndefined();
    });
});

describe("findById", () => {
    it("find", () => {
        const arr = [{ id: 1 }, { id: 2 }];
        expect(findById(arr, 2)).toEqual({ id: 2 });
    });

    it("not found", () => {
        const arr = [{ id: 1 }];
        expect(findById(arr, 99)).toBeUndefined();
    });
});