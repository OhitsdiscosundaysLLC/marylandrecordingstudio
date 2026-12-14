# SEO log: marylandrecordingstudio.com

This is the running record of SEO work: what was done, the baseline, open items and next priorities. Add new entries at the top. Only record ranking or traffic changes when Search Console or analytics data shows them.

Google Business Profile: **out of scope; never edited.** The listing data (name, address, phone, place id, cid, rating) is used read-only, only to keep the website consistent with it.

## Baseline (2026-11-24)
- About 16 pages of the new site are indexed by Google, plus one legacy Shopify URL (`/products/...`). That URL now 308-redirects to /services.
- Google listing: "Disco Sundays, LLC", 5.0 from 23 reviews, Hanover MD 21076.
- Sitemap: 38 URLs. robots.txt allows crawling and points to the sitemap.
- Lighthouse, mobile, before this week's fixes: every page except the home page scored 98–100 on SEO, best practices and accessibility. The home page scored 84 because of layout shift (CLS 0.21) and a console error. Both have been fixed and re-measured; see the latest entry.
- There is no Search Console access yet, so there is no baseline for impressions, clicks or average position.

## 2026-12-14 (Mon): weekly SEO check
No weekly entry was recorded for 2026-12-07, so the comparisons below are against 2026-11-30.

### Google Search Console: Performance (last 28 days; data available 2026-11-24 → 2026-12-12)
| Metric | 2026-11-30 (5 days of data) | **2026-12-14 (19 days of data)** |
|---|---|---|
| Clicks | 0 | **2** |
| Impressions | 87 | **938** |
| Average CTR | 0% | **0.2%** |
| Average position | 54 | **31.9** |

The two windows have different lengths, so the impression totals are not like-for-like. The first organic clicks recorded both landed on `/`, and one came from the query "maryland recording studio".

**Top queries (77 in total with impressions):**
| Query | Clicks | Impr. | Avg. pos. |
|---|---|---|---|
| maryland recording studio | 1 | 4 | 14.8 |
| what is mastering | 0 | **409** | **3.5** |
| mixing and mastering | 0 | 41 | 79.3 |
| maryland studios | 0 | 35 | 56.2 |
| what is mixing | 0 | 34 | 9.5 |
| mixing mastering | 0 | 25 | 74.6 |
| md recording studios | 0 | 19 | 55.3 |
| recording studios in baltimore maryland | 0 | 18 | 56.8 |
| recording studios baltimore md | 0 | 18 | 59.3 |
| podcast production company maryland | 0 | 17 | 23.5 |
| business podcast services maryland | 0 | 17 | 28.6 |
| disco sundays | 0 | 11 | 8.4 |
| mixing vs mastering | 0 | 10 | 76.6 |
| md recording studio | 0 | 8 | 65.1 |
| recording studio rates | 0 | 8 | 94.4 |
| maryland recording studios | 0 | 5 | 68.6 |
| recording artist development | 0 | 4 | 80.8 |
| recording studio maryland | 0 | 1 | 58.0 |
| recording studio baltimore | 0 | 1 | 8.0 |

The remaining queries have 1–7 impressions each: mostly mixing vs mastering variants (some in German), studio-cost queries at position 73–97, and four `site:vercel.app` queries that are not relevant.

**Top pages:**
| Page | Clicks | Impr. | Avg. pos. |
|---|---|---|---|
| / | 2 | 80 | 45.8 |
| /guides/mixing-vs-mastering | 0 | **578** | 18.8 |
| /guides/choose-recording-studio-near-baltimore | 0 | 68 | 49.4 |
| /recording-studio-cost-maryland | 0 | 40 | 69.3 |
| /services/video-podcasting | 0 | 35 | 25.6 |
| /about | 0 | 26 | 69.7 |
| /contact | 0 | 20 | 118.2 |
| /guides/prepare-for-recording-session | 0 | 17 | 41.2 |
| /book | 0 | 16 | 54.5 |
| /submit-project | 0 | 12 | 65.5 |
(36 pages have impressions.)

