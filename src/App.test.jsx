import React from "react";
import emailjs from "@emailjs/browser";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

vi.mock("@emailjs/browser", () => ({ default: { sendForm: vi.fn() } }));
beforeEach(() => vi.spyOn(console, "error").mockImplementation(() => {}));
afterEach(cleanup);

const send = () => {
  render(<App />);
  fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hello" } });
  fireEvent.submit(screen.getByLabelText("Message").form);
};

test("a sent message is confirmed and the form is cleared", async () => {
  emailjs.sendForm.mockResolvedValueOnce({ status: 200 });
  send();
  await screen.findByText(/was sent/);
  expect(screen.getByLabelText("Message").value).toBe("");
});

test("a failed message says so and keeps the text", async () => {
  emailjs.sendForm.mockRejectedValueOnce(new Error("down"));
  send();
  await screen.findByText(/wasn't sent/);
  expect(screen.getByLabelText("Message").value).toBe("Hello");
});

test("the game opens on the page and closes again", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Play Stern To" }));
  expect(screen.getByTitle("Stern To").getAttribute("src")).toContain("/stern-to/");
  fireEvent.keyDown(window, { key: "Escape" });
  expect(screen.queryByTitle("Stern To")).toBeNull();
});
