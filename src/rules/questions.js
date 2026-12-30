/** Thirty questions in six groups. Tags match the tags offered in the story editor. */
const group = (name, rows) => rows.map(([text, ...tags], i) => ({ id: `${name.split(' ')[0].toLowerCase()}-${i + 1}`, group: name, text, tags }));

export const TAGS = ['ownership', 'initiative', 'conflict', 'communication', 'failure', 'learning', 'leadership', 'mentoring', 'delivery', 'pressure', 'prioritisation', 'teamwork', 'decision', 'customer', 'quality'];

export const QUESTIONS = [
  ...group('Ownership', [
    ['Tell me about a problem nobody asked you to fix, but you fixed anyway.', 'ownership', 'initiative'],
    ['Describe a time you stayed with a piece of work after it was shipped.', 'ownership', 'quality'],
    ['When did you take charge of something that had no clear owner?', 'ownership', 'leadership'],
    ['Tell me about a shortcut you refused to take.', 'ownership', 'quality', 'decision'],
    ['Describe the last time you improved a process that slowed your team down.', 'initiative', 'teamwork'],
  ]),
  ...group('Conflict', [
    ['Tell me about a time you disagreed with a technical decision.', 'conflict', 'decision'],
    ['Describe a difficult conversation you had with a colleague.', 'conflict', 'communication'],
    ['When did two people want opposite things from you?', 'conflict', 'prioritisation'],
    ['Tell me about feedback you gave that was hard to hear.', 'conflict', 'communication', 'mentoring'],
    ['Describe a time you changed your mind during an argument about the work.', 'conflict', 'learning'],
  ]),
  ...group('Failure', [
    ['Tell me about a mistake that reached production or a customer.', 'failure', 'ownership', 'customer'],
    ['Describe a project that did not deliver what you hoped.', 'failure', 'delivery'],
    ['When did you misjudge how long something would take?', 'failure', 'prioritisation'],
    ['Tell me about a decision you would make differently now.', 'failure', 'decision', 'learning'],
    ['Describe a time you asked for help later than you should have.', 'failure', 'communication'],
  ]),
  ...group('Leadership', [
    ['Tell me about a time you led without the title.', 'leadership', 'initiative'],
    ['Describe how you helped someone on your team grow.', 'leadership', 'mentoring'],
    ['When did you have to bring a doubtful team with you?', 'leadership', 'communication', 'conflict'],
    ['Tell me about a hard trade-off you made on behalf of others.', 'leadership', 'decision'],
    ['Describe a time you made a team work better together.', 'leadership', 'teamwork'],
  ]),
  ...group('Delivery under pressure', [
    ['Tell me about the tightest deadline you have met.', 'delivery', 'pressure'],
    ['Describe an outage or incident you helped to resolve.', 'pressure', 'ownership', 'customer'],
    ['When did you cut scope to ship on time?', 'delivery', 'prioritisation', 'decision'],
    ['Tell me about a week when everything was urgent.', 'pressure', 'prioritisation'],
    ['Describe a release you rescued.', 'delivery', 'pressure', 'teamwork'],
  ]),
  ...group('Learning', [
    ['Tell me about something you had to learn very quickly.', 'learning', 'pressure'],
    ['Describe feedback that changed how you work.', 'learning', 'communication'],
    ['When did you teach yourself a tool to solve a real problem?', 'learning', 'initiative'],
    ['Tell me about a time a customer taught you something about your product.', 'learning', 'customer'],
    ['Describe how you made sense of code you had never seen.', 'learning', 'quality'],
  ]),
];
