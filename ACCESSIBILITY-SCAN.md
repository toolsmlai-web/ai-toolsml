# Axe-core scan summary

- **Target:** https://toolsml.com/
- **Audit date:** 2026-11-28
- **Engine:** axe-core 4.14.1
- **Configuration:** WCAG 2.2 A/AA tags (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`)
- **Coverage:** 161 normalized public routes

## Results

The scan recorded **1,843 rule-node violations** across **159 of 161 routes**. These are element/rule instances, not 1,843 distinct root causes. Most issues are systemic and should be fixed in shared components and styles.

| Axe rule | Nodes | Routes affected | Impact |
|---|---:|---:|---|
| `color-contrast` | 1,468 | 159 | Serious |
| `label-content-name-mismatch` | 181 | 101 | Serious |
| `link-name` | 159 | 159 | Serious |
| `button-name` | 6 | 3 | Critical |
| `nested-interactive` | 13 | 1 | Serious |
| `target-size` | 13 | 1 | Serious |
| `link-in-text-block` | 3 | 3 | Serious |
| **Total** | **1,843** | **159 routes with at least one violation** | **6 critical nodes; 1,837 serious nodes** |

Two routes had no reported axe violations. This does not mean they conform to WCAG; axe does not test every criterion or user interaction.

## Interpretation and limitations

- The full raw JSON was 132,720,764 bytes. After the C: drive ran out of free space, that generated intermediate was removed to allow the audit deliverables to be written. The aggregate counts above were captured from the completed scan.
- Per-node selectors, exact route-by-rule mapping, and total axe pass counts were not retained. The generated accessibility report therefore treats the score as triage only, not a conformance score.
- Manual review separately identified keyboard, focus, form, structure, and reflow issues. Those are in `WEB-ACCESSIBILITY-AUDIT.md`; they are not included in the axe node totals.
- The audit did not establish full WCAG conformance, perform a complete screen-reader user test, or test authenticated/admin-only content.
- Two baseline screenshots remain in `screenshots/`. Per-route temporary screenshots were removed earlier to reclaim disk space.