Takeaways:
- Most of the impressions come from `/guides/mixing-vs-mastering`: "what is mastering" has 409 impressions at position 3.5, with **0 clicks**. Search Console flagged the query as up 103%. A page at position 3–4 with no clicks points to the title and description not matching the "what is mastering" question. Retesting the title and meta description is the highest-value next step. The query is informational and national, not local.
- The local commercial queries (maryland studios, md recording studios, Baltimore studio queries) still sit around position 55–60.
- The podcast queries improved slightly: 23.5 and 28.6, from 30.8 and 34.4.

### Google Search Console: Page indexing (chart through about 2026-12-12)
- **Indexed: 44** (was 41). **Not indexed: 26** (was 28).
- Alternate page with proper canonical tag: 20 (expected).
- Not found (404): **4** (was 3). The new one is the legacy `/app/cms`, crawled 2026-12-06. It isn't linked from the site, and it returns 404 in production. Like `/es/`, `/app/website` and `/app/website/cms`, it needs no action.
- Excluded by noindex: 1 (the legacy Shopify login, expected).
- Crawled, currently not indexed: 1 (the legacy `/products/live-streaming-broadcasting`, which 308-redirects).
- Discovered, currently not indexed: **0** (was 3).
- **URL Inspection today: every page below is "URL is on Google":** `/artist-development`, `/services/mixing`, `/services/mastering`, `/services/unlimited-membership`, `/services/video-podcasting`, `/recording-studio-cost-maryland`, `/guides/release-checklist`, `/guides/logic-pro-garageband-for-beginners`.
- **No indexing requests needed or made** (0 of the daily quota used).
- **Links report (first data):** 1 external link, from facebook.com to `/`, with empty anchor text. It is most likely the studio's own Facebook post, so it's **not counted** as an earned referring domain. Internal links: 505.

### Bing Webmaster Tools
- **Not checked. The Chrome profile is signed out of Bing Webmaster Tools**, and it redirects to the sign-up page. I can't sign in on the owner's behalf. The owner needs to sign in to Bing Webmaster Tools in this Chrome profile, with the account that imported the property on 2026-11-25.
- URL submission: none needed. The highest sitemap `lastmod` is still 2026-11-25, so no URLs are new or changed since the 2026-11-25 submission.

### Manually observed rankings (Firecrawl Google results, top 30, 2026-12-14; not Search Console data)
| # | Search | Location | 2026-11-30 | **2026-12-14** | Notes |
|---|---|---|---|---|---|
| 1 | recording studio Hanover MD | Hanover | #3 (`/`), #8 `/studio`, #22 `/services/recording-session-1-hour` | **#3 (`/`), #9 (`/contact`)** | `/studio` and the 1-hour session page are no longer in the top 30. ARK Recording Studio's Facebook and Instagram are #1–2, Yelp list #4, studiorecord.world Hanover #5, and studiorecord.world's Disco Sundays listing #12 |
| 2 | recording studio near Baltimore | Baltimore | not in top 30 | not in top 30 | Stages, Yelp, Wright Way, BCPL, Orion, Lineup Room |
| 3 | Maryland Recording Studio | Maryland | not in top 30 | not in top 30 | Omega #1, GDA #2, Commodore #9. Search Console shows avg. position 14.8 and 1 click for this query |
| 4 | recording studios Maryland | Maryland | not in top 30 | not in top 30 | Omega, Stages, GDA, HighLife, Wright Way |
| 5 | music recording studio near me | Hanover | not measurable | **not measurable** | Results were again not localized (Maine, CA, AZ) |
| 6 | music mixing services Maryland | Maryland | not in top 30 | not in top 30 | Omega, Stages, SoundBetter, Blue Room |
| 7 | music mastering Maryland | Maryland | not in top 30 | not in top 30 | Blue Room, SoundBetter, Tonal Park |
| 8 | artist development Maryland | Maryland | not in top 30 | **#9 (`/artist-development`)** | New this week. MSAC #1, Artist Development Center (Waldorf) #2/#4 |

**Changes:** "artist development Maryland" went from not in the top 30 to #9. "Recording studio Hanover MD" held #3. `/studio` and the 1-hour session page dropped out of that top 30, and `/contact` appeared at #9. The other 5 measurable searches are unchanged (not in the top 30).

