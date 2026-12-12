# Decisions for the portfolio fix

Answers to the open questions from AUDIT.md (2026-12-11). Treat these as final. If something here conflicts with AUDIT.md or any tool's audit, this file wins.

## Content

| Item | Decision |
|---|---|
| Year | 3rd year. Replace "Sophomore" and "2nd Year" everywhere. |
| Repo count | **20+** everywhere it appears. |
| Certifications | **13**. |
| Open source line | Keep ImageLab and link the merged PR: https://github.com/c2siorg/imagelab/pull/256. **Remove Kubeflow.** |
| "Core technical coordinator in campus open-source and development clubs" | **Remove.** It isn't true. |
| Project years, SIH wording, ShabdSetu stack | Use the resume (CA10, CA11, CA12 in AUDIT.md). |
| "500+" contributions fallback | Show "—" or hide the card when the API fails. Don't show an invented number. |

## Links

| Project | Decision |
|---|---|
| ShabdSetu | The repo stays private until it's fixed for deploy. **Remove `repoUrl`**, set `status: 'shipped'`, keep the live link. |
| Nexus | `repoUrl` → https://github.com/AneeshVRao/Nexus |
| ProdScrape | `repoUrl` → https://github.com/AVR-codes/ProdScrape |

After the changes, curl every repo and live URL in `src/data`. Each one must return 200.

## New entries (write them from the repos' READMEs)

Read each README before writing. Keep each description to 1–2 plain sentences with real numbers only. Don't invent metrics, users or roles. Where a README doesn't settle a fact (team vs solo, dates), write `TODO(Aneesh): …` in a code comment and list it for me at the end.

| Entry | Where | Source |
|---|---|---|
| Uktam.ai | `experience.ts`, type `'work'`, Co-founder, Aug 2026 – Present. Also a project card. | https://github.com/Uktam-ai/uktam-web, Play Store: https://play.google.com/store/apps/details?id=ai.uktam. Known facts: offline, on-device speech-to-speech translation for 8 Indian languages (Hindi, Kannada, Tamil, Telugu + 4 more); Sherpa-ONNX, llama.cpp / Sarvam Translate; Android live, iOS port in progress. My role: built the website, lead Android QA/testing, scoped the iOS port. |
| RiskMesh | project card | https://github.com/AneeshVRao/RiskMesh. Built for the Razorpay AI Buildathon (Track 02, AI Risk Manager). Detects coordinated payment-abuse rings using graph signals; rule-based baseline tested before ML. |
| Stratos | project card | https://github.com/ashb155/fifa-ibm (the repo is under a teammate's account; describe it as a team project unless the README says otherwise). Built for the IBM AI Builders Challenge: football tactics explainer (D3 timeline) + chat in 6 languages; IBM Granite on watsonx.ai, Docling, ChromaDB, Langflow. |
| Mixxx tap-tempo | project card, **not** a "contribution" | https://github.com/AneeshVRao/mixxx-tap-tempo-sim. A simulation and real tapping data for Mixxx issue #10010 (BPM tap accuracy). Say "proposed on the Mixxx issue tracker", not "contributed to Mixxx", until a PR is merged. |

## Contact form → plain email link

The EmailJS form has never worked in production. **Replace it with a simple "Email me" link** (`mailto:aneeshvrao2017@gmail.com`), keeping the footer's existing look and button style.
- Remove the form, the EmailJS code, the `VITE_EMAILJS_*` references, the fake-success branch and the `alert()` calls.
- Remove `https://api.emailjs.com` from the CSP `connect-src`.
- Update README so it no longer mentions EmailJS secrets.
- Leave the phone reveal as it is.

## Hero photo

There's no higher-resolution original. **Keep this photo.** Re-encode it as a real JPEG or WebP at its native resolution (433×577), not a PNG renamed to .jpg. Don't change the layout or the blend. Only reduce the upscaling if it doesn't visibly change the hero.

## Loading curtain

**Keep it exactly as it is** (it shows once per reload). Don't add sessionStorage and don't remove it. Only exception: `<MotionConfig reducedMotion="user">` may make it instant for users who've turned on reduced motion.

## Resume

Replace `public/resume.pdf` with `D:\Portfolio\Resume\Aneesh_Rao_NITW_ECE.pdf`.

## Still in force

- No theme change: palette, fonts, layout, section order and hero blend stay.
- All copy goes in `src/data/*.ts`.
- Don't push or merge; tell me when the branch is ready.
