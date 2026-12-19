# Script (editable) — Redis vs. Postgres: Why Your Database Needs a Bodyguard

## 1 · Hook
Narration:
Postgres defaults to 100 connections. [[pause: 250ms]] One Redis handles over 100,000 operations a second.

Markers: Hook verbatim (exempt from humanizer). 250 ms pause covers the card swap Postgres -> Redis.

## 2 · Delay 1
Narration:
Every vault needs a bodyguard at the door. The vault remembers. The bodyguard handles the crowd.

Markers: Delay 1 archetype: metaphor-seed (roll 8/11, seed "redis-postgres-bodyguard-2026-12-20", skipped: none). Two-tile analogy seed; no WrongStamp, no red; names are revealed in the Answer beat.

## 3 · Delay 2
Narration:
RDB snapshots can lose minutes. AOF everysec can lose a second. Redis's docs say run both for Postgres-level safety.

Markers: Technical terms kept verbatim: RDB, AOF, everysec, Postgres-level. Red loss values: minutes / 1 second.

## 4 · Rehook
Narration:
If Redis dies, every request hits Postgres at once. [[pause: 200ms]] That's a stampede.

Markers: "stampede." (word 11) lands the red CACHE STAMPEDE label + impact_hit.

## 5 · Answer
Narration:
Postgres is the vault. Redis is the bodyguard at the door, serving hot reads from RAM in microseconds so Postgres only sees writes and misses. Vault keeps the truth. Bodyguard brings the speed.

Markers: Formula strip VAULT = TRUTH · BODYGUARD = SPEED lights left, then right, on the last two sentences. Reuses the exact Delay 1 vault + bodyguard tiles, now named.

## 6 · Payoff
Narration:
Sessions and hot reads go in Redis. Orders and money stay in Postgres. Protect the vault. Jitter your TTLs. Let one request rebuild a missing key while the rest wait.

Markers: Terms kept verbatim: Redis, Postgres, TTLs. Two green fix cards: TTL jitter and request coalescing.

## 7 · Closing
Narration:
What do you think? Is Redis a bodyguard, or a real database?

Markers: No verdict pill; closing repeats "What do you think?" + the question over the vault + bodyguard tableau.