### Technical check (production, 2026-12-14; run from the browser because the workspace can't reach the site)
- **Sitemap:** 44 URLs, all 200 and self-canonical, none with noindex (meta or X-Robots-Tag). Highest `lastmod` 2026-11-25.
- **Internal links:** 44 unique internal paths across all sitemap pages, all 200; **0 broken**.
- **robots.txt:** unchanged.

### Citation found (read-only)
- **studiorecord.world has an unclaimed "Disco Sundays, LLC" listing** (Hanover), with the correct phone (833) 559-7876 and Square booking. Its **website button points to discosundays.com, not marylandrecordingstudio.com**, so it is not a backlink to this site. The owner could claim it at studiorecord.world/list-your-studio and set the website to marylandrecordingstudio.com. That needs the owner's approval, because it means submitting a form.

### Next steps
1. Rewrite the title and meta description of `/guides/mixing-vs-mastering` around "What is mastering? (and how it differs from mixing)". It gets 409 impressions at position 3.5 with 0 clicks. Measure the CTR change over the following 2 weeks.
2. The owner signs in to Bing Webmaster Tools in Chrome so the weekly Bing check can run.
3. The owner decides whether to claim the studiorecord.world listing and point it to the site.
4. Outreach: still 0 sent; 30 messages are waiting for approval.

## 2026-11-30 (Mon): weekly SEO check

### Google Search Console: Performance (last 28 days; data available 2026-11-24 → 2026-11-28)
First real Search Console data since the property was verified on 2026-11-25.

| Metric | Value |
|---|---|
| Clicks | **0** |
| Impressions | **87** |
| Average CTR | 0% |
| Average position | **54** |

**Queries (all 21 with impressions):**
| Query | Impr. | Avg. pos. |
|---|---|---|
| business podcast services maryland | 8 | 34.4 |
| podcast production company maryland | 6 | 30.8 |
| maryland studios | 6 | 54.5 |
| recording studios baltimore md | 5 | 60.0 |
| recording studios in baltimore maryland | 5 | 60.2 |
| how to prepare for a vocal recording session | 5 | 77.8 |
| disco sundays | 2 | 4.5 |
| maryland recording studio | 2 | 5.5 |
| md recording studio | 2 | 56.0 |
| baltimore recording studio | 2 | 67.0 |
| how much does recording in a studio cost | 2 | 81.5 |
| recording studio prices | 2 | 92.5 |
| recording studio prices near me | 1 | 1.0 |
| baltimore music studio | 1 | 52.0 |
| cost of recording studio session | 1 | 54.0 |
| recording studios in baltimore | 1 | 56.0 |
| baltimore recording studios | 1 | 59.0 |
| recording studios baltimore | 1 | 60.0 |
| how much does it cost to rent a recording studio | 1 | 73.0 |
| how much does a studio session cost | 1 | 91.0 |
| recording studio rates | 1 | 99.0 |

Most queries have 1–8 impressions, so their positions will move a lot from week to week. Don't read trends into them yet.

**Pages with impressions:**
| Page | Impr. | Avg. pos. |
|---|---|---|
| /guides/choose-recording-studio-near-baltimore | 23 | 55.5 |
| /services/video-podcasting | 14 | 32.9 |
| / | 11 | 39.0 |
| /guides/prepare-for-recording-session | 11 | 54.5 |
| /recording-studio-cost-maryland | 8 | 83.1 |
| /contact | 8 | 134.4 |
| /services/live-session-performances | 4 | 4.3 |
| /studio | 4 | 5.0 |
| /services/mastering | 3 | 5.7 |
| /book | 3 | 31.0 |
| /about | 2 | 9.0 |
| /faq | 1 | 9.0 |
| /services/voice-over | 1 | 1.0 |
| /radio | 1 | 3.0 |
| /gallery | 1 | 4.0 |
| /services/visit-studio | 1 | 4.0 |
| /hook-starter | 1 | 5.0 |
| /submit-project | 1 | 62.0 |

Takeaways:
- The podcast queries ("business podcast services maryland", "podcast production company maryland") bring the most impressions, through `/services/video-podcasting`. That intent wasn't in the keyword map, so it's a candidate for the next page improvement.
- Baltimore queries surface the Baltimore guide at about position 55–60, not the home page.

