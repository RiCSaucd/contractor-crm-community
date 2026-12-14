# Proposed acceptance checks

| Scenario | Expected result |
|---|---|
| Project filing lists a business | Show the source and date. Label interest unconfirmed. |
| Customer requests an estimate by email | Offer a reply for that job. Keep phone and marketing permission unknown. |
| Customer withdraws | Cancel pending contact tasks and record the withdrawal. |
| Older file imported after withdrawal | Preserve the withdrawal and skip new outreach. |
| Caller asks to stop and gives only a phone number | Block its normalized equivalents across contacts and later imports. |
| Two people share one phone number | Block calls to the number. Preserve distinct records. |
| Backup predates withdrawal | Reconcile current suppressions before making tasks available. |
| Keyboard-only user | Reach source, permission, withdrawal and task controls in order with visible focus. |
