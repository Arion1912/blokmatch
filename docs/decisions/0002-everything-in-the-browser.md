# 0002: Everything runs in the browser, without a password

Date: 30 December 2026. Status: accepted.

## Context

A real matching app has accounts, a server and a database. This project is a school assignment without a back end. Users still need a profile that is there after a reload.

## Options for the login

| Criterion | No password | Password in `localStorage` |
|---|---|---|
| Protects the profile | no | no, anyone with the device can read it |
| Honest to the user | yes | no, it only looks safe |
| Risk of a leaked real password | none | yes, people reuse passwords |
| Work | little | more |

## Decision

All code runs in the browser, and all data is stored in `localStorage`. "Logging in" means continuing with the profile that is saved in this browser. There is no password.

## Consequences

- Users can change everything in their browser: their age, the matching rules and the stored data. The checks help honest users, but they are not security.
- The profile exists on one device only. Clearing the browser data removes it.
- Nobody can verify an age, a gender or a picture.
- Other students are fictional, and their answers are simulated.

## What moves to a back end in a real app

- Accounts, login and age verification.
- All checks on input. The browser check stays, only for quick feedback.
- The matching rules. Now the browser has every profile, including home points. A server would only send what the other student may see.
- Matches, chat messages, sessions and pictures.
