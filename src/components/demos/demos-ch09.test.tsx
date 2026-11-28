import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import BackpropDemo from "./backprop-demo";
import NnPlaygroundDemo from "./nn-playground-demo";
import PerceptronDemo from "./perceptron-demo";

const statValue = (label: string) => screen.getByText(label, { selector: "p" }).nextSibling!.textContent!;

describe("chapter 9 demos (smoke)", () => {
  afterEach(() => vi.useRealTimers());

  it("perceptron converges on separable data and gets stuck on XOR", () => {
    render(<PerceptronDemo />);
    const epochBtn = screen.getByRole("button", { name: /Bir dövr/ });
    for (let i = 0; i < 25 && statValue("Vəziyyət") === "Davam edir"; i++) fireEvent.click(epochBtn);
    expect(statValue("Vəziyyət")).toBe("Yığıldı");
    expect(statValue("Səhv təsnif")).toMatch(/^0 \//);

    fireEvent.click(screen.getByRole("radio", { name: "XOR" }));
    for (let i = 0; i < 30; i++) if (!(screen.getByRole("button", { name: /Bir dövr/ }) as HTMLButtonElement).disabled) fireEvent.click(screen.getByRole("button", { name: /Bir dövr/ }));
    expect(statValue("Vəziyyət")).toBe("Yığılmır");
  }, 20000);

  it("backprop: gradient steps reduce the loss", () => {
    render(<BackpropDemo />);
    const before = Number(statValue("İtki (çarpaz entropiya)"));
    for (let i = 0; i < 5; i++) fireEvent.click(screen.getByRole("button", { name: /Qradiyent addımı/ }));
    expect(Number(statValue("İtki (çarpaz entropiya)"))).toBeLessThan(before);
    fireEvent.click(screen.getByRole("radio", { name: "Geriyə keçid" }));
    expect(screen.getAllByText(/^δ=/).length).toBeGreaterThan(0);
  });

  it("nn playground: training on moons reaches high test accuracy", () => {
    render(<NnPlaygroundDemo />);
    expect(statValue("Parametr")).toBe("17"); // 2-4-1
    for (let i = 0; i < 6; i++) fireEvent.click(screen.getByRole("button", { name: /10 dövr/ }));
    expect(statValue("Dövr")).toBe("60");
    expect(parseFloat(statValue("Test dəqiqliyi"))).toBeGreaterThan(90);
  }, 30000);

  it("nn playground: play/pause trains via the timer", () => {
    vi.useFakeTimers();
    render(<NnPlaygroundDemo />);
    fireEvent.click(screen.getByRole("button", { name: /Təlimə başla/ }));
    act(() => vi.advanceTimersByTime(65));
    act(() => vi.advanceTimersByTime(65));
    fireEvent.click(screen.getByRole("button", { name: /Dayandır/ }));
    expect(Number(statValue("Dövr"))).toBeGreaterThanOrEqual(2);
  }, 30000);
});
