# The Difference Between Refreshing a Dashboard and Refreshing the Data

*What, exactly, happened at 2:00?*

If I open the Command Center at two in the afternoon and it tells me my portfolio was refreshed at two, I’m going to assume we just checked the account.

It turns out there’s another perfectly good explanation for that timestamp. We may have just finished doing some work on information we already had.

I want the system to be able to do both of those things. I just don’t want it telling me they’re the same thing.

## Why I’d want to use old data in the first place

Say we improve the way we account for an option premium. I’d like to run that calculation over the transactions we already have. There’s no reason to go back to the brokerage for another copy of the same history just because we changed the math.

The calculation is new. The account information isn’t. And neither timestamp necessarily tells me when the last trade in an option took place.

That sounds obvious when you write it out. Getting the software to preserve those distinctions took us more than one pass.

## The test that made the problem click

In November, an automated check showed that processing the same acquisition twice could count as another live read. By December 11, that particular check was passing. A slightly different version was still failing.

Here’s the sequence from the test, simplified. These are fictional times and labels, not a history of activity in my accounts.

| Time | What the test supplied | What I want the system to report |
| --- | --- | --- |
| Noon | A first set of data, labeled A | Last confirmed read: noon |
| 1:00 | A new set of data, labeled B | Last confirmed read: 1:00 |
| 2:00 | A again, this time with a later timestamp | Last confirmed read: still 1:00 |

The third row is the interesting one. A is newer **according to the clock**. But we’ve seen A before. A test that only asks whether the timestamp moved forward will give you the wrong answer. So will a test that only compares A with the last thing we saw, B.

## Why not just compare the holdings?

I can go a fairly long time without doing anything in an account. If we check it twice and the positions are identical, that doesn’t mean the second check never happened.

What we need to recognize is the **read**, not just the contents of the account. The current code keeps track of the identifiers it’s already seen and checks the acquisition time against the last confirmed read. Reprocessing old data can still be useful. It just doesn’t get to move that clock.

## What we verified

On December 15 we reran five targeted checks with temporary files. All five passed, including the sequence above. We also checked what happens when the date is missing and when the same read comes back with its timestamp moved backward.

We didn’t connect to a brokerage for those tests. They tell me how the software handled the evidence we gave it. They don’t tell me whether a particular account is up to date right now, or what timestamp I’d see on every screen.

If the last confirmed account read was at one and we recalculated the portfolio at two, I’d be perfectly happy seeing both times. If you’re only going to show me one next to my account balance, make it one o’clock.
