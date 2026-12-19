import { describe, expect, it } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import App, { filterBooks, type BookFiltersState } from "../App";
import { books } from "../data/books";

const defaultFilters: BookFiltersState = {
  searchTerm: "",
  selectedGenre: "all",
  readingStatus: "all"
};

describe("filterBooks", () => {
  it("matches title and author searches without depending on letter case", () => {
    const results = filterBooks(books, {
      ...defaultFilters,
      searchTerm: "hobbit"
    });

    expect(results.map((book) => book.title)).toEqual(["The Hobbit"]);
  });

  it("filters by genre and reading status together", () => {
    const results = filterBooks(books, {
      ...defaultFilters,
      selectedGenre: "Fantasy",
      readingStatus: "unread"
    });

    expect(results.map((book) => book.title)).toEqual(["The Night Circus"]);
  });

  it("uses nested heading levels for results, book titles, and the empty state", () => {
    render(<App />);

    expect(screen.getByRole("heading", { level: 1, name: "Book Collection" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 2, name: "12 books shown" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 3, name: "The Hobbit" })).toBeTruthy();

    fireEvent.change(screen.getByRole("searchbox", { name: "Search" }), {
      target: { value: "no matching book" }
    });

    expect(screen.getByRole("heading", { level: 2, name: "0 books shown" })).toBeTruthy();
    expect(screen.getByRole("heading", { level: 3, name: "No books found" })).toBeTruthy();
  });
});
