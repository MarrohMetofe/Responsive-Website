const { greet, getGreetingMessage, logGreeting } = require("../script");

describe("greet", () => {
  it("returns 'hello world' when called without arguments", () => {
    expect(greet()).toBe("hello world");
  });

  it("returns 'hello world' when called with an empty string", () => {
    expect(greet("")).toBe("hello world");
  });

  it("returns 'hello world' when called with a non-string argument", () => {
    expect(greet(123)).toBe("hello world");
    expect(greet(null)).toBe("hello world");
    expect(greet(undefined)).toBe("hello world");
    expect(greet({})).toBe("hello world");
  });

  it("returns a personalised greeting when given a name", () => {
    expect(greet("Alice")).toBe("hello Alice");
    expect(greet("Bob")).toBe("hello Bob");
  });
});

describe("getGreetingMessage", () => {
  it("returns the default greeting message", () => {
    expect(getGreetingMessage()).toBe("hello world");
  });
});

describe("logGreeting", () => {
  it("logs the greeting message to the console", () => {
    const spy = jest.spyOn(console, "log").mockImplementation();
    logGreeting();
    expect(spy).toHaveBeenCalledWith("hello world");
    spy.mockRestore();
  });
});
