# Comp Board setup (about 10 minutes, once)

The board runs free on your Google account. Your members open a normal web link with no login. All entries land in a Google Sheet that only you can see.

## 1. Make the sheet
1. Go to sheets.google.com and create a blank sheet. Name it "Comp Board".
2. In the menu, choose **Extensions > Apps Script**. A code editor opens in a new tab.

## 2. Paste in the code
1. In the editor you'll see a file called `Code.gs`. Delete everything in it and paste in the whole of **Code.gs** from this folder.
2. Near the top, change `adminPin: 'change-me'` to your own PIN, for example `adminPin: '4827'`. Keep the quote marks. This PIN unlocks the gym tools (adding comps, tidying entries), so share it only with your coaches.
3. Click the **+** next to Files, choose **HTML**, and name it `Index` (Google adds the .html). Delete what's in it and paste in the whole of **Index.html** from this folder.
4. Click the save icon.

## 3. Load your comps
1. In the bar at the top of the editor, pick `setup` from the function list and press **Run**.
2. Google will ask for permission the first time. Choose your account, then **Advanced > Go to Comp Board (unsafe) > Allow**. The "unsafe" wording is normal for scripts you write yourself; it only lets the script edit this one sheet.
3. Back in the sheet you'll now see three tabs, **Comps**, **Entries** and **Cheers** (the good luck messages), with your comps loaded.

## 4. Put it online
1. In the editor, click **Deploy > New deployment**.
2. Click the gear next to "Select type" and choose **Web app**.
3. Set **Execute as: Me** and **Who has access: Anyone**.
4. Click **Deploy** and copy the **Web app URL**. That's the link for your members.

## 5. Share it
Open the link, scroll to **Gym staff**, enter your PIN, and copy the ready-made message into your members group with the link.

## Changing things later
- Comps: add, edit or delete them on the board itself after unlocking with your PIN.
- Code changes: after pasting new code, go to **Deploy > Manage deployments**, click the pencil, set Version to **New version**, and **Deploy**. The link stays the same.
- Backups: the sheet is your record. File > Version history works like any Google Sheet.

## Good to know
- Members can edit or remove only their own entries, from the phone they added them on. If someone changes phones, a coach can update it with the PIN unlocked.
- Google shows a small banner on the page saying it was made by a Google Apps Script user. That's standard and can't be removed on the free version.
- The board refreshes itself every 45 seconds while it's open.
- Good luck messages: anyone with the link can send one. The sender can remove their own, and with your PIN unlocked you can remove any message from the board. They are also listed in the Cheers tab of the sheet.
