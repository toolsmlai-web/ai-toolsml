# Web Accessibility Audit

An audit of web content, run on 2026-11-28. Read the executive summary for the verdict, the priorities section for what to do first, and the findings tables for detail.

## Metadata

What was audited, with what, and under which settings.

| Field | Value |
|---|---|
| Date | 2026-11-28 |
| Scope | 5 items |
| Skills run | axe-core, web-accessibility-wizard |
| Tooling | node v24.19.0, a11y-mcp-server 7.1.0 |
| Scan configuration | defaults, no config file found |
| Checks counted | 16 |

Audited:

- `React/Vite shared components and public page templates`
- `Selected production keyboard, dialog, responsive, search, and favorites interactions`
- `axe-core 4.14.1; tags wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa`
- `https://toolsml.com/ - 161 normalized public routes`
- `https://toolsml.com/ - 161 public routes`

## Executive summary

Fail. Critical or serious findings must be fixed before this ships.

The headline numbers for this run.

| Measure | Value |
|---|---|
| Score | 13 out of 100 |
| Grade | F |
| Findings | 16 |
| Blocking (critical plus serious) | 13 |
| Verdict | Fail |

## Severity breakdown

Counts by severity, highest impact first.

| Severity | Count | What it means |
|---|---:|---|
| critical | 1 | Blocks a person from completing the task |
| serious | 12 | Major barrier with a difficult workaround |
| moderate | 3 | Real friction, workaround exists |
| minor | 0 | Noticeable but rarely blocking |

## Findings

16 findings, ordered by severity then by rule.

### Critical (1)

Each row names the rule, the criterion it fails, where it is, and what to change.

| Rule | WCAG | Location | Problem | Fix |
|---|---|---|---|---|
| `button-name` | 4.1.2 A | https://toolsml.com/ (buttons on 3 routes) | Axe found 6 buttons without accessible names on 3 routes. | Add visible button text or a concise accessible name describing the action; verify the name in the accessibility tree. |

### Serious (12)

Each row names the rule, the criterion it fails, where it is, and what to change.

| Rule | WCAG | Location | Problem | Fix |
|---|---|---|---|---|
| `color-contrast` | 1.4.3 AA | https://toolsml.com/ (shared UI; 159 affected routes) | Axe found 1,468 text contrast failures across 159 routes. | Adjust shared foreground/background tokens so normal text reaches 4.5:1 and large text reaches 3:1; verify every affected theme and state. |
| `form-error-association` | 3.3.1 A; 3.3.2 A | src/pages/ | Some form labels and validation errors are not programmatically associated with their inputs. | Give every input a persistent label; connect help and error text with aria-describedby, set invalid state when appropriate, and focus or announce submission errors. |
| `keyboard-filter-controls` | 2.1.1 A | src/components/ToolCard.tsx | Some clickable tool tags and filters use non-interactive elements and cannot be operated reliably with a keyboard. | Use links for navigation and buttons for in-place filters; preserve visible focus, native activation keys, and selected-state semantics. |
| `label-content-name-mismatch` | 2.5.3 A | https://toolsml.com/ (shared tool controls; 101 affected routes) | Axe found 181 controls whose accessible name does not include their visible label. | Make each accessible name contain the visible text verbatim, then add any needed context after that text. |
| `link-in-text-block` | 1.4.1 A | https://toolsml.com/ (3 affected routes) | Axe found 3 inline links that are distinguished from surrounding text by color alone. | Add a persistent non-color cue such as an underline, and keep the link text contrast sufficient in every state. |
| `link-name` | 2.4.4 A; 4.1.2 A | https://toolsml.com/ (shared navigation and page links) | Axe found 159 links with no accessible name, one on each of 159 routes. | Give each functional link concise visible text or an accessible name; remove empty decorative links from the accessibility tree. |
| `nested-interactive` | 4.1.2 A | https://toolsml.com/ (one affected route) | Axe found 13 interactive controls nested inside other interactive controls. | Restructure the markup so interactive elements are siblings; use one action per control and preserve the intended card navigation. |
| `page-title` | 2.4.2 A | https://toolsml.com/ (14 audited routes) | Fourteen audited routes were observed with the same generic document title. | Set a unique, descriptive document title for every route and update it after client-side navigation; verify the title on direct loads and refreshes. |
| `privacy-dialog-focus` | 2.4.3 A | src/components/PrivacyConsentBanner.tsx | The privacy preferences overlay does not reliably manage dialog focus for keyboard and assistive-technology users. | Use a correctly named dialog, move focus into it on open, keep focus inside while modal, support Escape where appropriate, and restore focus on close. |
| `responsive-reflow` | 1.4.10 AA | https://toolsml.com/ (320 CSS-pixel viewport) | Some page layouts overflow horizontally at narrow viewport widths. | Remove fixed-width constraints or allow content to wrap/stack; verify all public templates at 320 CSS pixels without two-dimensional scrolling. |
| `skip-navigation` | 2.4.1 A | src/App.tsx | The shared application shell has no skip link, forcing keyboard users through repeated navigation before reaching page content. | Add a first-focusable skip link targeting the primary main landmark, and ensure the target receives focus when activated. |
| `target-size` | 2.5.8 AA | https://toolsml.com/ (one affected route) | Axe found 13 interactive targets that do not meet the minimum target-size or spacing requirement. | Make targets at least 24 by 24 CSS pixels or provide sufficient spacing; prefer 44 by 44 pixels for comfortable touch use. |

