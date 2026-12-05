# Tailgate

College football on your BUSY Bar. Your team's game and the games of the AP Top 25, one at a time as a score strip: both teams, the score, the quarter and the clock, the timeouts each side has left, and along the bottom the field with the ball on it. All of Division I: 265 FBS and FCS schools.

![Tailgate on the BUSY Bar: 10 screens, each 72 x 16 pixels, shown six times as large](preview.png)

*The pictures are the app's own screens, captured from the BUSY Bar Emulator; the first is the cover.*

## What you see

- **During a game**: the two scores, the quarter over the game clock (now and then the down and distance, such as 2&7), three marks above each score for the timeouts left, and the field along the bottom: an orange dot for the ball, two yellow poles for the chains, and lights rolling out to the ball from a white dot where the drive began.
- **Big plays**: a sign in the team's colour for a touchdown, a field goal, a safety, a two-point play, an interception, a lost fumble and a sack, then the player's number and name and what he did (1 YD RUSH). A gain of 20 yards or more gets a short card. Only for the game the app stays on.
- **Every play**: for three seconds a word over the clock in the team's colour: Pass +12, Run -2, Pass Inc, Sack -8, Punt 42, Flag -15; the yards turn green for a first down.
- **Red zone**: the last 20 yards of the field turn red when the ball comes near.
- **Kick-off**: the ball's flight over the field, the return, and who has the ball where. **Timeouts**: a team's own and the officials'. **Halftime**: Half over a countdown to the second half, an estimate. **Overtime**: OT, 2OT, 3OT ...
- **The hour before kick-off**: 0 - 0 and a countdown; the line along the bottom shrinks to the middle, orange for the last five minutes, red for the last one.
- **Earlier**: the AP ranks (#3, when they fit), the day and the kick-off time. **Afterwards**: Final and the score, the loser dimmed.
- Each school is a football helmet of our own drawing in its colours over its letters, or its letters alone in tall capitals.

While a game is on, the app stays on one game: your team's if it is on, otherwise the first one. When no game is on, the finished games and the ones to come take turns, six seconds each.

## Controls

- **Wheel**: the next or the previous game that is on.
- **OK** (press the wheel): the teams as helmets, or as their letters.
- **Start**: a look around the other games and back to yours. Start again or a wheel turn goes back at once.
- **Back**: exit.

## Settings

- **My conference** and **Team**: the bar's Setup takes 32 choices a line, so the schools are in ten lines of two or three conferences each. Pick the line of your team's conference in My conference, then your team in the Team line of the same name. The default is USC.
- **Show**: my team + Top 25, or my team only (all games in a week it does not play).
- **Show teams as**: helmets or letters, as the app starts.
- **Big play effects**: the signs, on or off.
- **Down & distance**: takes turns with the clock, or stays on screen.

Changes apply within 10 seconds.

## Data and privacy

- Scores come from ESPN's public endpoints (site.api.espn.com, site.web.api.espn.com and sports.core.api.espn.com), read by the bar itself over Wi-Fi. They are unofficial, need no key or account, and can change without notice. Live numbers run some 10 to 30 seconds behind the stadium.
- The first start reads the week's FBS and FCS lists, the AP poll and the ranked teams' schedules: about thirty small requests, one after the other, so on a slow connection the start page can stay up for a minute or more. The list is kept on the bar for six hours, so later starts are quick.
- The app sends no personal data: only plain requests for the week's games, one game at a time, its plays, the AP poll and the ranked teams' schedules. On the bar it keeps two small files: the week's list of games and a count of failed requests.
- This app is not affiliated with or endorsed by the NCAA, its conferences or schools, or ESPN. School names and letters are used only to say who is playing.

## Without a connection

- The last numbers stay on screen and the app keeps asking, up to every 2 minutes. A live game whose numbers are over two and a half minutes old shows a grey quarter and --:-- for the clock.
- If nothing could be loaded at all, a card says why: NO WI-FI, or NO DATA / RETRYING.
- In a week without games the card reads NO GAMES / THIS WEEK.
