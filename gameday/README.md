# Gameday

NFL game day on your BUSY Bar. One game at a time as a score strip: both teams, the score, the quarter and the clock, the timeouts each side has left, and along the bottom the field with the ball on it.

![Gameday on the BUSY Bar: 10 screens, each 72 x 16 pixels, shown six times as large](preview.png)

*The pictures are the app's own screens, captured from the BUSY Bar Emulator.*

## What you see

- **During a game**: the two scores, the quarter over the game clock (now and then the down and distance, such as 2&7), three marks above each score for the timeouts left, and the field along the bottom row: an orange dot above the grass for the ball, two yellow poles for the chains (where the set of downs began and the line to gain), and lights rolling out to the ball from a white dot where the drive began.
- **Big plays**: a sign in the team's colour for a touchdown, a field goal, a safety, a two-point play, an interception, a lost fumble and a sack, then the player's number and name and what he did (1 YD RUSH), twice over. A gain of 20 yards or more gets a short card: the player and 34 YD RUSH. The home side's are mirrored. Only for the game the app stays on.
- **Every play**: for three seconds a word over the clock in the team's colour: Pass +12, Run -2, Pass Inc, Sack -8, Punt 42, Flag -15; the yards turn green for a first down.
- **Red zone**: the last 20 yards of the field turn red when the ball comes near.
- **Kick-off**: the ball's flight over the whole field, the return, and who has the ball where. **Timeout**: a team's own is a yellow T/O and its mark blinks; the officials' is a grey TV. **Halftime**: Half over an estimated countdown.
- **The hour before kick-off**: the game already takes its place, with 0 - 0 and a countdown to the kick-off. The line along the bottom shrinks towards the middle; the clock turns orange for the last five minutes and red for the last one.
- **Earlier**: both teams' records, the day and the kick-off time in your bar's time zone. **Afterwards**: Final (Final/OT after overtime) and the score, the loser dimmed. A game that is postponed or cancelled says so; a game stopped by the weather shows Delay.
- **When the season is over**: for 30 days after the title game, a gold champions' banner takes turns with that game's score. After that: SEASON IS OVER / OFFSEASON, with the days to the next kick-off.
- Each team is a small pixel drawing of its mark, made by hand for this app, or its three letters in tall capitals; the AFC and NFC sides of the Pro Bowl have their own. A team the app does not know gets a grey helmet over the letters the feed gives. (The branch `no-logos` has the app with a plain helmet instead.)

While a game is on, the app stays on one game: your team's if it is on, otherwise the first one. When no game is on, the finished games and the ones to come take turns, six seconds each.

## Controls

- **Wheel**: the next or the previous game that is on.
- **OK** (press the wheel): the teams as their marks, or as their three letters.
- **Start**: a look around the league: the other games that are on, the finished ones, the ones to come, and back to your game. Start again or a wheel turn goes back at once.
- **Back**: exit.

## Settings

- **My team**: one of the 32 teams. The app starts on its game.
- **Show**: all games, or my team only in the weeks it plays.
- **Show teams as**: marks or letters, as the app starts.
- **Down & distance**: takes turns with the clock, or stays on screen.
- **Big play effects**: the signs for touchdowns and the like, on or off.

A change applies within 10 seconds; no restart is needed.

## Data and privacy

- Scores come from ESPN's public scoreboard endpoints (site.api.espn.com, site.web.api.espn.com and sports.core.api.espn.com), read by the bar itself over Wi-Fi. They are unofficial, need no key or account, and can change without notice. Live numbers run 10 to 30 seconds behind the stadium.
- The app looks at the game on show every 2 seconds, at the others less often. At a start it first asks for the games being played and about to start, one after the other; finished games, and those more than two hours away, are kept on the bar and shown at once. Between two looks the game clock counts down by itself, never past the value last received, so it can run a few seconds late. A sign is never made up, but one can be missing.
- The app sends no personal data, only plain requests for the games. On the bar it keeps two small files: the week's list of games and a count of failed requests.
- This app is not affiliated with or endorsed by the NFL, its teams or ESPN. Team names, letters and marks are used only to say who is playing and belong to their owners.

## Without a connection

- The last numbers stay on screen and the app keeps asking, up to every 2 minutes. A live game whose numbers are over two and a half minutes old shows a grey quarter and --:-- for the clock.
- If nothing could be loaded at all, a card says why: NO WI-FI, or NO DATA / RETRYING.
- In a week without games during the season the card reads NO GAMES / THIS WEEK.
