# Web Accessibility Audit

An audit of web content, run on 2026-11-28. Read the executive summary for the verdict, the priorities section for what to do first, and the findings tables for detail.

## Metadata

What was audited, with what, and under which settings.

| Field | Value |
|---|---|
| Date | 2026-11-28 |
| Scope | 21 items |
| Skills run | keyboard-navigator |
| Tooling | node v24.19.0, a11y-mcp-server 7.1.0 |
| Scan configuration | defaults, no config file found |
| Checks counted | 10 |

Audited:

- `src/App.tsx`
- `src/components/CompareBar.tsx`
- `src/components/EnhancedInternalLinks.tsx`
- `src/components/FeaturedTools.tsx`
- `src/components/Footer.tsx`
- `src/components/InternalLinks.tsx`
- `src/components/PopularTools.tsx`
- `src/components/PrivacyConsentBanner.tsx`
- `src/components/ToolFilters.tsx`
- `src/components/ToolPricing.tsx`
- `src/components/ToolRecommendations.tsx`
- `src/components/ToolsGrid.tsx`
- `src/components/UserReviews.tsx`
- `src/index.css`
- `src/pages/About.tsx`
- `src/pages/Blog.tsx`
- `src/pages/BrowseTools.tsx`
- `src/pages/Index.tsx`
- `src/pages/SiteMap.tsx`
- `src/pages/ToolComparison.tsx`
- `src/pages/Unsubscribe.tsx`

## Executive summary

Pass. No critical or serious findings.

The headline numbers for this run.

| Measure | Value |
|---|---|
| Score | 73 out of 100 |
| Grade | C |
| Findings | 7 |
| Blocking (critical plus serious) | 0 |
| Verdict | Pass |

## Severity breakdown

Counts by severity, highest impact first.

| Severity | Count | What it means |
|---|---:|---|
| critical | 0 | Blocks a person from completing the task |
| serious | 0 | Major barrier with a difficult workaround |
| moderate | 7 | Real friction, workaround exists |
| minor | 0 | Noticeable but rarely blocking |

## Findings

7 findings, ordered by severity then by rule.

### Moderate (7)

Each row names the rule, the criterion it fails, where it is, and what to change.

| Rule | WCAG | Location | Problem | Fix |
|---|---|---|---|---|
| `KEYBOARD-FOCUS-001` | 2.4.3 A | src/App.tsx:78-80 | The skip link follows the compare bar and consent banner, so first-time visitors may have to tab through their controls before reaching the page bypass link. | Render the skip link before CompareBar and PrivacyConsentBanner so it is the first focusable element in the page. |
| `KEYBOARD-FOCUS-002` | 2.4.3 A | src/App.tsx:82-143 | React Router changes routes without moving focus to the new page, so focus can remain on a removed link or fall back to the document body. | On location changes, focus the new route's main element or heading after it renders, while preserving intentional skip-link navigation. |
| `KEYBOARD-FOCUS-003` | 2.4.3 A | src/components/ToolsGrid.tsx:108-126 | Changing search, category, sort, or advanced filters replaces the whole grid, including the focused control, with a skeleton and does not restore focus. | Keep filter controls mounted while results load and mark the results region busy; if controls must be replaced, restore focus after rendering. |
| `KEYBOARD-FOCUS-004` | 2.4.3 A | src/pages/BrowseTools.tsx:263-291,328 | Removing a filter or clearing all removes the focused button without moving focus to a surviving control. | After chip removal, focus the corresponding persistent filter control; after clearing all, focus the search input or results heading. |
| `KEYBOARD-NAME-001` | 4.1.2 A | src/components/ToolFilters.tsx:75-80 | The category-filter removal button has only an X icon and no accessible name, leaving keyboard and screen-reader users unable to identify its action. | Add visible or screen-reader-only text such as “Remove category filter” and treat the X icon as decorative. |
| `KEYBOARD-NAME-002` | 4.1.2 A | src/components/UserReviews.tsx:186-195 | The five rating buttons expose neither their rating value nor selected state, so keyboard and screen-reader users encounter indistinguishable controls. | Use a fieldset with a legend and labeled native radio inputs for the five ratings, or provide each button a rating name and pressed state. |
| `KEYBOARD-SCROLL-001` | 2.1.1 A | src/components/ToolComparison.tsx:33; src/pages/ToolComparison.tsx:123 | The horizontally overflowing comparison regions are not focusable, preventing keyboard-only users from scrolling across comparison content. | Make each scroll container focusable with tabIndex={0} and give the significant comparison region a concise accessible name. |

