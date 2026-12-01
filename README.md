# LLD prep (TypeScript)

Low-Level Design practice for SDE-2 interviews. Everything written in the daily sessions lives here and is pushed to git at the end of each session.

## Layout

| Folder | What goes in it |
| --- | --- |
| `phase-0-oop/` | OOP foundations: classes, encapsulation, interfaces, inheritance vs composition |
| `phase-1-solid/` | One principle per day, with code |
| `phase-2-patterns/` | Strategy, Factory, Observer, Singleton, Builder, Adapter, Decorator, State |
| `phase-3-problems/` | Parking Lot, Splitwise, BookMyShow, LRU Cache, Elevator, Vending Machine, Library Management |

Each day gets its own folder (for example `phase-0-oop/day-01-classes/`) holding the code I wrote and a short `notes.md` (what I learned, what I got wrong, interview card).

## Run a file

```
npx tsx phase-0-oop/day-01-classes/complaint.ts
```

## Daily routine

1. Write code in today's folder.
2. Fill in `notes.md` for the day.
3. `git add -A && git commit -m "Day N: <topic>" && git push`