### Google Search Console: Page indexing (report last updated 2026-11-26)
- **Indexed: 41. Not indexed: 28.**
- Not-indexed reasons:
  - Alternate page with proper canonical tag: 20. Expected (redirect and duplicate hosts).
  - Not found (404): 3. Legacy URLs: `/es/` (crawled 2026-11-11), `/app/website` and `/app/website/cms` (October). None are linked from the site. 404 is the right answer for them; no action.
  - Excluded by noindex: 1. Legacy Shopify `/services/login_with_shop/authorize?...`. Expected.
  - Discovered, currently not indexed: 3. `/guides/mixing-vs-mastering`, `/services/4-hour-membership-session`, `/services/live-performance-session`. All three now inspect as "URL is on Google" (live URL Inspection today), so the report is out of date.
  - Crawled, currently not indexed: 1. Legacy `/products/live-streaming-broadcasting` (crawled Aug 2025). It now 308-redirects to `/services`.
- **URL Inspection today, all "URL is on Google / Page is indexed":** `/services`, `/guides`, `/guides/release-checklist`, `/guides/logic-pro-garageband-for-beginners`, `/guides/mixing-vs-mastering`, `/guides/choose-recording-studio-near-baltimore`, `/book`, `/faq`, `/contact`, `/services/4-hour-membership-session`, `/services/live-performance-session`.
  - Every key URL from last week's queue, including `/services`, is now on Google.
  - **No indexing requests were needed or made** (0 of about 10/day quota used).
- Search Console Links report: still "Processing data".

### Bing Webmaster Tools
- **Search Performance:** 0 clicks and 0 impressions (data through 2026-11-28). No keyword data.
- **Backlinks for our site:** "No data available".
- **URL submission:** none needed. Every sitemap `lastmod` is on or before 2026-11-25, and all 47 URLs were submitted on 2026-11-25. No new or changed URLs since.

### Manually observed rankings (Firecrawl Google results, top 30, 2026-11-30; not Search Console data)
| # | Search | Location | 2026-11-25 | **2026-11-30** | Notes |
|---|---|---|---|---|---|
| 1 | recording studio Hanover MD | Hanover | not in top 30 | **#3 (`/`), also #8 (`/studio`) and #22 (`/services/recording-session-1-hour`)** | The old vercel.app copy at #7 is gone. Yelp list (incl. Disco Sundays) #1, Linktree #4 |
| 2 | recording studio near Baltimore | Baltimore | not in top 30 | not in top 30 | Peerspace, Yelp, independentradio.fm list, Omega, Stages |
| 3 | Maryland Recording Studio | Maryland | not in top 30 | not in top 30 | Yelp lists dominate. GDA #18, Commodore #21. Search Console shows avg. position 5.5 for this query, from 2 impressions |
| 4 | recording studios Maryland | Maryland | not in top 30 | not in top 30 | Omega #1, Stages #2, Wright Way #3, GDA #7 |
| 5 | music recording studio near me | Hanover | not in top 30 | **not measurable** | The tool returned Brownsville, TX results, so they aren't localized. Use Search Console instead |
| 6 | music mixing services Maryland | Maryland | not in top 30 | not in top 30 | SoundBetter #1, Frederick Recording, GDA #3 |
| 7 | music mastering Maryland | Maryland | not in top 30 | not in top 30 | SoundBetter #1. GDA's "What Is Mastering?" #7 |
| 8 | artist development Maryland | Maryland | not in top 30 | not in top 30 | Still mostly arts grants and jobs. Artist Development Center (Waldorf) #4–5 |

**Change:** one real gain, for "recording studio Hanover MD", from not in the top 30 to #3, with two more pages in the top 30. The other 7 searches are unchanged.

### Technical check (production, 2026-11-30)
- **Sitemap:** all 44 URLs return 200 and are self-canonical. None has a noindex meta tag or X-Robots-Tag.
- **robots.txt:** unchanged (allows all except `/api/`; sitemap referenced).
- **Internal links:** 44 unique internal paths found across all sitemap pages. All return 200; **0 broken**.

### Business info noticed (read-only, not edited)
- Linktree's Google snippet still says "Unlimited Recording Membership **$150/month**". The site and Square say $200. Owner to fix; not touched.

