# Contractor CRM community

Help improve how small contractors get from a project lead to a completed estimate. This is the community workspace for an independently developed CRM. Product feedback, accessibility checks, trade terminology and examples of local project data are welcome.

## Try a fictional job

A customer asks for an excavation estimate by email. They request a reply about this one job and give no phone permission. Later they withdraw their request. An older spreadsheet then arrives with the same email.

1. Read [the example](example.json) and [the expected behavior](acceptance.md).
2. Open an issue with a missing case or submit a pull request improving an example.
3. Include the expected result and how a contractor would verify it. Use invented names, example.test addresses and fictional projects only.

These are proposed behaviors for review. The commercial application and store signing systems are maintained separately.

## Contribution guidelines

Choose a single workflow. Explain what happens today, what should happen and why it matters. For a data source, provide the publisher's documentation, reuse terms, geographic scope and update frequency. Link to the dataset description and omit individual records.

Keep customer details, outreach lists, credentials, private screenshots and security reports out of public issues. Use GitHub private vulnerability reporting if enabled. Submit only material you have permission to share. Participation here grants no access to production records.

## Run locally

Use Node.js 22 or newer. No installation, API credentials or network access required.

```sh
node check.mjs example.json
node --test quote.test.mjs
```

The CLI reads one fictional inquiry and outputs candidate reply channels. Each channel has at most one pending task. A withdrawal takes precedence even when events arrive out of order. Start a separate inquiry for a new request. An import alone never establishes permission. The phone helper compares common North American formats with a supplied local blocklist. It cannot verify ownership, check a national registry or determine whether an outreach action is lawful.

The code, documentation and examples in this repository are available under the [MIT License](LICENSE). Contributions to this repository use the same license.
