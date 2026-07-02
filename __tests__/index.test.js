/**
 * @jest-environment jsdom
 */

const fs = require("fs");
const path = require("path");

const html = fs.readFileSync(
  path.resolve(__dirname, "../index.html"),
  "utf-8",
);

describe("index.html DOM structure", () => {
  let document;

  beforeEach(() => {
    document = new DOMParser().parseFromString(html, "text/html");
  });

  it("has the correct page title", () => {
    const title = document.querySelector("title");
    expect(title).not.toBeNull();
    expect(title.textContent).toBe("Watersparles Technologies");
  });

  it("contains a main heading (h1)", () => {
    const h1 = document.querySelector("h1");
    expect(h1).not.toBeNull();
    expect(h1.textContent).toBe("Lorem ipsum dolor sit amet.");
  });

  it("contains a paragraph element", () => {
    const p = document.querySelector("p");
    expect(p).not.toBeNull();
    expect(p.textContent.length).toBeGreaterThan(0);
  });

  it("sets the charset to UTF-8", () => {
    const meta = document.querySelector('meta[charset="UTF-8"]');
    expect(meta).not.toBeNull();
  });

  it("includes the viewport meta tag for responsiveness", () => {
    const viewport = document.querySelector('meta[name="viewport"]');
    expect(viewport).not.toBeNull();
    expect(viewport.getAttribute("content")).toContain("width=device-width");
    expect(viewport.getAttribute("content")).toContain("initial-scale=1.0");
  });

  it("links to the stylesheet", () => {
    const link = document.querySelector('link[rel="stylesheet"]');
    expect(link).not.toBeNull();
    expect(link.getAttribute("href")).toBe("/style.css");
  });

  it("includes the script with defer attribute", () => {
    const script = document.querySelector('script[src="/script.js"]');
    expect(script).not.toBeNull();
    expect(script.hasAttribute("defer")).toBe(true);
  });

  it("has the lang attribute set to en on the html element", () => {
    const htmlEl = document.querySelector("html");
    expect(htmlEl).not.toBeNull();
    expect(htmlEl.getAttribute("lang")).toBe("en");
  });
});
