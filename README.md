# Whiskey Papi — Phase 1 (v1.4.1)

Personal whiskey tasting journal and content planner that installs on your iPhone or iPad Pro like an app. Everything (entries, photos, field notes, calendar, ideas and strategy) is saved on the device itself. It works offline, which helps at distilleries and in rickhouses with no signal.

One app, one link: the layout adapts to the screen it's on.

## v1.4.1: edit your ideas

- **Plan → Ideas** has an **Edit** button on every idea, including the ones that came with the app. Change the title, pillar, format, hook or notes, then **Save**.
- If you leave with unsaved changes, the app asks first.
- A post already scheduled from an idea is its own copy. Edit that one in **Plan → Calendar**.
- Nothing on your calendar moves.

## v1.4.0: Whiskey Papi, with YouTube on Wednesdays and Fridays

- The app is now called **Whiskey Papi**. The repository, web address, saved journal and backups are unchanged. Don't delete the app from your Home Screen to get the new name there: deleting it can erase everything saved on the device.
- Two long YouTube videos a week: **Wednesday 3 pm** (produced) and **Friday 3 pm** (loose, low-edit). The trailer Reel moves to Wednesday 7 pm and the Learning Journey Reel to Thursday 6:30 pm. St. Patrick's week keeps its video on Tue Mar 16.
- The channel intro posts **Wed Jan 6**. The first Friday video is Evan Williams Bottled-in-Bond on **Jan 8**.
- New titles for Laphroaig, Catoctin Creek and the 291 Reel. Work you'd saved on those posts moves with them.
- **Icons fixed:** upload the `icons` folder. The app looks for its icons there, and without them it can't work offline or offer updates.
- Updates straight from any version since v1.2, so earlier updates can be skipped.

## v1.3.5: YouTube intro video opens the channel

- The Thu Jan 7 YouTube video and its trailer Reel are now the channel intro, filmed Wed Dec 30. The Buffalo Trace review moves to the idea bank.
- Updates straight from any version since v1.2, so earlier updates can be skipped.

## v1.3.4: 291 Colorado Whiskey added

- New distillery shoot **Wed Jan 6** in Colorado Springs, with a shot list. It feeds the Wed Jan 13 Reel, the Thu Jan 21 YouTube vlog and trailer, and the Sun Jan 24 Short.
- "Scotch Whisky Regions Explained" moves from Jan 21 to **Thu Feb 4**. "Single Malt vs Blended Scotch" moves to the idea bank.
- Updates straight from any version since v1.2, so v1.3.3 can be skipped.

## v1.3.3: launch moves to Mon Jan 4, 2027

- Five launch shoot days, **Tue Dec 29 – Sat Jan 2**, cover all of Week 1. Each has a shot list; tap the shoot in **Plan → Calendar** to open it.
- First post is the re-intro Reel on **Mon Jan 4**. Weeks 1–12 run **Mon Jan 4 – Sun Mar 28, 2027**.
- Week 2's batch shoot is **Mon Jan 11**. Saturday batch shoots start **Jan 16**.
- Dates that didn't move: Burns Night Mon Jan 25, Valentine's Fri Feb 12, rye trail Sun Jan 17, Catoctin Creek Sun Feb 7. St. Patrick's Day and International Whisk(e)y Day are now inside the 12 weeks.
- Gift-season and New Year posts moved to the idea bank for next year.
- **Goal:** 1,000 Instagram followers by **Mar 28**. Checkpoints: 680 by Jan 31, 840 by Feb 28. Your count logged on or before Jan 4 is the starting line.
- The update works from any version since v1.2. Posts you never touched are replaced. **Posts you worked on move to their new date with your script, shot list, hook and notes.** Anything you've already posted or renamed, or that isn't in the new calendar, stays where it was.

## v1.3.2 (superseded by v1.3.3): launch moves to Sat Dec 5 / Sun Dec 6, shoots on Saturdays

- First batch shoot **Sat Dec 5**; the re-intro Reel goes up **Sun Dec 6** as the launch post. Weeks 1–12 run **Mon Dec 7 – Sun Feb 28, 2027**.
- **Batch shoots are on Saturdays now** (daytime, before your shift). Sunday is Reel editing; Monday is a light day.
- Holiday posts and the distillery trips didn't move: gift guide Sat Dec 12, light weeks at Christmas and New Year's, Burns Night Mon Jan 25, Valentine's Fri Feb 12, rye trail Sun Jan 17, Catoctin Creek Sun Feb 7.
- The old Week 2 (American whiskey rules, with the $25 vs $60 bourbon blind) is now Week 12, together with the 12-week check-in.
- **Goal:** 1,000 Instagram followers by **Feb 28**. Checkpoints: 700 by Dec 31, 850 by Jan 31.
- The update works from v1.3.0 or v1.3.1. Posts you never touched are replaced. Posts you edited stay on their old dates, so move or delete them. The Strategy and Growth plan docs are updated unless you edited them.

