import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import ValidatedForm from "./ValidatedForm";

describe("ValidatedForm", () => {
  it("shows validation error for empty submission", async () => {
    const user = userEvent.setup();

    render(<ValidatedForm onSubmit={vi.fn()} />);

    await user.click(screen.getByRole("button", { name: "Send" }));

    expect(
      screen.getByRole("alert", { name: "" })
    ).toHaveTextContent("Message is required");
  });

  it("submits a valid message", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(<ValidatedForm onSubmit={onSubmit} />);

    await user.type(screen.getByRole("textbox", { name: "Message" }), "Hello");

    await user.click(screen.getByRole("button", { name: "Send" }));

    expect(onSubmit).toHaveBeenCalledWith("Hello");
  });
});