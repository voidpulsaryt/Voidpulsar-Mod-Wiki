# Mail and couriers

![The post office: a letter in the inbox](/images/charter/post-letter.webp)

## Post boxes

A **Post Box** is crafted from three iron ingots across the top, iron, a chest and iron in the middle, and any wooden fence at the bottom. Whoever places it owns it:

- mail for them is walked there by the postman;
- its flag goes up when something's waiting;
- only they (or an operator) can break it.

If you have more than one, mail goes to the one you opened last. Anyone can use any post box to send mail, collect parcels and take courier contracts. Right-click one to open the post office.

## Letters

Write on the **Write** tab of the post office, or with `/mail send <player> <message>`. Letters can go to anyone who has played on the server, and are free by default. They arrive after 20 seconds. `/mail` opens your post anywhere, and `/mail read` prints your letters in chat.

## Parcels

At a post box, **Pack a parcel** opens a parcel with up to 9 stacks. Name the recipient and press **Send parcel**. Postage is 2 iron plus 1 iron a stack.

**Cash on delivery:** set a price, and the recipient pays it to you when they collect.

**Collecting:** collect parcels at any post box. A recipient who doesn't want a parcel can send it back unopened.

## The postman

When mail arrives and you're near your post box, a postman walks up the road to it, drops the mail in (up goes the flag) and leaves. He's only for show: the mail is already safe, so nothing is lost if he gets stuck.

![The postman on his way](/images/charter/postman-on-the-way.webp)

## News from your town

If you're offline when the day's taxes and upkeep are collected, your town writes to you about anything you missed: a tax you couldn't pay, a plot that went back to the town, or that the town has fallen. Mayors also hear when their town is in debt or missed its upkeep. Players who are online see the same news in chat instead.

Server owners can turn this off with `dailyNotices` in the `mail` section of the config. Needs Charter 1.1.1 or newer.

## Courier contracts

For big shipments, pay another player to carry them.

1. **Post a contract:** at a post box, **Post a contract** on the **Couriers** tab packs up to 27 stacks. Set a reward, an optional deposit and how many hours the courier gets (up to 72). The recipient needs a post box. You pay the reward now; the post office holds it and the items.
2. **Take it:** a courier takes it on the **Couriers** tab of any post box. They pay the deposit and get a **Sealed Parcel**. Each courier can carry 3 at a time.
3. **Deliver it:** the courier uses the sealed parcel on the recipient's post box. They're paid the reward and get their deposit back, and the items go into the recipient's post box.

If the courier runs out of time, the items and the reward go back to the sender, along with the courier's deposit. Contracts nobody takes are cancelled after 7 days, and the sender can cancel one before it's taken.

---

**Need help?** Ask on the [Discord](https://discord.com/invite/tg8KJkvxUn). If the mods help your server, you can [chip in on PayPal](https://paypal.me/KameronBENNETT672).

More guides: [Shopfront](../shopfront/README.md), [Townhall](../townhall/README.md) and [Charter](../charter/README.md), or go back to [the front page](../README.md).
