// Sample stories about code quality, mistakes and learning. [id, title, requirement, tags, pinned, [situation, task, action, result], extra]
export const CRAFT = [
  ['testing', 'Taming the flaky tests', 'Testing', ['quality', 'ownership', 'teamwork'], false, [
    'About one build in five failed on tests that passed when re-run, so people ignored red builds.',
    'I wanted the team to trust the build again.',
    'I logged every failure for two weeks, found that most came from eight tests sharing one database, gave each test its own data and quarantined the rest with a ticket each.',
    'Flaky failures fell from 20% of builds to under 1%, and we made the checks required.']],
  ['legacy', 'Learning an Elixir codebase in a week', 'Learning a new stack', ['learning', 'pressure', 'quality'], false, [
    'I joined a team whose only Elixir developer was leaving in a week.',
    'I had to be able to support the service on my own.',
    'I read the code with him for an hour a day, wrote down every surprise as a test and drew a map of the processes and their messages.',
    'I handled the next three incidents alone, and the 25 tests I wrote became the start of the team suite.']],
  ['a11y', 'Making sign-up work with a screen reader', 'Accessibility', ['quality', 'customer', 'learning'], false, [
    'A blind user wrote to say she could not finish our sign-up form.',
    'I wanted to fix her problem and stop it happening again.',
    'I tested the form with a screen reader, fixed missing labels and the focus order, and added automated accessibility checks to our pipeline.',
    'She signed up the next day, and the checks have blocked 17 accessibility bugs since.']],
  ['data', 'The pipeline that lost a day of data', 'Data pipelines', ['failure', 'ownership', 'quality'], false, [
    'A nightly job I wrote silently skipped a day of events when the source file arrived late.',
    'I had to recover the data and make sure it could never fail quietly again.',
    'I backfilled the missing day, told the analysts which reports were affected, and made the job wait for the file and alert when it is missing.',
    'The data was back within four hours, and the alert has caught two late files since.']],
  ['mistake', 'The clean-up script that deleted test accounts', 'Owning a mistake', ['failure', 'communication', 'learning'], false, [
    'A clean-up script I ran deleted 300 test accounts the QA team relied on.',
    'I needed to restore them and own the mistake openly.',
    'I told the QA lead within ten minutes, restored the accounts from the nightly backup and added a dry-run mode and a second reviewer for any script that deletes data.',
    'QA lost half a day instead of a week, and no clean-up script has deleted the wrong rows since.']],
  ['refactor', 'Breaking up the 3,000-line file', 'Code quality', ['quality', 'initiative', 'teamwork'], false, [
    'Every pricing change touched one 3,000-line file, and two people were afraid to edit it.',
    'I wanted the code safe to change without stopping feature work.',
    'I wrote characterisation tests first, then moved one rule at a time into small modules over six weeks, each in a small reviewed change.',
    'The file shrank to 400 lines, and pricing reviews went from three days to one.']],
  ['ml', 'Shipping a model people trusted', 'Machine learning', ['customer', 'communication', 'delivery'], false, [
    'Our support agents ignored a ticket-routing model because they could not see why it chose a queue.',
    'I had to make the model useful, not just accurate.',
    'I showed the top three reasons for each prediction in the ticket view and let agents correct it with one click, feeding the corrections back into training.',
    'Agents accepted 85% of routings within a month, and first response time fell by 3 hours.']],
  ['oncall', 'Rewriting the on-call runbook', 'Incident response', ['pressure', 'teamwork'], false, [
    'Our runbook was a wiki page last edited two years ago.',
    'I wanted the next person paged at night to know what to do.',
    'I rewrote it as one page per alert, each with the checks to run and who to call.',
    '']],
  ['volunteer', 'Weekend project for a food bank', 'Volunteer work', ['initiative', 'customer'], false, [
    'A local food bank tracked deliveries on paper and kept losing track of them.',
    'I offered to build something simple at weekends.',
    'I built a small web form and a printable daily list, and showed the volunteers how to use them.',
    'Volunteers said deliveries finally felt under control.'], { noNumber: true, change: 'Families stopped calling to ask where their food was.' }],
];
