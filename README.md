# Workout planner

A workout app for your phone: it plans your training around your goals and the equipment at each place you train, schedules it, and tracks your sets, weights and body measurements. It works offline.

Your training data is stored in the browser on your own device, never in this repository. Two features go online, and only after you add your own key or token in the app: asking Claude for workouts, and syncing between devices through a private GitHub repository of your own.

## Put it on your phone
1. Open the app's address (Settings › Pages in this repository shows it).
2. iPhone: open it in Safari, tap Share, then **Add to Home Screen**. Android: open it in Chrome, tap the menu, then **Add to Home screen**.
3. Always open it from that icon, because the browser and the icon keep separate data on an iPhone.

Save a backup from the app's settings now and then: deleting the app from your phone deletes its data.

## Change it
`src/` holds the app and `standalone-extra/` the icons, the offline worker and the Claude library. Run `python3 build.py` to rebuild `docs/`, which is what GitHub Pages serves.

`task-hub/` describes the weekly training file that a task manager can import and send back.

## Licences
The Archivo font (`archivo-LICENSE.txt`) and the Anthropic library (`anthropic-LICENSE.txt`) keep their own licences, in `docs/`.
