# Who Tests the Tests?

*How two decisions I never made ended up in my investment history.*

One of the reasons I wanted to build the Loh-Down Command Center was to be able to go back and look at my own decision-making. What did I know at the time? What did I expect to happen? And, with the benefit of hindsight, was I right for the reasons I thought I was right?

It would help if I’d actually made all the decisions we were keeping score on.

During a November audit of the system, we found two entries in my decision history that had been put there by our own automated tests.

## How did we manage that?

When I finalize a decision in the Command Center, I want to preserve what I was looking at when I made it. Otherwise, six months from now, I’ll be looking at an updated model, a different stock price and a thesis I’ve probably revised three times. I know myself well enough to know how easy it would be to convince myself I saw something coming.

So we built a record of those decisions. And, as you’d expect, we wrote tests to make sure the system could save them.

Two of those tests could write to the same place the Command Center used to keep my actual history. The decisions were made up. The writes were real.

The part that bothers me about that is that a test could get exactly the result it was looking for. Did the system save the decision? Sure did. We needed to ask one more question: **Where did it save it?**

## The part I was most interested in proving

Neither entry had a stock symbol attached to it. We checked, and neither had contributed to the calculations looking at performance seven, thirty or ninety days later. These were records in a research tool, not orders in a brokerage account.

That narrowed the problem considerably. It also meant there was no reason to rebuild the whole history and hope we got it right.

We gave the two tests their own temporary storage. Then we set aside the two matching records and their associated outcome entries, including where they’d appeared in the original files.

Here’s the check I liked best. We took copies of the cleaned-up files and put those records back where we’d found them. Both reconstructed files matched the originals byte for byte. We could account for exactly what we’d removed. We also checked the data the running application was returning. Neither test entry was there.

## What I’d ask for now

If I asked somebody to test a new feature in a brokerage account, I’d want to know they were using a paper account before I asked how the test went. I hadn’t applied that same standard to the records I was going to use to evaluate my own judgment.

For anything that writes to a decision history, I want to see both sides of the test. Show me the new record in the temporary store. Then show me that the history I care about hasn’t changed.

We verified the cleanup of those two records. That’s a much narrower claim than saying every test in the Command Center is isolated. After this experience, I’m pretty particular about the difference.
