# Keal's Kitchen: switching on online orders

When a family sends an order, it goes to a Google Sheet you own and you get an email.
Hit **Reply** on that email and your answer goes straight to the family's email.
It's free and takes about 15 minutes.

## 1. Make the order sheet and script (about 10 minutes)

1. Go to sheets.new and name the sheet **Keal's Kitchen Orders**.
2. Click **Extensions → Apps Script**.
3. Delete the starter code and paste in everything from `Code.gs` in this folder. Click **Save**.
4. In the function dropdown at the top, pick **testOrder** and click **Run**.
   Google will ask you to allow the script to use the sheet and send email as you. Click
   **Review permissions**, choose your account, then **Advanced → Go to project (unsafe) → Allow**.
   It shows "unsafe" because you wrote the script yourself and Google hasn't reviewed it.
5. Check that an **Orders** tab now has a test row and that the test email arrived.
   Delete the test row.

## 2. Publish the script as a web app

1. Click **Deploy → New deployment**, then the gear icon → **Web app**.
2. Set **Execute as: Me** and **Who has access: Anyone**.
3. Click **Deploy** and copy the **Web app URL** (it ends in `/exec`).

"Anyone" only means the website can send orders to the script. Nobody can read your sheet.

## 3. Connect the website

1. Open `index.html` and find this line near the bottom:
   `const ORDER_ENDPOINT = "";`
2. Paste the URL between the quotes and save.

## 4. Put the site online (free)

It lives on Replit at **kealskitchen.com** (also keals-kitchen.replit.app) (see README.md for how to publish a change).
Other free options if you ever move it:
- **Netlify Drop:** go to app.netlify.com/drop and drag this folder onto the page.
- **GitHub Pages:** push this folder to a GitHub repo, then turn on
  **Settings → Pages → Deploy from branch → main**.

Then place a test order from your phone and check the email arrives.

## Running orders day to day

- Use the **Status** column in the sheet: New → Priced → Confirmed → Baking → Done.
- Write the quote in the **Price quoted** column so you can see what Keal charged before.
- To have orders go to a different parent, put their address in `NOTIFY_EMAIL` in the script,
  then **Deploy → Manage deployments → Edit → New version**.
  You also need a new version after any other change to the script.
- Before sharing widely, add real photos to the menu and check your state's cottage food rules.
