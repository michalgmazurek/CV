# Code Review Command

Perform a code review. Arguments: **$ARGUMENTS**

This project is **Vue 3 (`<script setup>`) · Vue CLI · plain JavaScript · SCSS · GitHub Pages**.
There is no Nuxt, TypeScript, or Pinia. Review accordingly.

## Step 1 — Determine Scope

Parse `$ARGUMENTS`:
- Two branch names (`<source> <target>`) → diff between branches.
- One branch name → treat as source, ask for the target.
- `working` / no arguments → review the uncommitted working tree (`git diff` + `git diff --cached`).
  Since this is a solo project that often deploys straight from `master`, the working-tree review
  is the common case. If no arguments are given, ask: "Review the working tree, or compare two branches?"

Wait for the answer before proceeding when it's ambiguous.

## Step 2 — Get the Diff

- Branch comparison: `git diff <target>...<source>` (**THREE dots** — changes introduced in source
  since it diverged from target). Never use two dots. Fetch first if needed.
- Working tree: `git diff` (unstaged) and `git diff --cached` (staged); also note untracked files
  from `git status`.

## Step 3 — Deep Analysis (ALWAYS)

Be thorough — don't skim:

1. **Read full files, not just diffs.** For every changed file, read the whole file for context.
2. **Verify component APIs.** When a component is used, read its `defineProps`/`defineEmits` and
   confirm all required props are passed and event names match.
3. **Check cross-file consistency.** If a function/prop/data shape changes, grep all call sites and
   usages (including `src/data/**` and the `versions/index.js` registry) and confirm they're updated.
4. **Data ↔ template wiring.** Confirm component props line up with the shape of objects in
   `src/data/**`; a renamed data field silently breaks the template.
5. **Print correctness.** This is a printable A4 CV — check that style changes don't break
   `@media print`, page breaks, or `print-color-adjust`.
6. **Spot duplication.** Flag logic/markup that duplicates an existing component or util, with the
   source location and a suggestion to share it.

Apply ALL rules in `.claude/rules.md` to the **changed code only**. Do NOT comment on unchanged code,
even if it has issues.

## Step 4 — Output Review

Output review comments directly as text in the conversation (do NOT use Bash/printf to render them).

- Do NOT include summaries or conclusions outside the defined format (except the Quality Summary below).
- Do NOT ask additional questions.
- Do NOT comment on code that was not changed.

---

# What to Check (summary — full rules in `.claude/rules.md`)

- **Boolean prop shorthand**: `<Tag wider />` not `<Tag :wider="true" />` (`vue/prefer-true-attribute-shorthand`).
- **PascalCase component tags** in templates.
- **`<script setup>`**, `computed` over inline template logic, props typed via `defineProps`.
- **Single quotes**, trailing commas on multiline literals, operators at line end, arrow parens
  as-needed, multiline arrays/objects one-per-line, required blank lines before `return`/`if`/etc.
- **Import order**: external → `@/...` internal → parent/sibling, blank line between groups; no
  `.vue`/`.js` extensions; no duplicate imports.
- **SCSS**: scoped where the file is scoped, BEM-style naming, plain hex colors (no invented palette),
  no empty style blocks.
- **Data layer**: content stays in `src/data/**`; new versions registered in `versions/index.js`.
- **Accessibility**: `<button>`/`<a>` over `<div @click>`, accessible names for icon-only controls,
  meaningful `alt`.
- **General**: no dead/commented-out code, no unused imports, intention-revealing names, no magic
  literals, explicit error handling.

---

# Output Format (STRICT)

Each comment is a separate block with a colored separator. Each block contains:
- **FILE**: file path (cyan)
- **LINES**: exact line range (yellow)
- **SEVERITY**: Critical (red) | Warning (yellow) | Nit (blue)
- **CODE**: ONLY the problematic lines, with line numbers
- **COMMENT**: clear, professional English

Do NOT add text outside comment blocks. Do NOT merge multiple issues into one block. Do NOT include
unchanged lines in CODE.

### Color Codes
- Red: \033[31m (Critical) · Yellow: \033[33m (Warning, line numbers) · Blue: \033[34m (Nit)
- Cyan: \033[36m (file paths) · Green: \033[32m (separator) · Reset: \033[0m

### Example

\033[32m════════════════════════════════════════\033[0m
\033[36mFILE:\033[0m src/components/Tag.vue
\033[33mLINES:\033[0m 2
\033[31mSEVERITY: Critical\033[0m
\033[90mCODE:\033[0m
   2 |   <Component :wider="true" />
\033[0mCOMMENT:\033[0m
Use boolean prop shorthand — `<Component wider />`. Required by `vue/prefer-true-attribute-shorthand`.

---

# Implementation Quality Summary

After ALL line-by-line comments, add this section:

```
\033[35m════════════════════════════════════════\033[0m
\033[35mIMPLEMENTATION QUALITY SUMMARY\033[0m
\033[35m════════════════════════════════════════\033[0m

\033[33mVERDICT:\033[0m [Simple | Reasonable | Too Complex]
[2-4 sentence explanation]

\033[33mCOGNITIVE LOAD:\033[0m
- [deep nesting, long functions, too many concepts, non-obvious control flow, hidden side effects]

\033[33mDECLARATIVE vs IMPERATIVE:\033[0m
✓ Good: [declarative parts]
✗ Improve: [imperative parts that could be cleaner]

\033[33mTOP SIMPLIFICATIONS:\033[0m
1. [Highest impact change]
2. [Second]
3. [Third]

\033[33mREFACTORED SKETCH:\033[0m (optional)
[More declarative version of core logic; preserve behavior]

\033[33mRED FLAGS:\033[0m
- [magic numbers/strings, inconsistent abstraction, tight coupling, clever tricks that obscure intent]
```
</content>
