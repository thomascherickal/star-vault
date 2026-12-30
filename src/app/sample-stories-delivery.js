// Sample stories about shipping, systems and cost. [id, title, requirement, tags, pinned, [situation, task, action, result]]
export const DELIVERY = [
  ['migration', 'The database migration nobody wanted', 'System design', ['ownership', 'decision', 'quality'], true, [
    'Our orders table had grown to 400 million rows on one Postgres server, and every quarter-end report locked it.',
    'I proposed splitting reads from writes and was asked to plan the move without downtime.',
    'I wrote a one-page design, ran a read replica in shadow mode for two weeks, compared query results every night and moved the reports over one team at a time.',
    'Report queries dropped from 14 minutes to under 2, with zero downtime during the switch.']],
  ['deadline', 'Shipping the tax update in nine days', 'Delivery under deadline', ['delivery', 'pressure', 'prioritisation'], false, [
    'A tax rule changed with two weeks of notice, and our invoices had to follow it by the first of the month.',
    'As the engineer closest to billing, I had to get a correct change out on time.',
    'I listed every invoice path, cut the work to the three the rule touched, wrote tests from the official examples first and shipped behind a flag.',
    'We released in nine days, two days early, and finance found no wrong invoices in the first month.']],
  ['scope', 'Cutting the dashboard to ship', 'Prioritisation', ['prioritisation', 'decision', 'customer'], false, [
    'Sales wanted a new analytics dashboard with twelve charts for a conference demo in three weeks.',
    'I had to decide what we could build well in that time.',
    'I asked five customers which numbers they checked every week, built the four charts they named and put the rest on a public roadmap.',
    'The demo went ahead on time, and those four charts now get 80% of dashboard views.']],
  ['rescue', 'Rescuing the mobile release', 'Mobile delivery', ['delivery', 'pressure', 'teamwork'], false, [
    'Two days before an app store deadline, our Android build crashed on start-up on older phones.',
    'With the two other mobile developers, I had to find the cause and still hit the date.',
    'We split the device list three ways, bisected the last twenty commits and found a library that had dropped Android 8. I pinned the older version and added a start-up test on an emulator.',
    'The release went out on time, and crash-free sessions stayed above 99.6%.']],
  ['cost', 'Halving the cloud bill', 'Cost reduction', ['initiative', 'ownership', 'decision'], false, [
    'Our monthly cloud bill had doubled in a year, and nobody could say why.',
    'I offered to find the waste without slowing the product teams down.',
    'I tagged every resource by team, found idle staging clusters and oversized databases, and set up a weekly cost report in Slack.',
    'We cut the bill by 46%, about 11 lakh rupees a month, within one quarter.']],
  ['perf', 'The slow search page', 'Performance', ['quality', 'customer', 'ownership'], true, [
    'Customers said product search felt slow, and support had a saved reply for it.',
    'I took the ticket and set a target of results in under 300 milliseconds.',
    'I traced requests end to end, added an index for the two most used filters, cached the facet counts and removed a duplicate API call from the page.',
    'Median search time fell from 1.8 seconds to 240 milliseconds, and support retired the saved reply.']],
  ['flag', 'Releasing behind feature flags', 'Release engineering', ['quality', 'delivery', 'initiative'], false, [
    'Every big release meant a long night for my team and at least one rollback.',
    'I wanted releases to be boring, without asking for a new tool budget.',
    'I added a small feature-flag module, showed the team how to merge unfinished work switched off and wrote a checklist for turning a flag on for 5% of users first.',
    'Over the next six months we had one rollback instead of eight, and releases moved into working hours.']],
  ['security', 'Closing the leaked key', 'Security', ['pressure', 'ownership', 'communication'], false, [
    'A scanner found a key for our payment provider in a public fork of one of our repositories.',
    'I had to revoke it without breaking live payments.',
    'I issued a new key, deployed it to all three services, revoked the old one and wrote a short incident note. Then I turned on secret scanning for every repository.',
    'The key was dead within 40 minutes of the alert with no failed payments, and scanning has caught three more since.']],
  ['api', 'Designing the partner API', 'API design', ['decision', 'customer', 'quality'], false, [
    'Three partners wanted to pull order data from us, each in a different format.',
    'I was asked to design one API they could all use.',
    'I interviewed each partner, wrote an OpenAPI draft and ran it past them before coding, with cursor pagination and idempotency keys.',
    'All three partners went live within six weeks, and integration tickets now average two a month.']],
];
