/** Wording, figures and rounds for the 3-step game on the Home section. */

export type Login = {
  /** First line: the time and the computer. */
  where: string
  /** Second line: how the password went. */
  password: string
  /** Only on the attack: one short sentence that explains it. */
  attack?: string
}

export const game = {
  title: 'Finding one hacker is easy. Until there’s too much to check.',

  // Step 1: three logins
  instructions: 'Start with 3 logins. Which one is the hacker?',
  right: 'You got it.',
  wrong: 'Not that one.',
  toProblem: 'Now try 196,769',
  loginsNote: 'Simplified demo with made-up logins.',

  // Step 2: the wall of activity. The number counts hour-long windows of user activity, not logins.
  windows: 196_769,
  windowsLabel: 'windows of user activity',
  problem:
    'This is the real problem. Security teams get far more activity than people can check, so real attacks get missed.',
  toSolution: 'Let Cerberus sort it',
  windowsNote: '196,769 hour-long windows of user activity. The lines shown are made up.',

  // Step 3: what Cerberus leaves
  /** Share of the wall that fades away. */
  cut: 0.789,
  solution: 'Cerberus cut the review load by 78.9% and still caught 82.1% of the attack events in the test data.',
  link: 'See how Cerberus works',
  restart: 'Start again',
  /** The project card the link opens: its file name without .ts */
  project: 'cerberus',
}

/**
 * Each round has 3 logins and exactly 1 attack. The attack is always a new computer, many wrong
 * passwords and an odd hour together. The other two have at most one small oddity.
 * Neighbouring rounds, and the last and first, have the attack in a different place.
 */
export const rounds: Login[][] = [
  [
    { where: '9:05 AM, on Maya’s own laptop.', password: 'Password right the first time.' },
    {
      where: '3:12 AM, on a computer Maya has never used.',
      password: '9 wrong passwords first.',
      attack: 'A new computer, 9 wrong passwords and 3 AM together look like a break-in.',
    },
    { where: '11:30 PM, on Maya’s own laptop.', password: '1 wrong password first.' },
  ],
  [
    { where: '8:47 AM, on Maya’s own laptop.', password: '2 wrong passwords first.' },
    { where: '1:15 PM, on Maya’s office computer.', password: 'Password right the first time.' },
    {
      where: '2:40 AM, on a computer Maya has never used.',
      password: '14 wrong passwords first.',
      attack: 'Someone guessed 14 times on a new computer while Maya was probably asleep.',
    },
  ],
  [
    {
      where: '4:26 AM, on a computer Maya has never used.',
      password: '11 wrong passwords first.',
      attack: '11 wrong passwords on a new computer at 4 AM look like someone guessing.',
    },
    { where: '10:20 AM, on Maya’s office computer.', password: '1 wrong password first.' },
    { where: '7:55 PM, on Maya’s own laptop.', password: 'Password right the first time.' },
  ],
  [
    { where: '10:50 PM, on Maya’s own laptop.', password: 'Password right the first time.' },
    { where: '9:32 AM, on Maya’s office computer.', password: '2 wrong passwords first.' },
    {
      where: '1:58 AM, on a computer Maya has never used.',
      password: '20 wrong passwords first.',
      attack: 'It took 20 wrong passwords, on a new computer, in the middle of the night.',
    },
  ],
  [
    {
      where: '3:35 AM, on a computer Maya has never used.',
      password: '8 wrong passwords first.',
      attack: 'A new computer, 8 wrong passwords and the middle of the night together look like a break-in.',
    },
    { where: '6:40 AM, on Maya’s own laptop.', password: 'Password right the first time.' },
    { where: '2:10 PM, on Maya’s office computer.', password: '1 wrong password first.' },
  ],
]
