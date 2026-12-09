import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import App from "./App.jsx";
import { siteConfig } from "./config/site.js";

describe("application shell", () => {
  it("renders the temporary brand and one main landmark with a page heading", () => {
    const html = renderToStaticMarkup(createElement(App));

    expect(html).toContain(
      `<a class="site-brand" href="#top">${siteConfig.brandName}</a>`,
    );
    expect(html.match(/<main\b/g)).toHaveLength(1);
    expect(html).toContain(
      '<h1 id="hero-title">Steine, die Räume gestalten.</h1>',
    );
    expect(html).toContain("</main>");
  });
});
