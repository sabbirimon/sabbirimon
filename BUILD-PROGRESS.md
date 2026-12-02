# Learning site build progress

Updated 2026-12-02. Status applies to the working tree unless a deployment is linked.

| Deliverable | Status | Evidence or remaining work |
| --- | --- | --- |
| Course catalog and navigation | Verified live | 27 illustrated cards with topic search and subject filters. Each opens a dedicated syllabus and links to the corresponding workbench and exam. Course overviews include quizzes, tutorials and language practice where available. Verified all 27 course routes and tested filters and lesson navigation at 320px, 390px and 1440px. |
| Syllabus ordering | Published | Generated syllabus uses explicit curriculum order across 27 courses, 87 modules and 317 chapters. The 30 syllabus tests passed. Individual lesson correctness still needs review. |
| Interview practice | Published | 14 language pages, 14 shared algorithm problems with paired provider links, four SQL problems and four shell problems. Each language saves its checklist separately on the device. Exercise submissions run on the linked provider. |
| Practice validation | Checked locally | Generated pages match their source. All 14 NeetCode question URLs were present in its sitemap. Site checker passed for 80 HTML pages and all 1,148 repository tests passed. At 320px the Python course opened its practice sheet without overflow, and checklist state persisted across reloads independently of Java. |
| Exercise answer audit | In progress | 830 reference answers pass across 2,192 shared-checker exercises. The latest audit added 363 across Linux, Cloudflare, device support, Kubernetes, networking, data engineering, and PHP. The remaining 1,362 have no reference answer. Run `node scripts/check-exercise-solutions.mjs --report-missing` for the breakdown. Grader checks verify accepted answers. Runtime tests cover a subset. Of the remaining exercises, 1,128 came from the imported lab collection, where source matches and grading rules need to be reconciled before adding answers. |
| Course theory | Implemented | All 27 syllabus entries include a worked case and a transfer question. All 14 interview sheets explain their problem patterns. This is course-level coverage. Detailed editorial review of all 317 chapters is still open. |
| Dedicated course and lesson pages | Built | 27 course homepages and 317 linked chapter pages with code examples, chapter navigation, labs, exams and existing course artwork. Full editorial review and optional sounds remain open. |
| Video discovery and System Design Primer | Built | Search the indexed chapter videos by title, provider or course, or open a shareable player link. The System Design chapter links the Primer fork and includes a cache-sizing review. |
| Topic playlists and independent media players | Built | Curated tutorials are searchable by channel and topic. Video and audio popouts can stay open across site navigation. Direct video, direct audio and CORS-enabled podcast feeds can be imported. |
| Supabase and admin | Read-only audit | The dry run found all 27 tracks, 317 chapters and 2,511 exercises by ID. The database also contains 214 extra exercises. Titles or briefs differ on 180 shared exercise rows. The signed-in editing workflow and broader field parity still need verification. |
| Production | Verified live | [Cloudflare release 20a9958](https://github.com/sabbirimon/sabbirimon/actions/runs/46843799309) and [Pages release](https://github.com/sabbirimon/sabbirimon/actions/runs/46843799369) succeeded. All 1,157 repository tests passed and all 27 updated course pages were verified on imon.com.bd. |

For each release, record the commit, the checks that actually ran, the deployment URL, and outstanding curriculum or device checks.
