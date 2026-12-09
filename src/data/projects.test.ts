import { describe, expect, it } from "vitest";
import { projectsData, proxyMedicine, sally, targett } from "./projects";
import { lockNotices } from "@/components/os/lock-notices";

describe("owner-confirmed product metrics", () => {
  it.each([
    "June 11 to December 9, 2026: 54 members in about 6 months with no paid acquisition",
    "31 members (57%) used Sally chat, sending 478 messages",
    "23 members (43%) shared work stories, with 63 stories in total",
    "18 members (33%) connected LinkedIn or TikTok",
    "180 posts drafted and 121 published (67%)",
    "9 members published through Sally, averaging about 13 posts each",
    "2 paying accounts so far",
    "59% first-week activation and 6% 30-day retention",
  ])("preserves Sally's confirmed metric: %s", (metric) => {
    expect(sally.outcome).toContain(metric);
  });

  it("includes Monnify alongside Sally's existing billing tools", () => {
    expect(sally.stack?.split(", ")).toContain("Monnify");
    expect(sally.stack?.split(", ")).toContain("Paddle");
  });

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
    expect(targett.link).toBe("https://targett-ai.lovable.app");
    expect(JSON.stringify(projectsData)).not.toContain("targett.app");
  });

  it("uses the current mykopa.app counts", () => {
    const mykopa = projectsData.find((project) => project.link === "https://mykopa.app");
    expect(mykopa?.outcome).toEqual(expect.arrayContaining(["7,400+ registered corps members", "90,600+ check-ins", "98 events"]));
  });
});
