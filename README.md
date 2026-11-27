# ChatGPT Subscription Toolkit

English localization project for the TeamGo desktop-hosted web application (source snapshot dated 2026-11-26).

**Status: localization in progress; this repository does not contain the original application.**

The original architecture uses Python 3.11, FastAPI, SQLite, React, TypeScript and Mantine. The goal is to preserve the original application structure rather than migrate to Node.js.

The original source archive did not include a license. Redistribution of the upstream source is pending confirmation of the applicable rights. Do not commit account credentials, session tokens, payment data, proxy credentials or local configuration.

The initial English localization covers selected navigation, dashboard, history and sign-in interface strings. It does not change authentication, payment, or protocol behavior. For subscription changes, use the official ChatGPT account interface.

## English UI overlay

The standalone `scripts/localize_en.py` script contains the initial translations, not a copy of the upstream application. It supports a dry run and an explicit `--apply` flag. It targets seven files covering navigation, dashboard, history, shared UI labels and the local sign-in page. Remaining Chinese strings, backend messages and end-to-end tests are not yet covered.