### Moderate (3)

Each row names the rule, the criterion it fails, where it is, and what to change.

| Rule | WCAG | Location | Problem | Fix |
|---|---|---|---|---|
| `comparison-and-pagination-semantics` | 1.3.1 A | src/pages/Compare.tsx | Comparison and pagination content does not consistently expose relationships and current-page state to assistive technology. | Use semantic table headers for tabular comparisons, and expose pagination as navigation with descriptive links and an aria-current page indicator. |
| `landmark-and-heading-structure` | 1.3.1 A | src/pages/ | Some page templates have inconsistent main landmarks or heading hierarchy, making page structure harder to navigate. | Provide one main landmark per page and a logical heading outline with no skipped levels; retain headings as semantic headings rather than styled generic elements. |
| `status-message-announcement` | 4.1.3 AA | src/pages/Favorites.tsx | Dynamic search and favorite-list updates are not consistently announced to screen-reader users. | Expose result counts, save/removal confirmations, and empty-state changes through a concise polite status region without moving focus unnecessarily. |

## Remediation priorities

Then the 13 remaining blocking findings, in this order:

1. `button-name` at https://toolsml.com/ (buttons on 3 routes). Add visible button text or a concise accessible name describing the action; verify the name in the accessibility tree.
2. `color-contrast` at https://toolsml.com/ (shared UI; 159 affected routes). Adjust shared foreground/background tokens so normal text reaches 4.5:1 and large text reaches 3:1; verify every affected theme and state.
3. `form-error-association` at src/pages/. Give every input a persistent label; connect help and error text with aria-describedby, set invalid state when appropriate, and focus or announce submission errors.
4. `keyboard-filter-controls` at src/components/ToolCard.tsx. Use links for navigation and buttons for in-place filters; preserve visible focus, native activation keys, and selected-state semantics.
5. `label-content-name-mismatch` at https://toolsml.com/ (shared tool controls; 101 affected routes). Make each accessible name contain the visible text verbatim, then add any needed context after that text.
6. `link-in-text-block` at https://toolsml.com/ (3 affected routes). Add a persistent non-color cue such as an underline, and keep the link text contrast sufficient in every state.
7. `link-name` at https://toolsml.com/ (shared navigation and page links). Give each functional link concise visible text or an accessible name; remove empty decorative links from the accessibility tree.
8. `nested-interactive` at https://toolsml.com/ (one affected route). Restructure the markup so interactive elements are siblings; use one action per control and preserve the intended card navigation.
9. `page-title` at https://toolsml.com/ (14 audited routes). Set a unique, descriptive document title for every route and update it after client-side navigation; verify the title on direct loads and refreshes.
10. `privacy-dialog-focus` at src/components/PrivacyConsentBanner.tsx. Use a correctly named dialog, move focus into it on open, keep focus inside while modal, support Escape where appropriate, and restore focus on close.
11. `responsive-reflow` at https://toolsml.com/ (320 CSS-pixel viewport). Remove fixed-width constraints or allow content to wrap/stack; verify all public templates at 320 CSS pixels without two-dimensional scrolling.
12. `skip-navigation` at src/App.tsx. Add a first-focusable skip link targeting the primary main landmark, and ensure the target receives focus when activated.
13. `target-size` at https://toolsml.com/ (one affected route). Make targets at least 24 by 24 CSS pixels or provide sufficient spacing; prefer 44 by 44 pixels for comfortable touch use.

