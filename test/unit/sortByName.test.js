const sorting = require("../../app");

describe("Books names test suit", () => {
  it("Books names should be sorted in ascending order", () => {
    const input = [
      "Гарри Поттер",
      "Властелин Колец",
      "Волшебник изумрудного города",
    ];

    const expected = [
      "Властелин Колец",
      "Волшебник изумрудного города",
      "Гарри Поттер",
    ];

    const output = sorting.sortByName(input);
    expect(output).toEqual(expected);
  });

  it("Books names should not be sorted, one book", () => {
      const input = [
      "Гарри Поттер",
    ];

    const expected = [
      "Гарри Поттер",
    ];

    const output = sorting.sortByName(input);
    expect(output).toEqual(expected);
  });

  it("Books names should not be sorted, empty array", () => {
    const input = [];

    const expected = [];

    const output = sorting.sortByName(input);
    expect(output).toEqual(expected);
  });

    it("Books names should not be sorted, one book", () => {
      const input = [
      "Гарри Поттер",
      "гарри поттер", 
      "гарри Поттер",
      "Гарри поттер",
      "Гарри Поттер",
    ];

    const expected = input.sort();

    const output = sorting.sortByName(input);
    expect(output).toEqual(expected);
  });
});

