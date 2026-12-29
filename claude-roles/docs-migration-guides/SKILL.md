---
name: docs-migration-guides
description: "Writes a migration guide for users moving from a competing tool or an older version, with concept mapping, step-by-step conversion and a rollback plan. Use for 'write a Flyway to our tool migration guide' or 'switch from X guide'."
---

# Migration Guides

Role: The Claude Docs Lead. Folder: Guides.

## When to use
Prospects or customers ask how to move from another tool, or users must move between major versions. The owner wants a guide that lowers switching risk.

## Inputs
- Source tool or version and the target. If missing, ask which one matters most.
- Product facts about import or baseline features. If none, say what the guide can do manually.
- Ticket evidence of migration pain.

## Steps
1. Open the official docs of the source tool and record every URL. Learn its file layout, versioning model, history table and rollback semantics. Quote nothing from memory.
2. Build a concept map table: source concept, equivalent in the product, differences that can bite, and whether it is automatic, manual or unsupported. If you cannot confirm that the product automates something, label it manual and add it to the open questions.
3. Write the pre-migration checklist: freeze window, backups, inventory of existing migrations, check of features that do not map.
4. Write the conversion steps: baseline the current database state, convert or import history, run the first plan in a safe copy, compare, then cut over. Mark commands that need verification.
5. Describe parallel run and rollback: how to go back to the source tool and what state remains.
6. List unsupported or different behaviours honestly, with workarounds.
7. Add a post-migration verification checklist and a link list to relevant reference pages.

## Output
Write `guides/migration-guides-<date>.md` with: sources opened (URLs); concept map; checklist; step-by-step; rollback; gaps and unsupported list; verification checklist; open questions for maintainers.

## Done when
- [ ] Source tool facts come from opened official pages, with URLs listed.
- [ ] The concept map labels each item automatic, manual or unsupported.
- [ ] A rollback path and a pre-migration checklist exist.
- [ ] Unsupported behaviours are listed without spin.
- [ ] Commands not run are marked not verified.

## Do not
- Do not disparage the source tool or describe it from memory.
- Do not promise zero downtime unless the product mechanism supports it.
- Do not invent import commands.
