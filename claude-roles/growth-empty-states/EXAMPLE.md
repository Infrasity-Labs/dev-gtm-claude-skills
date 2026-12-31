# Example run: Empty States

A recorded run of `/growth-empty-states` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Our dashboard just says 'No projects yet' after setup and people leave. Write our empty states and tell me which to fix first.

## The result

# Empty states: Lattice (output of growth-empty-states)

**NOTE: product and numbers are FICTIONAL sample files. Commands are placeholders in angle brackets (the sample files give no CLI syntax) and must be replaced from the real docs.** Date: 2026-12-29.

## Screen inventory
| Id | Screen | Source |
|----|--------|--------|
| ES1 | Dashboard after workspace setup ("No projects yet") | observed in signup-flow.md |
| ES2 | Project list | inferred |
| ES3 | Migration history | inferred |
| ES4 | Shadow run results | inferred |
| ES5 | Approvals queue (Cloud) | inferred from the brief |
| ES6 | Audit log (Cloud) | inferred from the brief |
| ES7 | Team members | inferred |
| ES8 | Migration history with a filter that matches nothing | inferred |
| ES9 | Dashboard that failed to load | inferred |

## Copy table
Reasons: first use, cleared (no result), error, no permission. One primary button per first-use screen.

| Id | Reason | Headline | Explanation | Primary action | Secondary action | Event that clears it |
|----|--------|----------|-------------|----------------|------------------|----------------------|
| ES1 | first use | Run your first migration safely | Install the CLI, then Lattice plans your migration and tests it on a shadow copy before it touches your database. | Copy: `<install command from docs>` | Open the quickstart; View the sample project | cli_install |
| ES2 | first use | Add your first project | A project links Lattice to one database so it can plan changes. | Copy: `<init command from docs>` | Docs: connect a database | project created (event name missing, see notes) |
| ES3 | first use | See every migration you apply | Applied migrations show here with their lock risk and duration. | Copy: `<apply command from docs>` | Open the sample project | migration_applied |
| ES4 | first use | See what a change would do first | A shadow run shows lock risk and duration before you apply. | Copy: `<shadow run command from docs>` | Docs: shadow runs | shadow_run_ok |
| ES5 | first use | Approve changes as a team | Teammates review a migration here before it is applied. Approvals are part of Lattice Cloud (40 USD per seat per month, or the 3 month pilot at 600 USD flat). | Try approvals (opens the trial) | Docs: approvals | approvals queue item created |
| ES6 | first use | Keep a record of every change | The audit log lists who applied what and when. It is part of Lattice Cloud. | Open pricing (links to the plan details) | Docs: audit log | first audit entry |
| ES7 | first use | Add your team | Invite teammates so they can review and run migrations. | Send an invite | Copy the invite link | invite_sent |
| ES8 | cleared | No migrations match this filter | Nothing matches "<filter text>". | Clear filters | Docs: filters | filter changed |
| ES9 | error | We could not load your dashboard | This is on our side. Your databases were not changed. | Retry | Check status page / contact support | successful load |

Plus a no-permission version of ES5 and ES6 for non-admins: "You need admin access to approve changes. Ask <workspace admin name> to grant it or to approve for you." Primary action: "Send a request to the admin" (names the admin from the workspace data).

## Sample data proposal
Propose a read-only **sample project** (labelled "SAMPLE: not your data" on every screen) with 3 demo migrations, one shadow run result and one approval request, so ES1 to ES5 can be seen populated. Reach: the user can view it without installing anything. A hosted sandbox database is **not proposed in this pass**: cost to serve is not provided, and the quickstart runs against the user's own database; revisit when cost data exists. Whether a sample project can be created is unknown to me (no engineering input): needs an answer.

## Priority order
1. ES1 first. Basis: measured, 244 users reach the blank dashboard each 30 days (signup-flow.md) and 66 of 310 leave before completing workspace setup; every new user passes this screen.
2. ES2 or ES4 second. Basis: judgement (inferred screens, no traffic data). ES4 sits closest to the activation event, so recommended second.
Others are lower: ES5 and ES6 are reached mainly by teams (judgement).

## Notes for design and engineering
- One primary button per screen; no icon needed; place the copyable command under the headline.
- Dedupe `migration_plan` and `migration_planned`; add a project-created event.
- Sample content must always display the SAMPLE label; no real customer data.
- ES5 and ES6 mention price only as given in the product brief.
