// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Button } from "./Button.jsx";
import { SectionHeading } from "./SectionHeading.jsx";

afterEach(cleanup);

describe("shared UI semantics", () => {
  it("uses a non-submitting native button by default", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Example action</Button>);

    const button = screen.getByRole("button", { name: "Example action" });
    expect(button.getAttribute("type")).toBe("button");
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("keeps disabled buttons inert", () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Unavailable
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Unavailable" });
    expect(button.disabled).toBe(true);
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("uses the requested semantic heading level", () => {
    render(<SectionHeading level={3} title="Example section" />);
    expect(screen.getByRole("heading", { level: 3 }).textContent).toBe(
      "Example section",
    );
  });
});
