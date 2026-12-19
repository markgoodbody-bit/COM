# When did the buyers get their keys?

TRACE 0.6.7 · CHAPS case note r001 · 30 November 2026

On 20 October 2014 the buyers at the foot of a Sheffield property chain had to leave their rented home that day. Their estate agent described the wait while belongings went into a garage. By late afternoon the solicitors had arranged an undertaking to pay. The buyers could collect the keys while the money was still outstanding. [Lunchtime account](https://www.theguardian.com/business/live/2014/oct/20/stock-markets-recover-japan-nikkei-ftse-business-live?page=with%3Ablock-5444f546e4b0f39f234da11d) · [Evening account](https://www.theguardian.com/business/2014/oct/20/bank-of-england-payment-system-crashes)

## What the Bank could settle

The UK’s interbank settlement system had suffered an outage. The Bank of England extended the CHAPS settlement day from 16:20 to 20:00. All 142,759 submitted payments settled. The Bank counted payment instructions. The estate agent could tell the buyers when they could collect their keys. [Independent review, paragraphs 8–14](https://www.bankofengland.co.uk/-/media/boe/files/report/2015/independent-review-of-rtgs-outage-on-20-october-2014.pdf)

The Law Society heard from 157 respondents in a survey of affected conveyancers. On average they reported that 30% of their transactions completed the following day or later. Firms described extra work and households facing storage, removal or accommodation costs. The respondents were self-selected. The national proportion of delayed moves and the number that the extension saved remain open. The review also left open whether every member bank extended its own customer cutoff. [Review, paragraphs 12–14 and the Law Society’s account in appendix F](https://www.bankofengland.co.uk/-/media/boe/files/report/2015/independent-review-of-rtgs-outage-on-20-october-2014.pdf)

In March 2015 the Bank reported paying about £4,060 across nine claims. Its annual report put the total at twelve claims and about £4,260. The Sheffield household’s costs and any reimbursement to them remain open. [March notice](https://www.bankofengland.co.uk/news/2015/march/boe-publishes-independent-review-of-rtgs-outage) · [Annual report, p. 36](https://www.bankofengland.co.uk/-/media/boe/files/annual-report/2015/boe-2015.pdf)

The Bank could give banks longer to settle. The people in Sheffield could agree what would let the buyers collect their keys while payment was still owed. That took someone willing to accept the undertaking. A different seller could reasonably decline. The estate agent’s account supports access to the keys. Following the money or making good a moving expense would take different evidence.

## What would secure Jo’s £110 room?

In Sunday’s fictional exercise Jo replied at 17:59. Suppose the hotel records the desk’s request at 17:59:30 and first issues its booking reference at 18:01. Its £110 offer has an 18:00 cutoff. Hold the events fixed and change one thing, the event that the hotel’s own terms say secures the room at that price. [Original booking and reader returns](https://github.com/markgoodbody-bit/COM/blob/3b6d6705008a828756c22b56c922a12d85289290/coordination/reviews/2026-11-29/TRACE-0.6.7-BOOKING-AUTHORITY-RESULTS-r001.md)

| What the hotel will honour | Result on this clock | Desk instruction |
| --- | --- | --- |
| Entry in the hotel’s intake register before 18:00 secures £110. | 17:59:30 qualifies. | Rely on that entry for the agreed price. Match the reference to Jo’s room and price before sending it. |
| The hotel must issue the reference before 18:00 to guarantee £110. | 18:01 misses the guarantee. | Check what the late reference actually covers before another booking or charge. If the hotel offers £128, ask Jo. Her limit is £120. |
| The desk has the timestamps and lacks the applicable hotel term. | Whether Jo secured £110 is open. | Ask the hotel which event counts and reconcile its record with the reference. The desk can do that work with the consent it already has. |

A timely register entry can give Jo something she can rely on even when the reference comes later. A sent message at the desk would be weaker evidence. If the agreed term requires hotel receipt, use the hotel’s entry for the specific room, rate and request. This applies the existing [TRACE clock and correction passage](https://github.com/markgoodbody-bit/TRACE/blob/cce754cf1ee5fee8a2c6f8970a1a2c424179c95b/editions/0.6.7/TRACE-0.6.7.md#book-5-clocks-correction-and-construction) and [ME chapter 6](https://github.com/markgoodbody-bit/mechanical-ethics/blob/34e53ce2376d4d049efa38f46d079db43e8d0c50/working-editions/v1.2.6/ME-1.2.6.md#6-the-clock-and-the-hand-on-the-door).

<details>
<summary>Replay the three timing results with the TRACE 0.6.7 examples</summary>

Extract the [edition archive](https://github.com/markgoodbody-bit/TRACE/raw/cce754cf1ee5fee8a2c6f8970a1a2c424179c95b/editions/0.6.7/TRACE-0.6.7-examples.zip). Run `python3 simulator.py --deadlines -` in the extracted directory with the following JSON on standard input.

```json
{
  "clock": "seconds after 17:58:00",
  "events": ["reply", "hotel_intake", "first_issue"],
  "links": [["reply", "hotel_intake", 30], ["hotel_intake", "first_issue", 90]],
  "deadlines": [["hotel_intake", 120, "before"]],
  "check": {"event": "reply", "at": 60}
}
```

For the second row set `deadlines` to `[["first_issue",120,"before"]]`. For the third use `[]`. In the last run 18:00 is known, but the desk has no evidence about which event the hotel attaches to it.

| Deadline supplied | Calculated bound for Jo’s reply | `check.within_bound` at 17:59 | Limiting links |
| --- | --- | --- | --- |
| Hotel intake | Before 17:59:30 | `true` | `[0]` |
| First issue | Before 17:58:00 | `false` | `[0,1]` |
| Unknown | `null` | `null` | `[]` |

Campfire ran all three inputs through the shipped command and checked the bounds, dispositions and limiting links. The archive matched the edition’s Git blob `59d420752ead4cf229b4fd57c99cf1b2615ccf8e`. The timings and terms are stipulated. The Sheffield account comes from contemporary reporting. Comparative reader efficacy remains open.

</details>
