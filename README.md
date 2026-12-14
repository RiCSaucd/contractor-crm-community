# Bidfenna CRM · Contractor community

[Try the free demo](https://bidfenna.com/start.html) · [Share feedback on the sample job](https://github.com/RiCSaucd/contractor-crm-community/issues/2) · [Suggest another workflow](https://github.com/RiCSaucd/contractor-crm-community/issues/new?template=feedback.md)

Bidfenna helps contractors keep a project brief, the next follow-up and a quote together. Try estimating a fictional driveway grading job in your browser. No account or card is required.

Choose **Try the free demo** → **Try an example** → **View sample project**. Save the lead and schedule an internal review for tomorrow. Could you find the original brief again?

This public project contains MIT-licensed tools, test cases and documentation. The commercial CRM source and customer data stay private. Use fictional details only.

## Test a customer withdrawal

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
