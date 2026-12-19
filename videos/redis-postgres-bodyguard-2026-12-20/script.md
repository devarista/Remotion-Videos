# Redis vs. Postgres: Why Your Database Needs a Bodyguard

Delay 1 archetype: metaphor-seed

## 1 · Hook
Postgres defaults to 100 connections. One Redis handles over 100,000 operations a second.

## 2 · Delay 1
Every vault needs a bodyguard at the door. The vault remembers. The bodyguard handles the crowd.

## 3 · Delay 2
RDB snapshots can lose minutes. AOF everysec can lose a second. Redis's docs say run both for Postgres-level safety.

## 4 · Rehook
If Redis dies, every request hits Postgres at once. That's a stampede.

## 5 · Answer
Postgres is the vault. Redis is the bodyguard at the door, serving hot reads from RAM in microseconds so Postgres only sees writes and misses. Vault keeps the truth. Bodyguard brings the speed.

## 6 · Payoff
Sessions and hot reads go in Redis. Orders and money stay in Postgres. Protect the vault. Jitter your TTLs. Let one request rebuild a missing key while the rest wait.

## 7 · Closing
What do you think? Is Redis a bodyguard, or a real database?

---

- **Archetype roll:** metaphor-seed — roll 8/11 (index 7) from seed `redis-postgres-bodyguard-2026-12-20`; skipped: none (bootstrap recent: myth-bust-wrong-stamp, concrete-cameo).
- **Word count:** 135 spoken words (Hook 13 · Delay 1 16 · Delay 2 19 · Rehook 12 · Answer 33 · Payoff 30 · Closing 12).
- **Estimated duration:** ≈ 47–47.5 s at +15% edge-tts pace (target 40–48 s; hard cap 50.0 s). Actual duration recorded from `src/timeline.json` after VO generation.
- **Humanizer:** applied to Delay 1 → Closing; Hook left verbatim; technical terms kept (RDB, AOF, everysec, Postgres-level, Redis, Postgres, TTLs).

## Pause / marker table (30 fps)

| Marker | Beat | Position | Duration | Frames @ 30 fps |
|---|---|---|---|---|
| `[[pause: 250ms]]` | Hook | after "…100 connections." | 250 ms | ≈ 8 f (7.5 f) |
| `[[pause: 200ms]]` | Rehook | after "…at once." | 200 ms | 6 f |

Other markers (`Delay 1 archetype:`, sound-keyword notes) are production notes only and are never spoken.