### Next steps
1. Improve `/services/video-podcasting` for the "podcast production / business podcast services Maryland" intent, using real details only. It already draws the most impressions at about position 31–34.
2. Baltimore queries land on the Baltimore guide at about position 55–60. Strengthen the internal links from that guide to `/` and `/book`.
3. Outreach: 30 messages are still waiting for owner approval. 0 sent.

## 2026-11-25 (afternoon): ranking-improvement and authority campaign

### Verified status
- **Search Console Performance:** "Processing data, please check again in a day or so", with **no query data yet** (property verified this morning). Impressions, clicks and queries are not available, so none are reported.
- **Indexing:** before this morning's requests, 6 of the 10 key pages inspected were already "URL is on Google". `/services`, `/guides/mixing-vs-mastering` and `/guides/choose-recording-studio-near-baltimore` were not on Google, and the last two have since been queued. Google's daily request quota was reached; `/services` and the new guides are queued for tomorrow's follow-up (scheduled 2026-11-26 07:00 PT).
- **Bing:** 47 URLs submitted today (the 42 sitemap URLs plus the 5 new or updated pages). Bing Backlinks for our site says "No data available" (site added today).
- **Rankings:** last measured this morning (table above), not in the top 30 for any of the 8 target searches. Not re-measured this afternoon because no recrawl has happened yet; the next measurement is in tomorrow's follow-up.

### Why competitors outrank us (evidence)
1. **They are indexed with history; we were re-indexed today.** The old vercel.app copy still holds the Hanover #7 spot until Google processes the 308 and the noindex.
2. **Authority:** Omega has 163 referring domains and Stages 194 (top ones look spammy). The **beatable** ones are Wright Way (24) and Lineup Room (only 6, including wypr.org and studiorecord.world). Our verified referring domains: **0**.
3. **Exact-match titles and informational pages:** GDA ("Recording Studio in Maryland" title plus "What Is Mastering?"). We now have equivalent or deeper guides.
4. **Directory presence:** Yelp, Thumbtack, SoundBetter and Peerspace take many result slots. We appear only through the existing Yelp listing.

### Work completed this session (deployed and verified in production)
- **2 new link-worthy resources:** `/guides/release-checklist` (printable, save as PDF) and `/guides/logic-pro-garageband-for-beginners`. Logic Pro pricing was verified on Apple's App Store: Mac $199.99; iPad $4.99/mo or $49/yr. Both return 200 with correct titles, are linked from `/guides`, `/release-planner` and `/artist-development`, and were submitted to Bing.
- **Maryland relevance without fake locations:** the service area in the business details (`areaServed`) now includes Howard County and Maryland, and every service page uses the full list instead of just "Hanover, Maryland". No location pages were created.
- **Sitemap:** 44 URLs. Internal-link crawl: 0 broken links. Tests pass.
- **Backlink campaign files:**
  - `docs/backlink-prospects.csv`: **104 real prospects** (30 high priority), every one found via web search and checked.
  - `docs/outreach-messages.md`: **30 personalized messages**, **0 sent**, waiting for owner approval and a sending account.
  - `docs/backlink-acquisition-log.md`: baseline (**0 verified referring domains**), competitor gap analysis from Bing data, and **20 competitor-derived opportunities**.

### Ongoing ranking-improvement plan
| Cadence | Action |
|---|---|
| Daily, until all are indexed | Search Console URL inspection and requests (quota of about 10/day): `/services`, `/guides`, `/guides/release-checklist`, `/guides/logic-pro-garageband-for-beginners`, `/book`, `/faq`, `/contact`, then the service pages |
| Weekly (Monday) | Record the 8 target searches (Google, manual observation) plus Search Console queries, impressions and positions once available; check Bing rankings and backlinks; run the outreach batch from the acquisition log |
| Weekly | Check new referring domains (Bing Backlinks, Search Console Links) and verify each acquired link |
| Monthly | Lighthouse and broken-link audit, refresh prices and facts, improve one page per the top Search Console queries |
| Next content (when the data supports it) | Expand pages Search Console shows impressions for; no thin pages |

## 2026-11-25: SEO recovery campaign

### Search Console (actual data source; property owner seunakinloye01@gmail.com)
- **Property:** URL-prefix `https://www.marylandrecordingstudio.com/`, **verified 2026-11-25** with the HTML meta tag. The tag is permanent and lives in `site.config.json` → `googleSiteVerification`.
  - A Domain property wasn't possible: the domain's DNS is at GoDaddy (ns53/ns54.domaincontrol.com), and I have no access there. To add it later, put a Google TXT record in GoDaddy DNS.
