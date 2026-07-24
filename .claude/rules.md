# Code Style & Review Rules

Rules for writing and reviewing code in this project. Adapted for the actual stack:
**Vue 3 (`<script setup>`, Composition API) · Vue CLI · plain JavaScript · SCSS · GitHub Pages**.
There is no Nuxt, no TypeScript, no Pinia, and no design-system component library here.

The formatting rules below mirror the project's ESLint config (`.eslintrc.js`,
`@vue/airbnb` + `plugin:vue/recommended`). When in doubt, run `yarn run eslint`.

---

## General
- Code must be readable, predictable, and explicit.
- Prefer clarity over cleverness; avoid unnecessary abstractions.
- Follow existing project conventions before introducing new ones.
- Dead code, commented-out code, and unused imports/vars are not allowed
  (`no-unused-vars` is `warn`; prefix intentionally-unused with `_`).

## Vue 3 (Composition API)
- Use `<script setup>` syntax (the codebase is mid-migration to it — match it).
- Define props with the runtime object form and explicit types — `vue/require-prop-types` is on:
  ```js
  const props = defineProps({
    text: {
      type: String,
      required: true,
    },
    wider: Boolean, // boolean props may use the bare shorthand form
  });
  ```
- Declare events with `defineEmits(['select'])`.
- Keep components small and focused; one responsibility each.
- Use `computed` for derived state, not methods or inline template expressions.
- Use `ref`/`reactive` for state; avoid unnecessary reactivity and deep watchers.
- Watchers only when a `computed` can't express the need.

## Templates
- Component tags in templates use **PascalCase** (`vue/component-name-in-template-casing`):
  `<VersionSelector />`, not `<version-selector />`.
- **Boolean prop shorthand** — `vue/prefer-true-attribute-shorthand` is an error.
  Write `<Tag wider />`, never `<Tag :wider="true" />`.
- Don't put complex logic in templates — move it to a `computed`.
- Multi-line opening tags put the first attribute on the next line
  (`vue/first-attribute-linebreak`).
- Conditionally render only when content exists (`v-if="items.length"`), don't render empty nodes.

## JavaScript / Formatting (ESLint-enforced)
- **Single quotes** for strings (`quotes: single`). Use template literals only when interpolating.
- **Trailing commas** on multiline arrays/objects/imports/exports; never on function args
  (`comma-dangle`).
- **Operators at end of line** — `||`, `&&`, `??` go at the end, not the start of the next line
  (`operator-linebreak: after`):
  ```js
  const current = versions.find(v => v.id === id) ||
    versions[0];
  ```
- **Arrow parens as-needed** — `v => v.id` not `(v) => v.id` (`arrow-parens: as-needed`).
- **Multiline arrays** — arrays with 2+ elements (or multiline) put each element on its own line
  (`array-element-newline`, `array-bracket-newline`).
- **Multiline objects** — objects with 2+ properties put each property on its own line
  (`object-property-newline`, `object-curly-newline`).
- **Blank lines** — a blank line is required before `return`, `if`, `for`, `while`, `try`,
  `switch`, `throw`, `class`, `export`, and after a run of `const`/`let`/`var`
  (`padding-line-between-statements`).
- **Always use braces** for control statements (`curly: all`), 1tbs brace style.
- Max line length 120 (`vue/max-len`, warn).
- No multiple consecutive blank lines; none at start of file.

## Import Ordering (`import/order`, `newlines-between: always`)
- Groups in order: builtin/external → internal (`@/...`) → parent/sibling (`./`, `../`),
  with a **blank line between groups**.
- Within `<script setup>` the established pattern is: `vue` (and other packages) first,
  then local `../data/...` / `./Component` imports — see `src/components/Resume.vue`.
- `@` is the alias for the project root (`src` via Vue CLI). Use it for cross-folder imports.
- `.vue` and `.js` extensions are omitted in import paths (`import/extensions: never`).
- No duplicate imports (`no-duplicate-imports`).

## SCSS / Styling
- Scoped styles by default: `<style scoped lang="scss">`. Global/page-level styles
  (e.g. `.page`, `.container` in `Resume.vue`) may be unscoped — match the file's existing choice.
- **BEM-style naming**: block `version-btn`, modifier `version-btn--active`, nested with `&--active`.
  Element/modifier use the double-pattern already in the codebase.
- This project uses **plain hex colors** (e.g. `#2ecc71`, `#eeeeee`) — there is no design-system
  variable palette. If a value repeats across files, consider a shared SCSS variable in
  `src/style/style.scss`, but don't invent a design-system variable palette.
- This is a **print-oriented** CV (A4 / `210mm`). Respect `@media print` blocks and
  `page-break`/`print-color-adjust` rules — verify changes still print correctly.
- Remove empty or unused style blocks.

## Naming
- Clear, intention-revealing names. Booleans sound like booleans (`is`, `has`, `can`, `wider`).
- Functions are verbs, variables are nouns.
- Extract repeated string/number literals to named constants
  (e.g. `DEFAULT_VERSION_ID` in `src/data/versions/index.js`).

## Data Layer
- CV content lives in `src/data/` (one file per section) and `src/data/versions/`
  (one file per CV variant, aggregated in `versions/index.js`).
- Keep content in the data files — components render data, they don't hardcode copy.
- New CV versions: add the file under `src/data/versions/`, then register it in `index.js`'s
  `CV_VERSIONS` array with a unique `id`.

## Accessibility
- Use `<button type="button">` for actions/clicks, `<a>` for navigation — not `<div @click>`.
- Icon-only or text-less interactive elements need an accessible name (`aria-label` or
  visually-hidden text).
- Images need meaningful `alt`; use `alt=""` only for purely decorative images.

## Error Handling
- Handle errors explicitly; no silent failures.
- `await` or `return` promises — never leave them floating.

## Library Behavior — Verify, Don't Assume
- When making claims about how a library behaves (defaults, options, edge cases), verify against
  official docs via WebSearch/WebFetch rather than relying on memory.
</content>
</invoke>