## v1.3.1: calendar starts Nov 29 / Nov 30 (superseded by v1.3.2)

- The 12-week calendar now starts with the first batch shoot on **Sun Nov 29** and the first post on **Mon Nov 30**, running to **Sun Feb 21, 2027**. Holiday posts sit on their real dates (gift guide in Week 1, light weeks at Christmas and New Year's, Burns Night on Mon Jan 25, Valentine's in Week 11).
- Distillery shoots: Frederick County rye trail **Sun Jan 17**, Catoctin Creek **Sun Feb 7**.
- **Goal:** 1,000 Instagram followers by **Feb 21**, with checkpoints of 700 by Dec 31 and 850 by Jan 31. Your count logged on or before Nov 30 is the starting line.
- When you open the update, the old calendar is replaced. Any post you'd already edited (script, shot list, link, status, dates, hook or notes) is kept exactly as you left it, and the app tells you how many. The growth plan in Strategy is updated too, unless you'd edited it.
- The Thanksgiving post moved to the idea bank as "Holiday table pours".

## What's new in v1.3: the post planner

Tap any post in **Plan → Today** or **Plan → Calendar** (or **Plan a post**) to open the post planner:

- **Content idea:** title, platform, status, pillar, series, and the hook.
- **Dates:** shoot date, post date and post time. Changing the post date moves the post on your calendar.
- **Shot list:** one shot per line, with a running count.
- **Script:** word count and roughly how long it runs spoken.
- **Notes and after posting:** notes, the link once it's live, and the journal entry it's about.

Unsaved changes are protected: if you leave the planner without saving, the app asks first. `⌘ S` saves on the Magic Keyboard.

### Publish plan → strategy site

**Plan → Calendar → Publish plan** sends your calendar to the strategy site, whose Calendar page then shows every post on its new date. Click a post there to see its details. Only titles, platforms, pillars, series and dates go out. **Scripts, shot lists, hooks and notes never leave the app.** **Data → Publish now** sends both the website and the plan.

One-time setup:
1. **Data → GitHub settings → Strategy site repository:** `whiskey-student-strategy`, then **Save settings**.
2. Give your token access to that repo: GitHub → **Settings → Developer settings → Personal access tokens → Fine-grained tokens** → your token → **Edit** → **Repository access** → add `whiskey-student-strategy` → **Update**. The token itself doesn't change, so there's nothing to re-enter in the app.

## The Plan tab (v1.2)

HQ now lives inside the app. Tap **Plan** (or press `P` on the Magic Keyboard). It has four views:

- **Today**
  - This week, day by day. Each day shows your posting slots (Mon Reel, Thu YouTube, Fri Blind Friday and so on) filled with what's planned, and open slots with a **Fill** button.
  - Your **Instagram goal**: followers toward 1,000 by Jan 31, whether you're on pace, and how many a week you need. Log your Instagram followers and YouTube subscribers on Sundays.
  - The **Whiskey counter** (bottles out of 100), your next shoot with its shot list, and the pipeline (how many posts are planned, shot, edited, posted).
- **Calendar**
  - Month view on iPad, a day-by-day list on iPhone, and a **Board** view by status (Idea → Planned → Scripted → Shot → Edited → Scheduled → Posted).
  - Tap any post to edit it: platform, pillar, series, shoot and post dates, hook, notes, the link once it's live, and which journal entry it's about.
- **Ideas**: all 60 ideas from the strategy, filterable by pillar. **Schedule** puts one on a date. Add your own.
- **Strategy**: the content strategy and the growth plan, readable on any screen and editable (Markdown).

On first open, v1.2 loads the full 12-week calendar (Nov 9 – Jan 31), the distillery shoots, the 2027 tentpoles, all 60 ideas and both strategy documents. Your existing entries, photos and notes aren't touched.

### Journal changes

- **Verdict** now includes your **Channel verdict**: Buy / Bar Pour / Pass.
- **Show on my website**: tick it on any pour to put it in the public tasting log. You can add a short public blurb. Personal notes, "what I learned", pairings, channel notes and photos never go public.
- On any entry, **Log another pour** starts fresh on these fields.

### Publish to your website

