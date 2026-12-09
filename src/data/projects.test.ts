import { describe, expect, it } from "vitest";
import { projectsData, proxyMedicine, targett } from "./projects";
import { lockNotices } from "@/components/os/lock-notices";

describe("owner-confirmed product metrics", () => {
  it("shows 2,060+ ProxyMedicine patients and retires the older counts", () => {
    const text = JSON.stringify([proxyMedicine, lockNotices]);
    expect(proxyMedicine.outcome).toContain("2,060+ patients");
    expect(text).not.toMatch(/1,400|1,770|1,832|35% increase/);
  });

  it("states paid conversion as 3.6% to 11.2% of visitors on the lock screen", () => {
    const notice = lockNotices.find((item) => item.title === "ProxyMedicine");
    expect(notice?.body).toContain("2,060+ patients");
    expect(notice?.body).toContain("3.6% to 11.2% of visitors");
  });

  it("links Targett to its working dashboard", () => {
    expect(targett.link).toBe("https://targett-ai.lovable.app/dashboard");
    expect(JSON.stringify(projectsData)).not.toContain("targett.app");
  });

  it("uses the current mykopa.app counts", () => {
    const mykopa = projectsData.find((project) => project.link === "https://mykopa.app");
    expect(mykopa?.outcome).toEqual(expect.arrayContaining(["7,400+ registered corps members", "90,600+ check-ins", "98 events"]));
  });
});
