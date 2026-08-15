import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ChatMessage from "./ChatMessage";

describe("ChatMessage", () => {
  it("renders a user message", () => {
    render(<ChatMessage type="user" content="Hello" />);

    expect(screen.getByRole("heading", { name: "User" })).toBeInTheDocument();
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });

  it("renders an assistant message", () => {
    render(<ChatMessage type="assistant" content="Hi there" />);

    expect(
      screen.getByRole("heading", { name: "Assistant" })
    ).toBeInTheDocument();

    expect(screen.getByText("Hi there")).toBeInTheDocument();
  });

  it("renders a tool result", () => {
    render(<ChatMessage type="tool" content="Weather: 28°C" />);

    expect(
      screen.getByRole("heading", { name: "Tool Result" })
    ).toBeInTheDocument();

    expect(screen.getByText("Weather: 28°C")).toBeInTheDocument();
  });

  it("renders pending state", () => {
    render(<ChatMessage type="pending" content="" />);

    expect(screen.getByText("Thinking...")).toBeInTheDocument();
  });

  it("renders streaming state", () => {
    render(<ChatMessage type="streaming" content="Generating..." />);

    expect(screen.getByText("Generating...")).toBeInTheDocument();
    expect(screen.getByLabelText("streaming")).toBeInTheDocument();
  });

  it("renders error state", () => {
    render(<ChatMessage type="error" content="Something went wrong" />);

    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText("Something went wrong")).toBeInTheDocument();
  });
});