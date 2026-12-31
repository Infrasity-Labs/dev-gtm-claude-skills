# Example run: FAQ Builder

A recorded run of `/ai-search-faq-builder` on a made-up developer tool, Lattice (a database migration CLI). Names and numbers in it are invented. Where it did web research, it used real public pages.

## The request

> Build a FAQ for the Lattice pricing and product page that answers what people ask AI assistants about migration tools.

## The result

# Lattice FAQ for AI search (FICTIONAL product; sample run 2026-12-29)

Page target: the Lattice pricing and product page (assumption: no page was named, so the skill default applies). Questions are the four sample prompts (FICTIONAL captures) plus questions derived from the brief, marked "derived". All Lattice facts come from product-brief.md and are not publicly verifiable; items needing team sign-off are in the table.

## Publish-ready Q and A

### Does Lattice support PostgreSQL and MySQL?
Yes. Lattice supports PostgreSQL and MySQL, and SQLite support is in beta. Lattice is a single Go binary, so you install one executable rather than a runtime. If you use another database, such as Oracle or SQL Server, check the current list before you plan around Lattice.

### Is Lattice free and open source?
Yes, in part. The Lattice core is open source under the Apache-2.0 licence. Lattice Cloud, which adds hosted dashboards, approvals and an audit log, is a paid product. You can run the open source core on its own without paying for Cloud.

### How much does Lattice Cloud cost?
Lattice Cloud costs 40 USD per seat per month. A pilot runs for 3 months at a flat 600 USD. The open source core is free. These figures come from the current brief, so confirm taxes, minimums and any volume terms before publishing them on the page.

### Does Lattice offer a trial?
Lattice offers a 3-month pilot of Lattice Cloud at a flat 600 USD. It is a paid pilot, not a free trial. The open source core is free to try at any time, so teams that want to test without paying can start with the core.

### Can Lattice roll back a failed migration automatically?
Yes. Lattice applies a migration and rolls it back automatically if its checks fail. It first plans the migration and runs it in a shadow copy of your database. The team should confirm the exact checks and whether rollback relies on PostgreSQL transactions.

### What is a shadow copy migration test in Lattice?
A shadow copy test runs your migration against a copy of the database before it touches production. Lattice plans the migration, runs it in a shadow copy, then reports lock risk and estimated duration. A dedicated shadow run feature is planned for Lattice 1.0, so check the release notes.

### How long does it take to get a first successful run with Lattice?
Users report about 25 minutes today to go from install to a first successful migration run. The quickstart steps are install, init, write a migration, then run. That is slower than the team wants, and a shorter quickstart is a goal. Treat 25 minutes as a current estimate.

### Is Lattice ready for production use?
Lattice is early. It is a seed-stage project with 3 people and 11 design partners, and Lattice 1.0 is planned in about six weeks. Teams with strict change-management rules should pilot it on a non-critical database first and check release notes before adopting it for production.

### What size of team is Lattice built for?
Lattice is built for backend engineers and platform leads at companies with 20 to 300 engineers. A 60 engineer team is within that range. Very small teams can use the open source core alone, and organisations well beyond 300 engineers should test whether Lattice Cloud approvals meet their needs.

### Is Lattice a good choice if I need Oracle or SQL Server support?
No, not today. Lattice supports PostgreSQL and MySQL, with SQLite in beta, and the brief lists no support for Oracle or SQL Server. If you need those databases, a tool that lists them as supported is a better fit. Flyway Community, for example, advertises 60+ database platforms.

### Does Lattice replace a backup strategy?
No. Automatic rollback protects against a migration that fails, not against a migration that succeeds and deletes the wrong data. Keep tested backups for destructive changes such as dropped columns. Flyway's own docs say rollback scripts are no substitute for a backup and restore strategy.