- **Sitemap:** `sitemap.xml` submitted 2026-11-25. Status **Success**, 42 pages discovered.
- **URL inspection (2026-11-25):**
  - `/`: URL is on Google, page indexed, HTTPS. **Indexing requested** (priority crawl queue).
  - `/artist-development`: URL is on Google, page indexed. **Indexing requested.**
  - Indexing requested 2026-11-25, each confirmed with "URL was added to a priority crawl queue":
    - Already on Google: `/services/mixing`, `/services/mastering`, `/recording-studio-cost-maryland`, `/studio`, `/guides/prepare-for-recording-session`.
    - Not yet on Google (new pages): `/guides/choose-recording-studio-near-baltimore`, `/guides/mixing-vs-mastering`.
  - `/services`: **URL is not on Google** (no last crawl). The request hit Google's daily quota ("Quota Exceeded"), so retry on 2026-11-26. The page is in the submitted sitemap, so Google can find it there meanwhile.
  - Running total: **9 pages queued for priority crawl** (/, /artist-development and the 7 above).
- Performance and Indexing reports say "Processing data", as expected for a property verified today. There are no impressions or clicks figures yet.

- **Users:** ohitsdiscosundays@gmail.com added as an **Owner** on 2026-11-25, with the owner's approval.
- **Follow-up:** a reminder is scheduled for 2026-11-26 07:00 PT to request indexing for `/services`, `/guides` and others once the daily quota resets.

### Manually observed rankings (Firecrawl Google results, top 30, 2026-11-25; not Search Console data)
| # | Search | Location | www.marylandrecordingstudio.com | Notes |
|---|---|---|---|---|
| 1 | recording studio Hanover MD | Hanover | not in top 30 | **#7 is the old vercel.app copy** (now 308 + noindex, waiting for recrawl). Linktree #5, Yelp list incl. Disco Sundays #3 |
| 2 | recording studio near Baltimore | Baltimore | not in top 30 | Stages Music Arts, BCPL, Wright Way, Lineup Room lead |
| 3 | Maryland Recording Studio | Maryland | not in top 30 | Omega #1, **GDA Productions (Millersville, near Hanover) #2**, Commodore uses the phrase in its title |
| 4 | recording studios Maryland | Maryland | not in top 30 | Omega, Stages, Wright Way |
| 5 | music recording studio near me | Hanover | not in top 30 | Results not localized in this tool; use Search Console and the Maps pack instead |
| 6 | music mixing services Maryland | Maryland | not in top 30 | SoundBetter and Thumbtack directories rank high |
| 7 | music mastering Maryland | Maryland | not in top 30 | GDA ranks with an informational page, "What Is Mastering?" |
| 8 | artist development Maryland | Maryland | not in top 30 | **Weak competition:** results are visual-arts grants, with no music studio in the top 30 |

### Competitor observations
- **GDA Productions (Millersville):** the closest geographic competitor. Wins with "Recording Studio in Maryland" in its title plus informational pages ("What Is Mastering?"). The new mixing vs mastering guide answers the same intent more completely, with prices and file specs.
- **Omega (Rockville):** the strongest authority (multi-studio plus an engineering school). Hard to beat statewide; the realistic local wins are Hanover, Anne Arundel and "near Baltimore".
- **Directories** (Yelp, Thumbtack, SoundBetter, Peerspace) take many Maryland results. Being listed on them, with consistent details, is a legitimate way to appear.
- **"artist development Maryland"** has no music competitor, so `/artist-development` is the best near-term opportunity once Google recrawls it.

