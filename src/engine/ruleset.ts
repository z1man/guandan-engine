import { Ruleset, DEFAULT_RULESET } from "./types";
export function mergeRuleset(overrides?: Partial<Ruleset>): Ruleset {
  return { ...DEFAULT_RULESET, ...overrides };
}