## JSON-LD (FAQPage)
Use only if the questions and answers above appear visibly on the page. The JSON was generated from the same strings and read back with a JSON parser. No claim is made about rich result eligibility.

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Does Lattice support PostgreSQL and MySQL?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Lattice supports PostgreSQL and MySQL, and SQLite support is in beta. Lattice is a single Go binary, so you install one executable rather than a runtime. If you use another database, such as Oracle or SQL Server, check the current list before you plan around Lattice."
      }
    },
    {
      "@type": "Question",
      "name": "Is Lattice free and open source?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes, in part. The Lattice core is open source under the Apache-2.0 licence. Lattice Cloud, which adds hosted dashboards, approvals and an audit log, is a paid product. You can run the open source core on its own without paying for Cloud."
      }
    },
    {
      "@type": "Question",
      "name": "How much does Lattice Cloud cost?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Lattice Cloud costs 40 USD per seat per month. A pilot runs for 3 months at a flat 600 USD. The open source core is free. These figures come from the current brief, so confirm taxes, minimums and any volume terms before publishing them on the page."
      }
    },
    {
      "@type": "Question",
      "name": "Does Lattice offer a trial?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Lattice offers a 3-month pilot of Lattice Cloud at a flat 600 USD. It is a paid pilot, not a free trial. The open source core is free to try at any time, so teams that want to test without paying can start with the core."
      }
    },
    {
      "@type": "Question",
      "name": "Can Lattice roll back a failed migration automatically?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Lattice applies a migration and rolls it back automatically if its checks fail. It first plans the migration and runs it in a shadow copy of your database. The team should confirm the exact checks and whether rollback relies on PostgreSQL transactions."
      }
    },
    {
      "@type": "Question",
      "name": "What is a shadow copy migration test in Lattice?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A shadow copy test runs your migration against a copy of the database before it touches production. Lattice plans the migration, runs it in a shadow copy, then reports lock risk and estimated duration. A dedicated shadow run feature is planned for Lattice 1.0, so check the release notes."
      }
    },
    {
      "@type": "Question",
      "name": "How long does it take to get a first successful run with Lattice?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Users report about 25 minutes today to go from install to a first successful migration run. The quickstart steps are install, init, write a migration, then run. That is slower than the team wants, and a shorter quickstart is a goal. Treat 25 minutes as a current estimate."
      }
    },
    {
      "@type": "Question",
      "name": "Is Lattice ready for production use?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Lattice is early. It is a seed-stage project with 3 people and 11 design partners, and Lattice 1.0 is planned in about six weeks. Teams with strict change-management rules should pilot it on a non-critical database first and check release notes before adopting it for production."
      }
    },
    {
      "@type": "Question",
      "name": "What size of team is Lattice built for?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Lattice is built for backend engineers and platform leads at companies with 20 to 300 engineers. A 60 engineer team is within that range. Very small teams can use the open source core alone, and organisations well beyond 300 engineers should test whether Lattice Cloud approvals meet their needs."
      }
    },
    {
      "@type": "Question",
      "name": "Is Lattice a good choice if I need Oracle or SQL Server support?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No, not today. Lattice supports PostgreSQL and MySQL, with SQLite in beta, and the brief lists no support for Oracle or SQL Server. If you need those databases, a tool that lists them as supported is a better fit. Flyway Community, for example, advertises 60+ database platforms."
      }
    },
    {
      "@type": "Question",
      "name": "Does Lattice replace a backup strategy?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Automatic rollback protects against a migration that fails, not against a migration that succeeds and deletes the wrong data. Keep tested backups for destructive changes such as dropped columns. Flyway's own docs say rollback scripts are no substitute for a backup and restore strategy."
      }
    }
  ]
}
```

## Question table

| Question | Source prompt | Fact source | Confirm? |
|---|---|---|---|
| Does Lattice support PostgreSQL and MySQL? | derived | Brief: Language, supports | Confirm exact supported versions |
| Is Lattice free and open source? | derived | Brief: Pricing | Confirm Cloud feature list |
| How much does Lattice Cloud cost? | P1 pricing intent (derived) | Brief: Pricing | Confirm before publishing: terms, taxes |
| Does Lattice offer a trial? | derived | Brief: Pricing | Confirm whether a free Cloud trial exists |
| Can Lattice roll back a failed migration automatically? | P3 'how to roll back a failed postgres migration automatically' | Brief: What it does | Confirm before publishing: rollback mechanism |
| What is a shadow copy migration test in Lattice? | P4 'what is a shadow database migration test' | Brief: What it does, Next launch | Confirm 1.0 date and feature scope |
| How long does it take to get a first successful run with Lattice? | derived | Brief: Quickstart | Confirm number is current |
| Is Lattice ready for production use? | derived | Brief: Stage, Next launch | Confirm production-readiness statement with the team |
| What size of team is Lattice built for? | P2 'for a 60 engineer team' | Brief: Who buys | Confirm upper size limit claims |
| Is Lattice a good choice if I need Oracle or SQL Server support? | derived | Brief: Language; Flyway Community page | Confirm Oracle and SQL Server are unsupported |
| Does Lattice replace a backup strategy? | P3 (derived follow-up) | Flyway roll-back strategy page (opened); brief for rollback | Confirm Lattice position on destructive changes |

## Competitor coverage check (step 5)
Opened 2026-12-29: https://atlasgo.io/pricing (Atlas lists Starter free, Pro 9 USD per developer per month plus usage, Enterprise custom; it publishes plan tiers and a cost estimator) and https://www.red-gate.com/products/flyway/community/ (Flyway Community is free and lists 60+ database platforms). Also opened https://www.red-gate.com/products/flyway/enterprise/ (Enterprise by contact). Coverage result: both cover price, free tier and database support, which our answers 1 to 4 and 9 cover. They answer these in plan descriptions, not Q and A form. Gap found: Atlas's pricing page marks its free Starter plan as having "limited database support" and Flyway's Community page stresses breadth; our answers 9 and 10 state Lattice's database limits plainly, which buyers comparing tools need. Competitor numbers were not copied into Lattice answers; the one Flyway mention (answers 9 and 10) cites its page.

## Answers that need a deeper link
- Q1 (databases) -> /docs/supported-databases (path to be created by the team)
- Q3 and Q4 (price, trial) -> /pricing
- Q5 (rollback) -> /blog/auto-rollback (exists in sample files as lattice-sample.example/blog/auto-rollback; fictional)
- Q6 (shadow copy) -> /docs/shadow-run
- Q7 (first run) -> /docs/quickstart
- Q9 (other databases) -> /compare/lattice-vs-flyway

## Publishing note
Place the FAQ below the pricing table on the pricing page, so the price answers sit next to the numbers they quote. Show every question and answer as visible text (details elements are fine if content is in the HTML). Update the answers and the JSON-LD together; they were generated from one source. Do not publish until every row marked Confirm is resolved. Not run: no live ChatGPT, Claude or Perplexity queries.