### Keyword-to-page map (one destination per intent)
| Intent | Page |
|---|---|
| recording studio Hanover MD / Maryland Recording Studio / recording studios Maryland | `/` (title: "Recording Studio in Hanover, MD near Baltimore") |
| recording studio near Baltimore (commercial) | `/` ; informational: `/guides/choose-recording-studio-near-baltimore` |
| music mixing services Maryland | `/services/mixing` (title now "Music Mixing Services in Maryland (Hanover, MD)") |
| music mastering Maryland | `/services/mastering` (title now "Music Mastering in Maryland (Hanover, MD)") |
| mixing vs mastering (informational) | `/guides/mixing-vs-mastering` (links to both service pages) |
| artist development Maryland | `/artist-development` |
| recording studio cost/prices Maryland | `/recording-studio-cost-maryland` |
| prepare for recording session / vocal prep | `/guides/prepare-for-recording-session` |
| recording studio membership | `/services/unlimited-membership` (title now "Unlimited Recording Studio Membership in Maryland") |
| release planning | `/release-planner` |

### Technical fixes, deployed and verified in production on 2026-11-25
- **Official phone +1 (833) 559-7876 everywhere** on the site:
  - `site.config.json`, contact page, contact form errors, FAQ, AI handoff default, and the live AI settings row in Supabase.
  - Every page now carries `tel:`/`sms:` `+18335597876`, and the schema telephone is `+18335597876`.
  - Production scan of all 42 sitemap URLs: no 443/410 numbers anywhere.
- **Sitemap:**
  - All 42 URLs return 200 and are self-canonical; the XML is valid and has no vercel.app references.
  - `lastmod` now uses each page's real last change (from git history, falling back to `content/lastmod.json`).
  - The image sitemap namespace is ready, but there are no first-party photos (`/assets/photos` is empty), so there are no image entries. Video isn't justified either: the videos are YouTube embeds loaded by script.
- **robots.txt:** allows all except `/api/` and references `https://www.marylandrecordingstudio.com/sitemap.xml`.
- **Redirects, all single-hop 308:**
  - vercel.app, apex and http go to `https://www.`; a trailing slash goes to the page without it.
  - Legacy Shopify paths: `/products/*` and `/collections/*` → `/services`; `/pages/contact|about|services|gallery|projects|remote-mixing|faq` → the matching page; `/blogs/*` and `/policies/*` → discosundays.com; `/cart` → `/book`; `/account` → `/members`.
- **The `*.vercel.app` host sends `X-Robots-Tag: noindex`**, so the old copy drops out of Google.
- **New content:** `/guides` hub plus 3 guides (session prep, mixing vs mastering, choosing a studio near Baltimore), each with Article and BreadcrumbList schema.
  - Each guide links to the matching service; service pages link back to their guide.
  - "Artist guides" added to the Explore menu and footer.
- **Fact check:** the Peerspace Baltimore average was re-verified at **$69/hr** (it was $71 earlier) and updated on the pricing guide.
- **IndexNow:** all URLs resubmitted earlier (HTTP 200). Bing Webmaster Tools isn't connected yet; it can import the verified Search Console property in one click.

### Business information audit (read-only)
- **Google Business Profile** (read-only, not edited): shows (833) 559-7876, which **matches** the site now.
- **Linktree:** shows no phone number. It lists the Unlimited membership at **$150/month** versus $200 on Square and the site. This is the owner's to fix; I didn't touch it.
- **Yelp:** a "Disco Sundays" listing appears in the Hanover results. Its phone wasn't checked because Yelp needs the browser.

