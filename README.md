# Brain Dump

Say or type whatever's on your mind. Brain Dump splits it into sticky notes and sorts them onto boards for you. Everyone gets their own private Brain Dump, and can share the boards they choose with teammates.

It runs in your own free Cloudflare account, so nobody else holds your notes.

**Which part do I need?**

- **Nobody on your team has it yet:** one person does [Set it up](#set-it-up), once.
- **Someone sent you an invite link:** skip to [Join with an invite link](#join-with-an-invite-link).

---

# Set it up

One person does this once, on a computer, in a normal browser like Chrome or Safari. Allow about 20 minutes. You don't need to know any code, and it's free.

You'll make two accounts. **GitHub** keeps your copy of the app, and **Cloudflare** runs it.

## Part 1: Make the two accounts

Already have one of these? Sign in and skip that step.

1. Go to [github.com/signup](https://github.com/signup) and make a free account. GitHub emails you a code. Type it in to finish.
2. Go to [dash.cloudflare.com/sign-up](https://dash.cloudflare.com/sign-up) and make a free account. If it asks you to add a website or domain, skip that. You don't need one.
3. Open the email Cloudflare sends you and click the link to confirm your address. Check spam if you don't see it.
4. Open [Workers & Pages in Cloudflare](https://dash.cloudflare.com/?to=/:account/workers-and-pages) once and let the page load. This gives your account its web address. You don't need to click anything there.

Stay signed in to both.

## Part 2: Put Brain Dump in your account

1. Click this button:

   [![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/matthewjgossett/brain-dump-team)

   You should see a page called **Set up your application**.
2. Under **Git account**, click **New GitHub connection**. On the GitHub page that opens, approve it. If it asks which repositories, choose **All repositories**.
3. You may now land on a page called **Select a repository**. That's the wrong page, and it's normal. Come back here and click the button in step 1 again.
4. Back on **Set up your application**, open the **Git account** menu and pick your GitHub name.
5. Tick **Create private Git repository**.
6. Scroll down to **SETUP_PASSWORD**. Clear what's in the box and type a password you make up, 8 characters or more. **Save it somewhere safe.** You'll need it in Part 3, and again if you ever lose your link.
7. Leave everything else as it is and click **Deploy**.
8. Wait a minute or two. You'll see a page of technical text scroll by. It's finished when it says **Success! Build completed**.

## Part 3: Open it and sign in

1. Click **Visit** at the top right of that Cloudflare page. Brain Dump opens. If it doesn't load, wait a minute and try again.
2. Type your name and the setup password from Part 2, then click **Set it up**.
3. Try it. Type something like "email Sam tomorrow, buy poster board, and an idea for the newsletter" and click **Add**. In a few seconds you should have three notes on different boards.

**Bookmark this page.** The address is your personal link, and it works like a password: anyone who has it can see your notes. Don't share it.

## Part 4: Invite your team

1. Go to **Settings > People, reminders, my link**.
2. Scroll down to **People** and click **Copy an invite link**.
3. Paste it into a text or email to one person. Each link works once, for 7 days, so copy a new one for each person.

## Part 5: Turn on easy updates (do it now or later)

This lets you update Brain Dump with one click when a new version comes out.

1. Open [Workers & Pages in Cloudflare](https://dash.cloudflare.com/?to=/:account/workers-and-pages) and click **brain-dump**.
2. Click **Settings**, then scroll down to **Deploy Hooks**, in the **Builds** section.
3. Click **Add**. Name it `update`, choose the **main** branch and save it.
4. A long address appears. Click it **once** to copy it. Selecting the text by hand doesn't work.
5. In Brain Dump, go to **Settings > People, reminders, my link**. Under **Updates**, paste the address and click **Save**.

Keep that address private too. From now on, Brain Dump tells you when there's an update. Click **Update now** in that same spot, wait two minutes and reload the page. Your notes stay as they are.

Now set up your phone, below.

---

# Join with an invite link

1. Open the link. On a phone, open it in Safari (iPhone) or Chrome (Android).
2. Type your name and tap **Get started**. That's it, you have your own Brain Dump.

**Bookmark the page you land on.** The address is your personal link, and it works like a password. Don't share it. The invite link won't work a second time.

---

# Put it on your phone

**First, get your Brain Dump open on the phone.** If you joined on your phone, it already is. If you started on a computer:

1. On the computer, go to **Settings > People, reminders, my link** and click **Copy my link**.
2. Send it to yourself, for example in an email or a text to your own number.
3. Open it on the phone, in Safari (iPhone) or Chrome (Android).

## iPhone

1. With Brain Dump open in Safari, tap the **Share** button, then **Add to Home Screen**, then **Add**.
2. Open Brain Dump from the new icon on your home screen. Reminders only work from the icon, not from Safari.
3. Go to **Settings > People, reminders, my link**. Under **Reminders on this device**, tap **Turn on**, then **Allow**.

## Android

1. With Brain Dump open in Chrome, tap the **three dots** menu, then **Add to Home screen**.
2. Go to **Settings > People, reminders, my link**. Under **Reminders on this device**, tap **Turn on**, then **Allow**.

## Check that reminders work

1. Tap any note and set **Due** to about 3 minutes from now.
2. Lock your phone. The reminder should arrive within a minute or so of that time.

---

# Add it to Chrome on a computer

This adds a button that saves a thought, some highlighted text or a whole page.

1. [Download this file](https://github.com/matthewjgossett/brain-dump-team/archive/refs/heads/main.zip) and double-click it to unzip it. You'll get a folder called `brain-dump-team-main`.
2. Move that folder somewhere it can stay, like Documents. If you move or delete it later, the button stops working.
3. In Chrome's address bar, type `chrome://extensions` and press Enter.
4. Turn on **Developer mode** at the top right.
5. Click **Load unpacked**. Open `brain-dump-team-main`, choose the `extension` folder inside it and confirm.
6. Click the puzzle piece at the top right of Chrome, then the pin next to **Brain Dump**.
7. Click the new Brain Dump button. The first time, it opens a page asking for your personal link.
8. In Brain Dump, go to **Settings > People, reminders, my link** and click **Copy my link**. Paste it on that page and click **Save**. It should say "Signed in as" and your name.

---

# Add a thought with Siri (optional)

On an iPhone, in the **Shortcuts** app:

1. Tap **+** to make a new shortcut and name it **Brain Dump**.
2. Add the action **Dictate Text**.
3. Add the action **Get Contents of URL**. For the URL, type the start of your personal link, up to and including `workers.dev`, then `/add`. It looks like `https://brain-dump.yourname.workers.dev/add`.
4. Open that action's options. Set **Method** to **POST**.
5. Under **Headers**, add one. The key is `x-key`. The value is the part of your personal link after `?k=`.
6. Set **Request Body** to **JSON**. Add a **Text** field with the key `text`, and for its value choose **Dictated Text**.
7. Say "Hey Siri, Brain Dump" and start talking.

---

# Share a board

1. Tap **Share** next to the board's name.
2. Tick the people who should see it and tap **Share it**.

They'll see everything on that board, including notes already there, and can add, edit and check things off. Your other boards stay private. New thoughts are never sorted onto a shared board unless you turn that on for it.

---

# If something goes wrong

| What you see | What to do |
| --- | --- |
| Cloudflare says "There was a problem with verification" | Reload the page. If it keeps happening, try another browser. |
| A page called **Select a repository** | Come back to Part 2 and click the button again. |
| The build fails, or never says **Success** | Click **Retry build** on that page. |
| "Set SETUP_PASSWORD to something of your own" | In Cloudflare, open **brain-dump**, then **Settings**. Under **Variables and secrets**, change SETUP_PASSWORD to your own password of 8 or more characters. |
| Notes stay in **Unsorted** | The free daily AI allowance has probably run out. It resets each day. |
| No **Turn on** button for reminders on an iPhone | Open Brain Dump from the home screen icon, not from Safari. |
| "Notifications are blocked" | Allow notifications for Brain Dump in your phone or browser settings, then tap **Turn on** again. |
| You lost your link | Ask the person who set it up. Under **People**, they click **New link** next to your name. |
| You set it up and lost your own link | Open your `workers.dev` address without the `?k=` part and enter the setup password. |

---

# Good to know

- **Who can see what:** the app keeps private notes private from teammates. Whoever owns the Cloudflare account could still get at the stored data there.
- **AI sorting:** notes are sent to Cloudflare's built-in AI. The free daily allowance covers roughly a thousand notes a day for the whole team.
- **Use Claude instead:** in Cloudflare, open **brain-dump**, then **Settings**. Under **Variables and secrets**, add a secret named `ANTHROPIC_API_KEY`. Claude then does the sorting, billed to your key.
- **Updating without Part 5:** in Cloudflare, open **brain-dump**, then **Deployments**, open the latest build and click **Retry build**. It picks up the newest version.
