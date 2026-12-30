# Brain Dump

Say or type whatever's on your mind. Brain Dump splits it into sticky notes and sorts them onto boards for you. Everyone gets their own private Brain Dump, and can share the boards they choose with teammates.

It runs in your own free Cloudflare account, so nobody else holds your notes.

## Set it up (one person, about 10 minutes)

You need a free [Cloudflare](https://dash.cloudflare.com/sign-up) account and a free [GitHub](https://github.com/signup) account.

1. Click this button and sign in.

   [![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/matthewjgossett/brain-dump-team)
2. At the top, click **New GitHub connection** and approve it. If you then land on a page called "Select a repository", that's the wrong page: come back here and click the button again. Choose your GitHub name under **Git account** and tick **Create private Git repository**.
3. For **SETUP_PASSWORD**, replace the sample with a password you make up (8 or more characters). Save it somewhere safe. Leave everything else as it is and click deploy.
4. When it finishes, open the address it gives you, ending in `workers.dev`. Enter your name and the setup password.
5. Go to **Settings > People, reminders, my link** and tap **Copy an invite link**. Make one for each person. Each link works once, for 7 days.

## Join (everyone else, about a minute)

Open the invite link and type your name. That's it. To use another device, copy your personal link from Settings and open it there. **Your personal link is your password**, so don't share it.

**On an iPhone:** open your personal link in Safari, tap Share, then Add to Home Screen. Open it from there and turn on reminders in Settings.

**In Chrome:** download this project (Code > Download ZIP) and unzip it. Open `chrome://extensions`, turn on Developer mode, click **Load unpacked** and pick the `extension` folder. Paste your personal link on its options page.

**With Siri:** make a Shortcut with *Dictate Text*, then *Get Contents of URL*: your address plus `/add`, method POST, a header `x-key` with the part of your personal link after `?k=`, and a JSON body with `text` set to the dictated text.

## Sharing

Tap **Share** on a board and tick who should see it. Everything on that board becomes visible to them, and they can add, edit and check things off. Other boards stay private. New thoughts are never sorted onto a shared board unless you switch that on for it.

## Good to know

- **Who can see what:** the app keeps private notes private from teammates. Whoever owns the Cloudflare account could still get at the stored data there.
- **AI sorting:** notes are sent to Cloudflare's built-in AI. The free daily allowance covers roughly a thousand notes a day for the whole team. If it runs out, new notes wait in Unsorted.
- **Use Claude instead:** in Cloudflare, open this Worker's Settings, add a secret named `ANTHROPIC_API_KEY`, and Claude does the sorting, billed to your key.
- **Lost link:** whoever set it up can make you a new one under People. If that person loses theirs, they open the address and enter the setup password.
- **Updates:** the app tells the person who set it up when a new version is out. Under Settings > People, reminders, my link > Updates, they can connect a Cloudflare deploy hook once, and after that updating is one tap. Without it, open the Worker in Cloudflare, go to Deployments > View build history and choose **Retry build**. Either way, notes stay as they are.