### Backlink and digital PR opportunities (legitimate, owner action)
1. Directory listings with consistent name, address and phone, claimed by the owner: Yelp (exists), Apple Business Connect, Bing Places (can import from Google), Thumbtack, SoundBetter, EngineEars, StudioRecord.world (lists 170 MD studios), Peerspace.
2. Features on artists who recorded here, with their permission, such as Jason Geise's "Houston 2 El Paso" EP.
3. Baltimore music outlets and community groups that compile studio lists (for example independentradio.fm's Baltimore studio list).

### Next steps
1. On 2026-11-26, request indexing for `/services` and `/guides` (daily quota), then `/book`, `/faq` and `/contact`.
2. ~~Bing Webmaster Tools~~: done on 2026-11-25. The property was imported from Google Search Console, so it's verified and the sitemap came with it. **All 42 sitemap URLs were submitted** through URL Submission ("Success: 42 URLs submitted successfully"; quota 100/day).
3. Re-check this table weekly, and record Search Console impressions and positions once its data appears (about 2 to 3 days).

## Ranking check (2026-11-24, Google results via public search, top 20)
| Search | Location | Where we appear |
|---|---|---|
| recording studio Hanover MD | Hanover | #7, but as the old **marylandrecordingstudio.vercel.app** copy (now 308-redirects to www). Linktree is #5, Yelp list (includes Disco Sundays) #3 |
| recording studio near Baltimore | Baltimore | not in top 20 |
| Maryland Recording Studio | Maryland | not in top 20 (competitors with "Maryland Recording Studio" in their titles rank) |
| site:marylandrecordingstudio.com | — | 16 www pages indexed; home snippet is still the OLD description; 1 old Shopify product URL (now 308) |

Notes: discosundays.com (Shopify) does not link to marylandrecordingstudio.com. The Google listing's website field points to linktr.ee/discosundays (owner decision; listing not touched). IndexNow resubmitted 38 URLs (HTTP 200).

## Completed
| Date | Change | Why |
|---|---|---|
| 2026-11-24 | All 21 written Google reviews (verbatim, unfiltered, newest first, linked to the Google listing) rendered in the HTML of /, /services, /studio and /artist-development | Trust signals and fresh, unique on-page text for local intent. No review rich-snippet markup is used, because Google treats a business's own LocalBusiness reviews as self-serving |
| 2026-11-24 | Removed the home-page layout shift; fixed the language toggle's accessible name; `/api/reviews` and `/api/availability` return 200 when not configured | Core Web Vitals (CLS) and an error-free console |
| 2026-11-23 | New page /recording-studio-cost-maryland: real prices, sample budgets, estimator, FAQ, cited Peerspace market average | Targets "recording studio cost / prices Maryland / Baltimore" searches; Article and FAQPage schema |
| 2026-11-23 | Home title changed to "Recording Studio in Hanover, MD near Baltimore", with a new description | Puts primary local intent in the title |
| 2026-11-23 | WebSite schema on home. LocalBusiness schema gains streetAddress, geo, hasMap, parentOrganization (Disco Sundays) and sameAs (Google cid) | Entity consistency with the existing Google listing, read-only |
| 2026-11-23 | Canonical host is www. vercel.app and apex hosts redirect 308 to www | Avoids duplicate hosts |
| 2026-11-23 | Legacy Shopify paths `/products/*` and `/collections/*` redirect to /services; `/pages/*` and `/s/*` redirect to / | Recovers old indexed URLs |
| 2026-11-23 | IndexNow key and submission (HTTP 202) | Faster discovery on Bing and Yandex |
| 2026-11-23 | Descriptions written for thin member and AD session pages | Unique snippets |
| 2026-11-22 | /artist-development page with Service, FAQPage and BreadcrumbList schema; added to the nav; internal links from services, home and the pricing guide | New commercial page for "artist development Maryland" |
| 2026-11-22 | Free tools (release planner, hook starter, mix comparison, demo feedback) linked from the Explore menu and footer | Useful link-worthy assets; internal linking |

## Blocked: needs the owner
1. ~~Google Search Console~~: URL-prefix property verified and sitemap submitted on 2026-11-25. Still open: a Domain property via a GoDaddy TXT record. Original note: Verify the domain property with a DNS TXT record at the domain registrar, then add the person doing SEO as a user. This doesn't touch the Business Profile. Without it there is no data on impressions or queries.
2. ~~Phone (NAP) consistency~~: resolved on 2026-11-25. The site uses +1 (833) 559-7876, matching the Google listing.
3. **Bing Webmaster Tools.** Can be imported from Search Console once that is verified.
4. **Artist media permissions** (LeekOnnaComeUp, Lor Maud, Scuddle, Nana's video) for the AD spotlights and video SEO.

## Next priorities (in order)
1. Once Search Console is live: submit the sitemap, record baseline queries, and fix any coverage or indexing errors.
2. Service pages: add an "a session looks like…" section with real details only (equipment, process), each page answering one distinct question.
3. Citations: check that consistent NAP listings exist on Yelp, Apple Business Connect, Bing Places and music directories. Only claim listings the owner approves; do not create duplicates.
4. Digital PR: local Baltimore and Maryland music outlets, and features on artists the studio has worked with (with their permission).
5. Earn reviews through the honest post-session invite, once email is configured.
6. Each month: Lighthouse on the top pages, check for broken links, and review the Search Console query report for new page opportunities.
