# Switchyard

Practice electrical design decisions in 11 guided steps with 75 questions, three interactive labs and eight oral prompts.

## Start

Download the repository ZIP, extract it and open `index.html` in a modern browser. The app runs offline without a build step. Reference links need an internet connection.

## Study path

1. **Circuit basics** · Follow a circuit, calculate power and trace a fault.
2. **Service and metering** · Follow a single-line diagram and apply Article 230.
3. **Loads and sizing** · Compare balanced and unbalanced loads and build a dwelling load sheet.
4. **Field decisions** · Review equipment clearances, detached buildings, panel relocation and final checks.

Predict the worked example before opening the explanation. Use **1–3** to answer and **Enter** to continue. Retry missed questions until the step clears. Return the next day for **Shuffle 10** and **Oral exam**.

Scores and checklist marks stay in the current browser when local storage is available. No login, remote score tracking or microphone is required.

## Scope

Illustrative US electrical design exercises use the 2020 NEC as a study baseline. Confirm adopted editions, amendments, utility standards, manufacturer instructions and project conditions with the applicable authority. These paper exercises do not authorize field work or replace professional design review.

## Tests

With Node.js installed, run `node test.cjs` from the repository root. This checks question flow, retries, step coverage and sample calculations using a minimal mock DOM. It does not test visual layout or certify code compliance.
