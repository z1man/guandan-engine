"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mergeRuleset = mergeRuleset;
const types_1 = require("./types");
function mergeRuleset(overrides) {
    return { ...types_1.DEFAULT_RULESET, ...overrides };
}