The remaining 3 moderate and minor findings can follow in normal work.

## Needs a human

Items a skill could not decide, or could not check automatically.

- **axe-core**: Audit date: 2026-11-28. The scan visited all 161 normalized public routes; 159 had one or more axe violations.
- **axe-core**: Aggregate scan results contained 1,843 rule-node instances: 6 critical and 1,837 serious. Node counts are not counts of unique defects or users.
- **axe-core**: Axe pass totals and per-node details were not preserved in the compact evidence. Do not interpret the generated score as a WCAG conformance claim.
- **axe-core**: The 132,720,764-byte raw scan was removed after the C: drive reached zero free bytes. ACCESSIBILITY-SCAN.md retains the captured aggregate counts.
- **axe-core**: Axe checks only automated rules and cannot establish WCAG conformance; see the report for the manual review scope and remaining test gaps.
- **web-accessibility-wizard**: Static source review and selected browser interactions were performed; manual interaction checks did not cover every route or every assistive-technology/browser combination.
- **web-accessibility-wizard**: No application fixes were applied during this audit. Findings with medium confidence need verification while implementing the corresponding template fixes.

## Next steps

1. Fix the 13 blocking findings above, starting with any repeated component.
2. Re-run this audit and check the delta section for regressions.
3. Wire the scan into continuous integration so the next regression is caught before review.

Automated checks find a minority of accessibility barriers. A passing score is a floor, not a guarantee.

## Findings data

The merged findings, embedded so the next run can compute a delta without parsing this document.

