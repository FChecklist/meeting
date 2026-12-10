// M2 tests (10 Dec 2026). One gateway for HOA (US) and RWA (IN). FALSIFIED BY: a market other than US/IN accepted; an
// empty title accepted; an agenda over 50 items accepted; a start time that is not a date.
import { describe, expect, test } from "bun:test";
import { createMeeting } from "../src/meetings";
import { marketRules } from "../src/market";

const base = { title: "Annual general meeting", startsAt: "2027-01-15T10:00:00Z" };

describe("markets", () => {
  test("US and IN rules exist and are the only ones", () => {
    expect(marketRules("US")?.currency).toBe("USD");
    expect(marketRules("IN")?.currency).toBe("INR");
    expect(marketRules("GB")).toBeNull();
    expect(marketRules("constructor")).toBeNull();
  });
});

describe("createMeeting", () => {
  test("US meeting (HOA) is created with USD rules", () => {
    const r = createMeeting({ ...base, market: "US" });
    expect(r.ok).toBe(true);
    if (r.ok) { expect(r.meeting.market.code).toBe("US"); expect(r.meeting.startsAt).toBe("2027-01-15T10:00:00.000Z"); }
  });
  test("India meeting (RWA) is created with INR rules", () => {
    const r = createMeeting({ ...base, market: "IN", agenda: [" Budget ", "Repairs"] });
    expect(r.ok).toBe(true);
    if (r.ok) { expect(r.meeting.market.currency).toBe("INR"); expect(r.meeting.agenda).toEqual(["Budget", "Repairs"]); }
  });
  test("unknown market is refused", () => expect(createMeeting({ ...base, market: "GB" })).toEqual({ ok: false, error: "market_unknown" }));
  test("empty or one-letter title is refused", () => {
    expect(createMeeting({ ...base, market: "US", title: " " })).toEqual({ ok: false, error: "title_required" });
    expect(createMeeting({ ...base, market: "US", title: "A" })).toEqual({ ok: false, error: "title_required" });
  });
  test("title over 200 characters is refused", () => expect(createMeeting({ ...base, market: "IN", title: "x".repeat(201) })).toEqual({ ok: false, error: "title_too_long" }));
  test("start that is not a date is refused", () => expect(createMeeting({ ...base, market: "US", startsAt: "soon" })).toEqual({ ok: false, error: "start_invalid" }));
  test("agenda over 50 items is refused", () => {
    const agenda = Array.from({ length: 51 }, (_, i) => `Item ${i}`);
    expect(createMeeting({ ...base, market: "US", agenda })).toEqual({ ok: false, error: "agenda_too_long" });
  });
  test("empty agenda item is refused", () => expect(createMeeting({ ...base, market: "US", agenda: ["  "] })).toEqual({ ok: false, error: "agenda_item_empty" }));
  test("agenda that is not a list is refused", () => expect(createMeeting({ ...base, market: "US", agenda: "budget" })).toEqual({ ok: false, error: "agenda_invalid" }));
});
