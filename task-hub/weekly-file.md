# Weekly training file: import and export for Task Hub

The workout app saves one JSON file a week, named like `training-2026-W52.json`. It holds one task for each workout: last week's results and the coming week's plan. Task Hub imports it. Every few weeks Task Hub exports the same tasks, and the workout app reads them to compare weeks and suggest changes.

See `sample-weekly-file.json` for a full example with made-up numbers.

## What Task Hub has to do

1. **Import:** add an "Import training file" button that accepts a `.json` file. Refuse it unless `format` is `"weekly-training"` and `version` is `1`.
2. **Match on `id`:** if a task with that `id` exists, update it. Otherwise create it. Importing the same file twice must not create duplicates.
3. **Keep the user's own input:** never overwrite `comment`. If the user already ticked a task in Task Hub and the file still says `todo`, leave it ticked.
4. **Remove tasks that no longer apply:** the file is complete for `tasksFrom` to `tasksTo`. Delete a training task whose `id` holds a week in that range (see below) and that is not in the file, but only if it is still open and has no comment.
5. **Export:** add an "Export training tasks" button, with a choice of period, that saves `{ "tasks": [...] }` in the same shape. The workout app also accepts the original files.

## Top level

| Field | Type | Meaning |
|---|---|---|
| `app` | string | Always `"workout-planner"` |
| `format` | string | Always `"weekly-training"` |
| `version` | number | `1`. It goes up if a change would break the import |
| `week` | string | ISO week of the results, such as `"2026-W52"` |
| `from`, `to` | date | Monday and Sunday of the results week |
| `tasksFrom`, `tasksTo` | date | The two weeks that `tasks` covers |
| `created` | date and time | When the file was made, in UTC |
| `weightUnit` | `"kg"` or `"lb"` | Unit of every weight in the file |
| `summary` | object | `done`, `planned`, `minutes`, `sets`, `lifted`, `bodyWeight` (only if saved that week) and `newBests` |
| `tasks` | list | One item for each workout or activity |

Dates are written as `YYYY-MM-DD`, in local time.

## A task

| Field | Type | Meaning | Send back? |
|---|---|---|---|
| `id` | string | Fixed key. Never change it | **Required** |
| `title` | string | Name of the workout | Yes |
| `status` | string | `"todo"`, `"done"` or `"missed"` | **Required** |
| `due` | date | The planned day, or the day it was done | Yes |
| `completed` | date or `null` | The day it was done | Optional |
| `minutes` | number | Real length if done, else the estimate | Yes |
| `kind` | string | `"workout"`, or `"activity"` for a walk, run and so on | Yes |
| `place` | string | Such as `"Gym"`. May be missing | Optional |
| `effort` | number | 1 to 10. Only on done tasks | Optional |
| `km` | number | Distance. Only on some activities | Optional |
| `notes` | string | Readable summary, one exercise on each line | Optional |
| `exercises` | list | Details for each exercise | Yes, unchanged |
| `comment` | string | Empty in the file. For the user's own remarks in Task Hub | Yes |

The `id` looks like `wk-2026-12-28-abc123-1`. The date is the Monday of the week.

## An exercise

Every exercise has `id`, `name` and `muscle`. It may have a `reason`: text that says why it went differently, such as `"Shoulder pain"`. The same text is in `notes`. A done task also has `sets`:

```json
{ "weight": 60, "reps": 8 }
```

- `weight` is missing for bodyweight sets.
- `seconds` replaces `reps` for timed exercises.
- `type` is only there for a `"warmup"` or `"drop"` set.

An open or missed task has `plan` instead:

```json
{ "sets": 3, "low": 8, "high": 12, "unit": "reps", "weight": 60, "rest": 90 }
```

`unit` is `"reps"` or `"seconds"`, `weight` may be missing, and `rest` is in seconds.

## What the workout app does with the file that comes back

- It compares workouts done, minutes and strength across the weeks.
- It shows every `comment`, and can pass them to Claude when you ask for a new plan.
- A task ticked in Task Hub but not logged in the workout app is listed separately and not counted as done, because it has no sets or weights.
- It suggests changes. Nothing in the plan changes until you accept.

## TypeScript types

```ts
type WeeklyFile = {
  app: "workout-planner"; format: "weekly-training"; version: 1;
  week: string; from: string; to: string; tasksFrom: string; tasksTo: string;
  created: string; weightUnit: "kg" | "lb";
  summary: { done: number; planned: number; minutes: number; sets: number; lifted: number; bodyWeight?: number;
    newBests: { id: string; name: string; weight: number; reps: number }[] };
  tasks: TrainingTask[];
};
type TrainingTask = {
  id: string; title: string; status: "todo" | "done" | "missed";
  due: string; completed: string | null; minutes: number;
  kind: "workout" | "activity"; place?: string; effort?: number; km?: number;
  notes: string; comment: string; exercises: Exercise[];
};
type Exercise = {
  id: string; name: string; muscle: string; reason?: string;
  sets?: { weight?: number; reps?: number; seconds?: number; type?: "warmup" | "drop" }[];
  plan?: { sets: number; low: number; high: number; unit: "reps" | "seconds"; weight?: number; rest: number };
};
```
