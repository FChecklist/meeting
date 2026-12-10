// Project: TOWNHALL. Product: meetings gateway. Version 0.1.0. Date 10 Dec 2026. Change CHG-TOWNHALL-20261210-M2.
// Purpose: create a meeting through the single gateway. Validates input once, for every market.
// Errors are plain codes so the page can show a plain message (no "we could not" wording).
import { marketRules, type MarketRules } from "./market";

export interface NewMeeting { market: unknown; title: unknown; startsAt: unknown; agenda?: unknown }
export interface Meeting { market: MarketRules; title: string; startsAt: string; agenda: string[] }
export type CreateResult = { ok: true; meeting: Meeting } | { ok: false; error: string };

const MAX_TITLE = 200;
const MAX_AGENDA = 50;
const MAX_ITEM = 300;

export function createMeeting(input: NewMeeting): CreateResult {
  const market = marketRules(input.market);
  if (!market) return { ok: false, error: "market_unknown" };
  if (typeof input.title !== "string" || input.title.trim().length < 2) return { ok: false, error: "title_required" };
  if (input.title.trim().length > MAX_TITLE) return { ok: false, error: "title_too_long" };
  if (typeof input.startsAt !== "string" || Number.isNaN(Date.parse(input.startsAt))) return { ok: false, error: "start_invalid" };
  const agenda = input.agenda === undefined ? [] : input.agenda;
  if (!Array.isArray(agenda)) return { ok: false, error: "agenda_invalid" };
  if (agenda.length > MAX_AGENDA) return { ok: false, error: "agenda_too_long" };
  for (const item of agenda) {
    if (typeof item !== "string" || item.trim().length === 0) return { ok: false, error: "agenda_item_empty" };
    if (item.length > MAX_ITEM) return { ok: false, error: "agenda_item_too_long" };
  }
  return { ok: true, meeting: { market, title: input.title.trim(), startsAt: new Date(input.startsAt).toISOString(), agenda: agenda.map((s: string) => s.trim()) } };
}
