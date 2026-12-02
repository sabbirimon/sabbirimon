# Learning site build progress

Updated 2026-12-02. Status applies to the working tree unless a deployment is linked.

| Deliverable | Status | Evidence or remaining work |
| --- | --- | --- |
| Syllabus ordering | Published | Generated syllabus uses explicit curriculum order across 27 courses, 87 modules and 317 chapters. The 30 syllabus tests passed. Individual lesson correctness still needs review. |
| Interview practice | Published | 14 language pages, 14 shared algorithm problems with paired provider links, four SQL problems and four shell problems. Each language saves its checklist separately on the device. Exercise submissions run on the linked provider. |
| Practice validation | Checked locally | Generated pages match their source. All 14 NeetCode question URLs were present in its sitemap. Site checker passed for 80 HTML pages and all 1,148 repository tests passed. At 320px the Python course opened its practice sheet without overflow, and checklist state persisted across reloads independently of Java. |
| Exercise answer audit | In progress | 436 reference answers pass across 2,192 shared-checker exercises. Another 1,756 need a verified answer. The full catalog includes 2,511 exercises across multiple exercise engines. |
| Course theory | Implemented | All 27 syllabus entries include a worked case and a transfer question. All 14 interview sheets explain their problem patterns. This is course-level coverage. Detailed editorial review of all 317 chapters is still open. |
| Dedicated course and lesson pages | Design preview | Python pilot and shared page design proposed. Full lessons, exams, art, sound and mobile navigation rollout remain open. |
| Video discovery and System Design Primer | Planned | Existing link player supports YouTube and Bilibili. Curated topic search and course integration remain open. |
| Supabase and admin | Unverified | Compare live curriculum and editor revisions with the site export before syncing. |
| Production | Verified live | [Cloudflare release f3868fb](https://github.com/sabbirimon/sabbirimon/actions/runs/46801303661) and [Pages release](https://github.com/sabbirimon/sabbirimon/actions/runs/46801303688) succeeded. All 15 public practice pages returned the expected content. |

For each release, record the commit, the checks that actually ran, the deployment URL, and outstanding curriculum or device checks.
