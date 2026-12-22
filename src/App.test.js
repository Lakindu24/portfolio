import "@testing-library/jest-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

jest.mock("react-tilt", () => ({
  Tilt: ({ children }) => children,
}));

beforeEach(() => {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });

  HTMLCanvasElement.prototype.getContext = () => ({
    clearRect: () => {},
    beginPath: () => {},
    arc: () => {},
    fill: () => {},
    setTransform: () => {},
  });

  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };

  Element.prototype.scrollIntoView = () => {};
});

test("renders main portfolio sections and interactive features", () => {
  render(<App />);

  expect(
    screen.getByRole("navigation", { name: /primary navigation/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /lakindu kaluarachchi/i })
  ).toBeInTheDocument();
  expect(screen.getByText("Skills", { selector: "div" })).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /projects made to/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /education/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /let's build something useful/i })
  ).toBeInTheDocument();

  // Theme toggle
  const toggleButtons = screen.getAllByRole("button", {
    name: /switch to light mode/i,
  });
  fireEvent.click(toggleButtons[0]);
  expect(
    screen.getAllByRole("button", { name: /switch to dark mode/i }).length
  ).toBeGreaterThan(0);

  // Command palette
  fireEvent.click(screen.getByRole("button", { name: /open quick search \(ctrl\+k\)/i }));
  expect(
    screen.getByRole("dialog", { name: /quick command palette/i })
  ).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: /close search/i }));

  // Skill spotlight
  fireEvent.click(screen.getByRole("button", { name: "React Js" }));
  expect(screen.getByRole("button", { name: /view in projects/i })).toBeInTheDocument();

  // Quick note composer in Contact
  fireEvent.click(screen.getByRole("button", { name: /draft quick note/i }));
  expect(screen.getByLabelText(/quick message/i)).toBeInTheDocument();
});
