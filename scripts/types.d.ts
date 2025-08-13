// Minimal Foundry v13 typings shims we use here to keep TypeScript happy without full @league-of-foundry-developers types.
// This is intentionally light to avoid coupling; Foundry provides globals at runtime.

declare const game: any;
declare const ui: any;
declare const Hooks: any;
declare const ChatMessage: any;
declare const Macro: any;
declare const foundry: any;
declare const CONFIG: any;
type JQuery = any;


