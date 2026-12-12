// @ts-expect-error React runtime and types are provided by the project runtime dependencies.
import * as React from "react";
// @ts-expect-error Use the act implementation exported by React in supported runtimes.
import { act } from "react";
// @ts-expect-error React DOM client types are provided by the project runtime dependencies.
import { createRoot, type Root } from "react-dom/client";
declare const afterEach: (callback: () => unknown | Promise<unknown>) => void;
declare const describe: (name: string, callback: () => void) => void;
declare const it: (name: string, callback: () => unknown | Promise<unknown>) => void;
declare const expect: (actual: unknown) => any;
import { ProductProvider } from "../context/ProductContext";
import ProductsPage from "../pages/ProductsPage";

let root: Root | undefined;
let container: HTMLDivElement | undefined;

afterEach(async () => {
  if (root) {
    await act(async () => root?.unmount());
  }
  container?.remove();
  root = undefined;
  container = undefined;
});

async function renderPage() {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);

  await act(async () => {
    root?.render(
      React.createElement(ProductProvider, null, React.createElement(ProductsPage))
    );
  });

  return container;
}

function findText(text: string) {
  return Array.from(container?.querySelectorAll("*") ?? []).find(
    (element) => element.textContent?.trim() === text
  );
}

async function waitForText(text: string) {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const element = findText(text);
    if (element) return element;
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 25));
    });
  }
  throw new Error(`Could not find text: ${text}`);
}

async function changeSearch(value: string) {
  const search = container?.querySelector<HTMLInputElement>(
    'input[type="search"], input'
  );
  if (!search) throw new Error("Search input not found");

  await act(async () => {
    search.value = value;
    search.dispatchEvent(new Event("input", { bubbles: true }));
    search.dispatchEvent(new Event("change", { bubbles: true }));
  });
}

describe("ProductsPage", () => {
  it("loads the mock products", async () => {
    await renderPage();
    expect(await waitForText("Vanilla Bean")).toBeInTheDocument();
    expect(findText("House Blend")).toBeInTheDocument();
  });

  it("filters products by search text", async () => {
    await renderPage();
    await waitForText("Vanilla Bean");
    await changeSearch("Vietnam");

    expect(findText("House Blend")).toBeInTheDocument();
    expect(findText("Vanilla Bean")).not.toBeInTheDocument();
  });

  it("shows an empty state when there are no matches", async () => {
    await renderPage();
    await waitForText("Vanilla Bean");
    await changeSearch("not-a-coffee");

    expect(findText("No products found")).toBeInTheDocument();
  });
});
