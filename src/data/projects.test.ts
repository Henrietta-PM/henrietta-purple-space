import { describe, expect, it } from "vitest";
import { getProjectSections, projectsData, proxyMedicine, sally, targett } from "./projects";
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
    expect(mykopa?.outcome).toEqual(expect.arrayContaining([
      "7,415 registered member accounts, with 7,458 member profiles managed across 5 CDS groups",
      "90,600+ check-ins",
      "98 events",
      "6,862 distinct members checked in, with 59,987 check-ins marked cleared",
      "503 member reports recorded",
    ]));
    const text = JSON.stringify(mykopa);
    expect(text).toContain("57 distinct members recorded as paid");
    expect(text).toContain("not in overall page speed");
    expect(text).not.toContain("72,644");
    expect(text).not.toContain("128,180");
    expect(text).not.toContain("3,200 daily active");
    expect(text).not.toContain("233 event-day");
  });

  it("keeps Targett's recorded totals separate from the reported 36% outcome", () => {
    const sections = getProjectSections(targett);
    const measured = sections.find((section) => section.title === "Measured results");
    const reported = sections.find((section) => section.title === "Reported discoverability outcome");
    expect(measured?.items).toEqual(expect.arrayContaining(["41 registered accounts", "123 completed website scans", "43 distinct domains successfully scanned", "1,004 recorded AI-provider checks"]));
    expect(JSON.stringify(measured)).not.toContain("36%");
    expect(reported?.paragraphs?.[0]).toBe("PR center tech reported a 36% increase in discoverability.");
  });

  it("makes no unconfirmed Targett claims", () => {
    expect(JSON.stringify(targett)).not.toMatch(/days to minutes|50\+ users|paying|percentage-point|faster|A\/B/i);
    expect(JSON.stringify(targett)).toContain("not a measured 97.5% improvement in loading speed");
  });

  it("still shows every standard section for other projects", () => {
    expect(getProjectSections(proxyMedicine).map((section) => section.title)).toEqual(["What it is", "The problem", "What I did", "The strategy", "Outcome", "Stack and tools"]);
  });
});