**Data → Publish to your website** sends every pour marked *Show on my website*, plus every posted YouTube video, to your website's GitHub repo. GitHub Pages rebuilds the site in about a minute. Publishing again with nothing changed does nothing.

## 1. Update the app (from v1.1)

1. Replace the files in your `whiskey-student` repo with these. **Don't forget the new `seed.js`.**
2. Open the app on each device and tap **Update** when it says a new version is ready.
3. Open **Plan**. The calendar, ideas and strategy are already loaded.

## 2. Set up publishing (once per device, about 5 minutes)

Your website and this app must be **two different repos**. The app already uses `whiskey-student`, so put the website in, say, `whiskey-student-site`.

**Create a token that can only touch the website repo:**

1. GitHub → your photo → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Name: `Whiskey Student app`. Expiration: 1 year (set a reminder to renew).
3. **Repository access → Only select repositories →** `whiskey-student-site`.
4. **Permissions → Repository permissions → Contents → Read and write.** Leave everything else as "No access".
5. **Generate token** and copy it.

**In the app:** **Data → Publish to your website → GitHub settings**. Enter your username, the website repo name, branch `main`, data folder `src/data`, and paste the token. Tap **Save settings**, then **Publish now**.

The token is stored only on that device and is never put in backups, so enter it once on the iPhone and once on the iPad. If a device is lost, delete the token on GitHub (same page) and make a new one.

## iPhone

- Bottom tab bar: Journal · New pour · Plan · Field notes · Data.
- One-column layouts; the calendar shows as a day-by-day list.

## iPad Pro

- **Sidebar** on the left replaces the bottom tabs.
- **Split view** in landscape (both sizes) and on the 13" in portrait: your journal list on the left, the open entry on the right.
- **Plan → Today**: your goal, counter and next shoot stay on the left while you scroll the week.
- **Plan → Calendar**: a full month grid; the Board shows every status side by side.
- **Plan → Strategy**: the section list stays on the left while you read.
- **Editor**: section index on the left, flavor wheel beside your notes.
- **Split View / Slide Over** next to another app: the iPhone layout takes over automatically.
- **Apple Pencil**: Scribble works in every text field.

### Keyboard shortcuts (Magic Keyboard)

| Key | Action |
|---|---|
| `N` | New pour |
| `P` | Plan |
| `/` | Search the journal |
| `↑` `↓` | Previous / next entry (split view) |
| `E` | Edit the open entry |
| `⌘` `S` | Save the entry you're editing |

## Install (new device)

The app has to be served over HTTPS. It's on GitHub Pages at `https://<your-username>.github.io/whiskey-student/`.

**iPhone / iPad (Safari):** open the URL → **Share** → **Add to Home Screen** → **Add**. Always open it from the home-screen icon. The installed app keeps its own storage, separate from Safari.

## iPhone and iPad keep separate data

Each device stores its own journal and plan; they don't sync. To copy between them:

1. On the device that has the latest: **Data → Back up with photos**, save to **iCloud Drive**.
2. On the other device: **Data → Choose backup file**.

Import merges. New entries, posts and ideas are added. Something already on the device is replaced only if the imported copy was edited more recently. Follower logs are combined.

If you do this often, note it in **Field notes**. It's the main reason to add sync in Phase 2.

## Keep it backed up

Everything lives only on the device. If the device is lost or the app is deleted, the data goes with it. Back up every week or two to iCloud Drive or Google Drive; the app reminds you after two weeks. Backups now include the calendar, ideas, strategy edits and follower log (never the GitHub token).

## Files

| File | Purpose |
|---|---|
| `index.html` | App page |
| `styles.css` | Design (light and dark mode follow your device) |
| `app.js` | All app logic and on-device storage (IndexedDB) |
| `seed.js` | The calendar, ideas and strategy loaded on first run of v1.2 |
| `sw.js` | Offline support |
| `manifest.webmanifest` + `icons/` | Home-screen install, name and icon |

## Updating the app later

After uploading, wait about 10 minutes (GitHub Pages caching), then open the app. It shows **A new version is ready → Update**, and **Data → Update to the new version** stays available until you tap it. **Data → Check for updates** checks on demand.


When you change any file, also change the `CACHE` name at the top of `sw.js` and `APP_VERSION` at the top of `app.js` (e.g. `v1.3.0` → `v1.3.1`) and push.

## Phase 1 → Phase 2

Use **Field notes** whenever something works well, slows you down, or is missing. When you're ready to plan Phase 2, go to **Data → Export field notes** and share the Markdown file with Claude.