```json a11y-findings
{
  "skills": [
    "axe-core",
    "web-accessibility-wizard"
  ],
  "scope": [
    "React/Vite shared components and public page templates",
    "Selected production keyboard, dialog, responsive, search, and favorites interactions",
    "axe-core 4.14.1; tags wcag2a, wcag2aa, wcag21a, wcag21aa, wcag22aa",
    "https://toolsml.com/ - 161 normalized public routes",
    "https://toolsml.com/ - 161 public routes"
  ],
  "findings": [
    {
      "rule": "button-name",
      "wcag": "4.1.2 A",
      "severity": "critical",
      "confidence": "high",
      "location": "https://toolsml.com/ (buttons on 3 routes)",
      "summary": "Axe found 6 buttons without accessible names on 3 routes.",
      "fix": "Add visible button text or a concise accessible name describing the action; verify the name in the accessibility tree.",
      "evidence": "6 nodes; 3 pages affected.",
      "component": "Page action buttons",
      "foundBy": [
        "axe-core"
      ]
    },
    {
      "rule": "color-contrast",
      "wcag": "1.4.3 AA",
      "severity": "serious",
      "confidence": "high",
      "location": "https://toolsml.com/ (shared UI; 159 affected routes)",
      "summary": "Axe found 1,468 text contrast failures across 159 routes.",
      "fix": "Adjust shared foreground/background tokens so normal text reaches 4.5:1 and large text reaches 3:1; verify every affected theme and state.",
      "evidence": "1,468 nodes; 159 pages affected.",
      "component": "Shared text and card styles",
      "foundBy": [
        "axe-core"
      ]
    },
    {
      "rule": "form-error-association",
      "wcag": "3.3.1 A; 3.3.2 A",
      "severity": "serious",
      "confidence": "medium",
      "location": "src/pages/",
      "summary": "Some form labels and validation errors are not programmatically associated with their inputs.",
      "fix": "Give every input a persistent label; connect help and error text with aria-describedby, set invalid state when appropriate, and focus or announce submission errors.",
      "component": "Public forms",
      "foundBy": [
        "web-accessibility-wizard"
      ]
    },
    {
      "rule": "keyboard-filter-controls",
      "wcag": "2.1.1 A",
      "severity": "serious",
      "confidence": "high",
      "location": "src/components/ToolCard.tsx",
      "summary": "Some clickable tool tags and filters use non-interactive elements and cannot be operated reliably with a keyboard.",
      "fix": "Use links for navigation and buttons for in-place filters; preserve visible focus, native activation keys, and selected-state semantics.",
      "component": "Tool tags and filters",
      "foundBy": [
        "web-accessibility-wizard"
      ]
    },
    {
      "rule": "label-content-name-mismatch",
      "wcag": "2.5.3 A",
      "severity": "serious",
      "confidence": "high",
      "location": "https://toolsml.com/ (shared tool controls; 101 affected routes)",
      "summary": "Axe found 181 controls whose accessible name does not include their visible label.",
      "fix": "Make each accessible name contain the visible text verbatim, then add any needed context after that text.",
      "evidence": "181 nodes; 101 pages affected.",
      "component": "Shared tool controls",
      "foundBy": [
        "axe-core"
      ]
    },
    {
      "rule": "link-in-text-block",
      "wcag": "1.4.1 A",
      "severity": "serious",
      "confidence": "high",
      "location": "https://toolsml.com/ (3 affected routes)",
      "summary": "Axe found 3 inline links that are distinguished from surrounding text by color alone.",
      "fix": "Add a persistent non-color cue such as an underline, and keep the link text contrast sufficient in every state.",
      "evidence": "3 nodes; 3 pages affected.",
      "foundBy": [
        "axe-core"
      ]
    },
    {
      "rule": "link-name",
      "wcag": "2.4.4 A; 4.1.2 A",
      "severity": "serious",
      "confidence": "high",
      "location": "https://toolsml.com/ (shared navigation and page links)",
      "summary": "Axe found 159 links with no accessible name, one on each of 159 routes.",
      "fix": "Give each functional link concise visible text or an accessible name; remove empty decorative links from the accessibility tree.",
      "evidence": "159 nodes; 159 pages affected.",
      "component": "Shared navigation and links",
      "foundBy": [
        "axe-core"
      ]
    },
    {
      "rule": "nested-interactive",
      "wcag": "4.1.2 A",
      "severity": "serious",
      "confidence": "high",
      "location": "https://toolsml.com/ (one affected route)",
      "summary": "Axe found 13 interactive controls nested inside other interactive controls.",
      "fix": "Restructure the markup so interactive elements are siblings; use one action per control and preserve the intended card navigation.",
      "evidence": "13 nodes on 1 page.",
      "component": "Interactive card controls",
      "foundBy": [
        "axe-core"
      ]
    },
    {
      "rule": "page-title",
      "wcag": "2.4.2 A",
      "severity": "serious",
      "confidence": "medium",
      "location": "https://toolsml.com/ (14 audited routes)",
      "summary": "Fourteen audited routes were observed with the same generic document title.",
      "fix": "Set a unique, descriptive document title for every route and update it after client-side navigation; verify the title on direct loads and refreshes.",
      "component": "Route metadata",
      "foundBy": [
        "web-accessibility-wizard"
      ]
    },
    {
      "rule": "privacy-dialog-focus",
      "wcag": "2.4.3 A",
      "severity": "serious",
      "confidence": "high",
      "location": "src/components/PrivacyConsentBanner.tsx",
      "summary": "The privacy preferences overlay does not reliably manage dialog focus for keyboard and assistive-technology users.",
      "fix": "Use a correctly named dialog, move focus into it on open, keep focus inside while modal, support Escape where appropriate, and restore focus on close.",
      "component": "Privacy preferences dialog",
      "foundBy": [
        "web-accessibility-wizard"
      ]
    },
    {
      "rule": "responsive-reflow",
      "wcag": "1.4.10 AA",
      "severity": "serious",
      "confidence": "medium",
      "location": "https://toolsml.com/ (320 CSS-pixel viewport)",
      "summary": "Some page layouts overflow horizontally at narrow viewport widths.",
      "fix": "Remove fixed-width constraints or allow content to wrap/stack; verify all public templates at 320 CSS pixels without two-dimensional scrolling.",
      "component": "Responsive page templates",
      "foundBy": [
        "web-accessibility-wizard"
      ]
    },
    {
      "rule": "skip-navigation",
      "wcag": "2.4.1 A",
      "severity": "serious",
      "confidence": "high",
      "location": "src/App.tsx",
      "summary": "The shared application shell has no skip link, forcing keyboard users through repeated navigation before reaching page content.",
      "fix": "Add a first-focusable skip link targeting the primary main landmark, and ensure the target receives focus when activated.",
      "component": "Application shell",
      "foundBy": [
        "web-accessibility-wizard"
      ]
    },
    {
      "rule": "target-size",
      "wcag": "2.5.8 AA",
      "severity": "serious",
      "confidence": "high",
      "location": "https://toolsml.com/ (one affected route)",
      "summary": "Axe found 13 interactive targets that do not meet the minimum target-size or spacing requirement.",
      "fix": "Make targets at least 24 by 24 CSS pixels or provide sufficient spacing; prefer 44 by 44 pixels for comfortable touch use.",
      "evidence": "13 nodes on 1 page.",
      "component": "Compact interactive controls",
      "foundBy": [
        "axe-core"
      ]
    },
    {
      "rule": "comparison-and-pagination-semantics",
      "wcag": "1.3.1 A",
      "severity": "moderate",
      "confidence": "medium",
      "location": "src/pages/Compare.tsx",
      "summary": "Comparison and pagination content does not consistently expose relationships and current-page state to assistive technology.",
      "fix": "Use semantic table headers for tabular comparisons, and expose pagination as navigation with descriptive links and an aria-current page indicator.",
      "component": "Comparison and pagination",
      "foundBy": [
        "web-accessibility-wizard"
      ]
    },
    {
      "rule": "landmark-and-heading-structure",
      "wcag": "1.3.1 A",
      "severity": "moderate",
      "confidence": "medium",
      "location": "src/pages/",
      "summary": "Some page templates have inconsistent main landmarks or heading hierarchy, making page structure harder to navigate.",
      "fix": "Provide one main landmark per page and a logical heading outline with no skipped levels; retain headings as semantic headings rather than styled generic elements.",
      "component": "Public page templates",
      "foundBy": [
        "web-accessibility-wizard"
      ]
    },
    {
      "rule": "status-message-announcement",
      "wcag": "4.1.3 AA",
      "severity": "moderate",
      "confidence": "medium",
      "location": "src/pages/Favorites.tsx",
      "summary": "Dynamic search and favorite-list updates are not consistently announced to screen-reader users.",
      "fix": "Expose result counts, save/removal confirmations, and empty-state changes through a concise polite status region without moving focus unnecessarily.",
      "component": "Search and favorites",
      "foundBy": [
        "web-accessibility-wizard"
      ]
    }
  ],
  "passed": [],
  "notes": [
    {
      "skill": "axe-core",
      "note": "Audit date: 2026-11-28. The scan visited all 161 normalized public routes; 159 had one or more axe violations."
    },
    {
      "skill": "axe-core",
      "note": "Aggregate scan results contained 1,843 rule-node instances: 6 critical and 1,837 serious. Node counts are not counts of unique defects or users."
    },
    {
      "skill": "axe-core",
      "note": "Axe pass totals and per-node details were not preserved in the compact evidence. Do not interpret the generated score as a WCAG conformance claim."
    },
    {
      "skill": "axe-core",
      "note": "The 132,720,764-byte raw scan was removed after the C: drive reached zero free bytes. ACCESSIBILITY-SCAN.md retains the captured aggregate counts."
    },
    {
      "skill": "axe-core",
      "note": "Axe checks only automated rules and cannot establish WCAG conformance; see the report for the manual review scope and remaining test gaps."
    },
    {
      "skill": "web-accessibility-wizard",
      "note": "Static source review and selected browser interactions were performed; manual interaction checks did not cover every route or every assistive-technology/browser combination."
    },
    {
      "skill": "web-accessibility-wizard",
      "note": "No application fixes were applied during this audit. Findings with medium confidence need verification while implementing the corresponding template fixes."
    }
  ],
  "counts": {
    "critical": 1,
    "serious": 12,
    "moderate": 3,
    "minor": 0
  },
  "components": [],
  "score": 13,
  "grade": "F",
  "penalty": 69.7,
  "checks": 16,
  "generated": "2026-11-28",
  "template": "web"
}
```
