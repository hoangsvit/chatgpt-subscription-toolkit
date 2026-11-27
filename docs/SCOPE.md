# Implementation scope

The application includes an adapted React/Mantine dashboard, theme, plan selector, activity chart, history table, copy-link control, tracking steps and result component. It includes descriptive state-machine contracts and tests, local SQLite record management, SSE updates and Docker deployment.

This is not a full import of the TeamGo archive. The state contracts describe states; they do not execute payment transactions. The application does not automate login, store account sessions, change account regions through proxies, simulate browser fingerprints, solve CAPTCHAs or automate payments. It does not verify promotion eligibility through external APIs. Users manage subscriptions directly on the official website.

No license was found in the source archive, and redistribution rights remain unverified. CI passed for commit 971d913, including the Docker smoke test. Check the current commit's CI separately.
