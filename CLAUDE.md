# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

AI News Finder is a TypeScript pipeline that aggregates AI-related articles from RSS feeds, classifies them by importance, and generates a Chinese-language Markdown daily report. It targets Chinese-speaking users — all console output and report text use Chinese.

## Commands

- **Run pipeline (one-shot):** `npm start` — executes `tsx src/cli/index.ts`
- **Run scheduler (cron):** `npm run schedule` — daily at 09:00 Asia/Shanghai via node-cron
- **Build (type-check):** `npm run build` — runs `tsc`, outputs to `./dist`
- **No test suite configured** — `npm test` is a placeholder that exits with error

All source is executed directly via `tsx` (no build step needed for running).

## Architecture

The pipeline runs 7 sequential steps orchestrated in `src/cli/index.ts`:

```
RSS Feeds → Fetch → Filter/Dedup → Classify → Ratio Control → Generate Markdown → Write File → Cleanup
```

### Module Responsibilities

| Module | Purpose |
|---|---|
| `src/fetchers/` | Fetch RSS feeds via `rss-parser`. `BaseFetcher` (abstract) handles HTTP/retry/timeout; `RSSFetcher` implements parsing. Fetches run concurrently via `Promise.allSettled`. |
| `src/filters/` | Filters articles to yesterday's window (not "last 24h"), deduplicates by article ID (MD5 of title+link), sorts newest-first. |
| `src/classifiers/` | `KeywordClassifier` scores articles against weighted keyword dictionaries → `news`/`source`/`context`. `RatioController` post-processes to cap `news`+`source` at 20% of total, downgrading excess to `context`. |
| `src/generators/` | `MarkdownGenerator` builds the full report. `SummaryGenerator` produces one-line summaries. `FileWriter` writes to `./output` and cleans up files older than 7 days. |
| `src/translators/` | Translation subsystem (Google, local/libre, hybrid with cache+fallback). **Fully implemented but not yet wired into the pipeline.** |
| `src/scheduler/` | `node-cron` wrapper running the pipeline daily. |
| `src/core/` | Shared types (`Article`, `ClassificationResult`, `RSSFeedItem`), keyword dictionaries with weights, and utility functions (string hashing, date parsing). |
| `config/` | `DEFAULT_CONFIG` with RSS sources, thresholds, output settings. **Note: config is defined but not imported by the CLI — values are hardcoded in the pipeline code.** |

### Key Design Decisions

- **Classification threshold** is 0.1 (hardcoded in `src/core/constants/keywords.ts`), not the 0.3 in config.
- **RSS sources** are hardcoded in `src/fetchers/rss-fetcher.ts` (3 English: TechCrunch AI, The Verge AI, Hacker News). The config defines 6 sources (including 3 Chinese) but these are not used.
- **`ArticleSource` type** is a union of only the 3 English source names — must be extended when adding sources.
- **Ratio enforcement** downgrades lower-confidence articles to `context` rather than dropping them, preserving `originalCategory` and setting `downgraded: true`.
- **Immutable data transforms** — filters and classifiers return new arrays/objects, not mutations.

## Output

Reports are written to `./output/ai-news-YYYY-MM-DD.md`. Files older than 7 days are automatically cleaned up.
