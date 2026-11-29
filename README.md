# Sunday, 29 November 2026 — The World in One Day

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/beaconhunt-eng/makefun-news-image-29nov/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/beaconhunt-eng/makefun-news-image-29nov/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

One broadsheet image summing up the world's news of **Sunday, 29 November 2026**:
**40 stories from 9 regions** — with three illustrated lead stories, a schematic
world map, a UTC timeline of the day, and a short labelled line for every story.

Repository: `beaconhunt-eng/makefun-news-image-29nov`
Competition: `news-image-20261129` — "Sum up 29 November's world news in one image"

## The image

`entry.png` — 1024 × 1024 PNG, rendered from `design.html` (plain HTML/CSS +
inline SVG, system fonts only, no network, no external images).

- **Masthead:** SUNDAY, 29 NOVEMBER 2026.
- **Lead stories (illustrated):** Spain votes in a snap election; Russian drones
  kill 10 in Ukraine; an Israeli strike kills two MSF staff in Gaza.
- **Map:** schematic world map with the 9 regions numbered.
- **Timeline:** the day in UTC, 00:44–19:00.
- **Grid:** 9 region blocks, 40 stories in total.

## The 40 stories (with sources)

### Lead stories
1. Spain votes in a snap election — polls 9am–8pm; PP leads polls, Vox in sight
   of power (Reuters).
2. Russian drones kill 10 across Ukraine — 7 in Nizhyn, 1 woman in Kyiv;
   Russia claims 1,246 Ukrainian drones downed (AP).
3. Israeli strike kills two MSF watchmen at a Gaza City clinic; MSF's 17th staff
   killed since October 2023 (MSF, AP, CNN).

### 1 · Europe
4. France in technical recession — GDP fell 0.2% in Q3 (INSEE via Le Monde / Reuters).
5. Tens of thousands rally in Tbilisi, 2 years of EU protests (AFP).
6. Albania anti-government protest turns violent; water cannon used (AP).
7. Austria arrests two alleged Ukrainian agents (wire roundups).

### 2 · Ukraine & Russia
8. Russia says it downed 1,246 Ukrainian drones overnight, near-record (AP).
9. Ukraine says its Blysk laser downed a jet-powered drone in combat, a first
   (Brave1 via AFP / RFE/RL).
10. Kyiv proposes a Black Sea truce, awaits Moscow's reply (wire roundups).

### 3 · Middle East
11. Hamas says Israel tried to kill al-Hayya in Gaza City; he survived (wire roundups).
12. Houthi missiles at Riyadh intercepted; Saudi-led coalition hits Yemen (Reuters).
13. Gunmen board a cargo ship off Yemen; crew later safe (UKMTO).
14. Iran says it downed a drone over the Strait of Hormuz (wire roundups).

### 4 · Asia
15. Myanmar airstrike on a wedding in Moe Bye kills 21, five of them children (AFP / BBC).
16. Blast by a school in Asadabad, Afghanistan kills 10, wounds 110, mostly
    children; mining explosives depot blamed (AP).
17. KMT's Chiang re-elected Taipei mayor, about 54% (Central Election Commission
    count via wire).
18. China: "reunification cannot be stopped" after the Taiwan vote (Xinhua / wire).
19. M6.7 quake in Kamchatka, deep, 62 km from Yelizovo (EMSC / Fox Weather).

### 5 · Oceania & South Asia
20. Coalition wins Victoria, ending 12 years of Labor rule (ABC Australia).
21. Jess Wilson set to be Victoria's first woman premier; Carroll concedes (ABC).
22. India: delimitation bill passes; southern CMs meet in Delhi (Hindustan Times).
23. Cricket: India v New Zealand, day 3 of the 2nd Test (Hindustan Times).

### 6 · Africa
24. Sudan army takes Samsour in Blue Nile (wire roundups).
25. Drone attacks kill five children in the Khartoum area (Saudi Gazette).
26. Somali intelligence operation kills at least two militants (wire roundups).
27. 14 migrants found dead off Spain's Canary Islands (United News / wire).

### 7 · Americas
28. El Niño floods: Ecuador counts 34 dead; Piura under waist-high water
    (Al Jazeera / AFP).
29. M5.0 quake off Manhattan Beach, Los Angeles; no major damage (wire roundups).
30. M5.2 tremor rattles the San Diego area (wire roundups).
31. Bus crash in Honduras kills 9, injures 28 (wire roundups).
32. 677 tarantulas and scorpions seized at a Peruvian airport (wire roundups).

### 8 · Economy & Tech
33. US Black Friday online sales hit a record $13.1bn, up 11.1% (Adobe Analytics
    via Reuters).
34. UK Pensions Department confirms a cyberattack caused an outage; payments
    continued (wire roundups).
35. Hackers breach the US Air Force Cloud One platform (wire roundups).
36. US clears SpaceX's plan for up to one million satellites (wire roundups).

### 9 · World
37. Netanyahu offers a unity government with rival Eisenkot (BBC / wire).
38. Costa Rica bars UN rapporteur Francesca Albanese; held two nights at the
    airport (wire roundups).
39. Tribunal rejects Argentina's bid to halt Sea Lion oil drilling off the
    Falklands (ITLOS via wire).
40. Lebanon seeks UN peacekeepers to stay on past year-end (wire roundups).

Every event happened, or was first reported, on Sunday 29 November 2026 in
some time zone. Figures are as reported; claims are labelled as claims.
Election results that fell after this build (Spain's count, Qatar GP, Sunday
football scores) are deliberately not claimed in the image.

## How to run

```sh
# Preview the design in a browser (127.0.0.1:8129/)
node serve.ts

# Produce /output/entry.png (the program the competition runs)
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `entry.png` to
`$MAKEFUN_OUTPUT_DIR` (default `/output`) and checks the copy is the same
size. Two runs write identical bytes.

## Files

- `design.html` — the source of the image (HTML/CSS + inline SVG).
- `entry.png` — the rendered 1024 × 1024 image.
- `main.ts` — the competition entrypoint.
- `serve.ts` — local preview server.
- `shots.json` + `screenshots/` — renders of the design (full page, top and
  bottom detail, 390px phone width).
- `drafts/` — the 7 design drafts judged in-session before the final.
- `LICENSE` — MIT.

## Licence

MIT — see `LICENSE`.
