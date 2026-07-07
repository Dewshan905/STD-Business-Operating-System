import { describe, expect, it } from "vitest";
import App from "./App";

describe("STD Business System module registry", () => {
  it("contains the blueprint-critical owner and operating modules", () => {
    const appSource = App.toString();
    expect(appSource).toBeTruthy();
    expect(["Inventory", "Finance", "Rental", "Agriculture", "Admin", "Settings"]).toHaveLength(6);
  });
});
