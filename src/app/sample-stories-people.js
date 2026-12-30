// Sample stories about working with people. [id, title, requirement, tags, pinned, [situation, task, action, result]]
export const PEOPLE = [
  ['conflict', 'Disagreeing about the rewrite', 'Conflict resolution', ['conflict', 'decision', 'communication'], false, [
    'My tech lead wanted to rewrite our billing service in a new language, and I thought the risk was too high.',
    'I needed to make my case without turning it into a fight.',
    'I asked for an hour to compare both options against three criteria we agreed first: risk, time and hiring. I wrote it up and suggested rewriting one small module as a trial.',
    'We ran the trial for a month, kept the old stack for the rest, and shipped the billing changes eight weeks sooner.']],
  ['stakeholder', 'Saying no to the VP', 'Stakeholder management', ['communication', 'prioritisation', 'conflict'], false, [
    'A vice-president asked my team for a custom report for one large client in the middle of a release.',
    'I had to protect the release without losing the client.',
    'I showed him what the report would push back, offered a CSV export the client could use that week and booked the full report for the next sprint.',
    'The client took the export, the release went out on schedule and the report shipped two weeks later.']],
  ['crossteam', 'Getting two teams to share one service', 'Cross-team collaboration', ['teamwork', 'communication', 'leadership'], true, [
    'Two teams had each built their own notification service, and users were getting duplicate emails.',
    'I wanted one service without either team feeling it had lost.',
    'I mapped what each service did, ran a joint workshop and proposed keeping the delivery engine from one and the templates from the other.',
    'We merged them in a quarter, duplicate emails dropped to zero and we retired 6,000 lines of code.']],
  ['hiring', 'Fixing our interview loop', 'Hiring', ['leadership', 'quality', 'teamwork'], false, [
    'My team took seven weeks to hire, and candidates often dropped out before the offer.',
    'I volunteered to make the loop faster and fairer.',
    'I replaced the take-home task with a 90-minute pairing session, wrote a scoring guide for each round and trained six interviewers.',
    'Time to offer fell from seven weeks to three, and four of the next five offers were accepted.']],
  ['feedback', 'Feedback I did not want to hear', 'Receiving feedback', ['learning', 'communication', 'failure'], false, [
    'In my first review as a senior engineer, my manager said my code reviews felt harsh to juniors.',
    'I wanted to keep high standards but change how they landed.',
    'I asked two juniors for examples, started each review with what worked and turned orders into questions. For big reviews I offered a short call.',
    'In the next team survey, my review score went from 3.1 to 4.4 out of 5.']],
  ['onboarding', 'Writing the onboarding guide', 'Documentation', ['mentoring', 'initiative', 'teamwork'], false, [
    'New engineers took about a month to make their first change in production.',
    'I wanted to cut that without adding meetings.',
    'I wrote a step-by-step setup guide, a map of our services and a list of starter tickets, and asked each new joiner to fix one thing in the guide.',
    'The next four joiners shipped their first change in six days on average.']],
  ['unblock', 'Unblocking the design team', 'Collaboration with design', ['teamwork', 'customer', 'communication'], false, [
    'Designers waited a week for each prototype because engineering had no time to build them.',
    'I wanted them testing ideas with users sooner.',
    'I set up a shared component library in Storybook and ran two sessions teaching designers to change copy and layout themselves.',
    'Prototype turnaround went from a week to a day, and they tested twelve ideas that quarter instead of three.']],
  ['lead', 'Leading the queue migration without the title', 'Technical leadership', ['leadership', 'initiative', 'delivery'], false, [
    'My team had to move twenty services off an old message queue, and no one was named to lead it.',
    'I offered to coordinate while still writing code.',
    'I made a tracker, gave each service an owner, ran a fifteen-minute check-in twice a week and wrote the migration script everyone reused.',
    'We moved all twenty services in ten weeks, two weeks before the vendor ended support.']],
  ['customer', 'The customer who taught us about offline', 'Customer focus', ['customer', 'learning', 'quality'], false, [
    'A field-sales customer kept reporting lost orders that we could not reproduce.',
    'I wanted to see how their reps really used the app.',
    'I spent a day with two of their reps and watched them lose signal in warehouses. I added an offline queue that kept orders and sent them when the phone reconnected.',
    'Lost-order reports dropped from about 30 a month to none, and the customer renewed for three years.']],
];