## Remediation priorities

The remaining 7 moderate and minor findings can follow in normal work.

## What passed

2 checks ran and found nothing.

- BrowseTools search, filter, and view controls use native inputs, buttons, and selects; view toggles expose aria-pressed.
- The scoped pages provide a #main-content target on a main element with tabIndex={-1}; the skip link has a visible focus style.

## Needs a human

Items a skill could not decide, or could not check automatically.

- **keyboard-navigator**: Static source review only; no live-browser Tab/Shift+Tab sequence was run.
- **keyboard-navigator**: Findings were recorded before remediation in this session. Source changes now address them, but browser verification remains unavailable because project dependencies are not installed.

## Next steps

1. Keep the current checks in continuous integration so this does not regress.
2. Re-audit when the interface changes materially, or quarterly.
3. Confirm the automated result with a manual screen reader and keyboard pass.

Automated checks find a minority of accessibility barriers. A passing score is a floor, not a guarantee.

## Findings data

The merged findings, embedded so the next run can compute a delta without parsing this document.

```json a11y-findings
{
  "skills": [
    "keyboard-navigator"
  ],
  "scope": [
    "src/App.tsx",
    "src/components/CompareBar.tsx",
    "src/components/EnhancedInternalLinks.tsx",
    "src/components/FeaturedTools.tsx",
    "src/components/Footer.tsx",
    "src/components/InternalLinks.tsx",
    "src/components/PopularTools.tsx",
    "src/components/PrivacyConsentBanner.tsx",
    "src/components/ToolFilters.tsx",
    "src/components/ToolPricing.tsx",
    "src/components/ToolRecommendations.tsx",
    "src/components/ToolsGrid.tsx",
    "src/components/UserReviews.tsx",
    "src/index.css",
    "src/pages/About.tsx",
    "src/pages/Blog.tsx",
    "src/pages/BrowseTools.tsx",
    "src/pages/Index.tsx",
    "src/pages/SiteMap.tsx",
    "src/pages/ToolComparison.tsx",
    "src/pages/Unsubscribe.tsx"
  ],
  "findings": [
    {
      "rule": "KEYBOARD-FOCUS-001",
      "wcag": "2.4.3 A",
      "severity": "moderate",
      "confidence": "high",
      "location": "src/App.tsx:78-80",
      "summary": "The skip link follows the compare bar and consent banner, so first-time visitors may have to tab through their controls before reaching the page bypass link.",
      "fix": "Render the skip link before CompareBar and PrivacyConsentBanner so it is the first focusable element in the page.",
      "evidence": "<CompareBar /><PrivacyConsentBanner /><a className=\"skip-link\" href=\"#main-content\">",
      "component": "Global skip link",
      "foundBy": [
        "keyboard-navigator"
      ]
    },
    {
      "rule": "KEYBOARD-FOCUS-002",
      "wcag": "2.4.3 A",
      "severity": "moderate",
      "confidence": "medium",
      "location": "src/App.tsx:82-143",
      "summary": "React Router changes routes without moving focus to the new page, so focus can remain on a removed link or fall back to the document body.",
      "fix": "On location changes, focus the new route's main element or heading after it renders, while preserving intentional skip-link navigation.",
      "evidence": "The Routes tree has no route-change focus management; page main elements use tabIndex={-1}.",
      "component": "App routes",
      "foundBy": [
        "keyboard-navigator"
      ]
    },
    {
      "rule": "KEYBOARD-FOCUS-003",
      "wcag": "2.4.3 A",
      "severity": "moderate",
      "confidence": "high",
      "location": "src/components/ToolsGrid.tsx:108-126",
      "summary": "Changing search, category, sort, or advanced filters replaces the whole grid, including the focused control, with a skeleton and does not restore focus.",
      "fix": "Keep filter controls mounted while results load and mark the results region busy; if controls must be replaced, restore focus after rendering.",
      "evidence": "The filter-dependent effect sets isLoading, then the component returns only ToolsGridSkeleton.",
      "component": "ToolsGrid",
      "foundBy": [
        "keyboard-navigator"
      ]
    },
    {
      "rule": "KEYBOARD-FOCUS-004",
      "wcag": "2.4.3 A",
      "severity": "moderate",
      "confidence": "high",
      "location": "src/pages/BrowseTools.tsx:263-291,328",
      "summary": "Removing a filter or clearing all removes the focused button without moving focus to a surviving control.",
      "fix": "After chip removal, focus the corresponding persistent filter control; after clearing all, focus the search input or results heading.",
      "evidence": "Filter-chip and Clear all handlers clear state that conditionally removes their focused buttons.",
      "component": "BrowseTools filters",
      "foundBy": [
        "keyboard-navigator"
      ]
    },
    {
      "rule": "KEYBOARD-NAME-001",
      "wcag": "4.1.2 A",
      "severity": "moderate",
      "confidence": "high",
      "location": "src/components/ToolFilters.tsx:75-80",
      "summary": "The category-filter removal button has only an X icon and no accessible name, leaving keyboard and screen-reader users unable to identify its action.",
      "fix": "Add visible or screen-reader-only text such as “Remove category filter” and treat the X icon as decorative.",
      "evidence": "<button onClick={() => updateCategory('')}><X ... /></button>",
      "component": "ToolFilters",
      "foundBy": [
        "keyboard-navigator"
      ]
    },
    {
      "rule": "KEYBOARD-NAME-002",
      "wcag": "4.1.2 A",
      "severity": "moderate",
      "confidence": "high",
      "location": "src/components/UserReviews.tsx:186-195",
      "summary": "The five rating buttons expose neither their rating value nor selected state, so keyboard and screen-reader users encounter indistinguishable controls.",
      "fix": "Use a fieldset with a legend and labeled native radio inputs for the five ratings, or provide each button a rating name and pressed state.",
      "evidence": "Each rating button contains only a Star icon and does not set an accessible name or state.",
      "component": "UserReviews rating",
      "foundBy": [
        "keyboard-navigator"
      ]
    },
    {
      "rule": "KEYBOARD-SCROLL-001",
      "wcag": "2.1.1 A",
      "severity": "moderate",
      "confidence": "high",
      "location": "src/components/ToolComparison.tsx:33; src/pages/ToolComparison.tsx:123",
      "summary": "The horizontally overflowing comparison regions are not focusable, preventing keyboard-only users from scrolling across comparison content.",
      "fix": "Make each scroll container focusable with tabIndex={0} and give the significant comparison region a concise accessible name.",
      "evidence": "Both comparison views use <div className=\"overflow-x-auto\"> without tabIndex.",
      "component": "Tool comparison",
      "foundBy": [
        "keyboard-navigator"
      ]
    }
  ],
  "passed": [
    "BrowseTools search, filter, and view controls use native inputs, buttons, and selects; view toggles expose aria-pressed.",
    "The scoped pages provide a #main-content target on a main element with tabIndex={-1}; the skip link has a visible focus style."
  ],
  "notes": [
    {
      "skill": "keyboard-navigator",
      "note": "Static source review only; no live-browser Tab/Shift+Tab sequence was run."
    },
    {
      "skill": "keyboard-navigator",
      "note": "Findings were recorded before remediation in this session. Source changes now address them, but browser verification remains unavailable because project dependencies are not installed."
    }
  ],
  "counts": {
    "critical": 0,
    "serious": 0,
    "moderate": 7,
    "minor": 0
  },
  "components": [],
  "score": 73,
  "grade": "C",
  "penalty": 13.4,
  "checks": 10,
  "generated": "2026-11-28",
  "template": "web"
}
```
