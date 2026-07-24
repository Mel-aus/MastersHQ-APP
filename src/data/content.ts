// Content ported verbatim from design_handoff_mhq_athlete_app/MHQ Athlete App.dc.html
// (the `Component` logic class: stageDefs, workout data, STD loads matrix, MOVES, videoRules).
// Verify against mastershq.com.au before shipping — see handoff README "Assets".

export type Division = 'RX' | 'Intermediate';
export type WorkoutDivisionKey = 'RX' | 'INT' | 'SC';

export const CHAMPIONSHIP_START_ISO = '2026-08-29T06:30:00+10:00';

export interface Notification {
  icon: string;
  title: string;
  body: string;
  time: string;
}

export const notifications: Notification[] = [
  {
    icon: 'Megaphone',
    title: 'Championship heat schedule live',
    body: 'Check-in times and session blocks for Seaworks Williamstown are now posted.',
    time: '2h',
  },
  {
    icon: 'Trophy',
    title: 'Semi Final results final',
    body: 'Top 3 per age category & division from every state/country advance to the Championship.',
    time: '3w',
  },
  {
    icon: 'AirplaneTilt',
    title: 'World Fitness Project invites',
    body: 'Top RX athlete (M & F) 35–55+ at the Championship earns a direct invite to Copenhagen, Dec 17–20.',
    time: '4w',
  },
];

export interface StageDef {
  name: string;
  dates: string;
  status: 'Complete' | 'Next up' | 'Invite only';
  done: boolean;
  lines: string[];
}

export const stageDefs: StageDef[] = [
  {
    name: 'Online Qualifier',
    dates: 'Jan 16 – 31 · 4 workouts · done anywhere',
    status: 'Complete',
    done: true,
    lines: [
      'Workouts released on the MHQ website, Instagram & Facebook',
      'Scores + video submitted via Competition Corner by Jan 31, 10pm AEST',
      'Entry fee $39.95',
      'Top 8 per division & age category in every State/Region advance',
    ],
  },
  {
    name: 'Semi Finals',
    dates: 'Mar – Jun · State & regional events',
    status: 'Complete',
    done: true,
    lines: [
      'VIC: Mar 21 (INT) | 22 (RX) — Aus Fitness Expo',
      'QLD: Anchor Fitness — Jun 27',
      'NSW: BHD Fitness — Jun 27',
      'SA: CrossFit Mount Barker — Jun 21',
      'ACT: CrossFit SFS, Hume — Jun 28',
      'WA: Injustice CrossFit — Jun 20',
      'NZ: CrossFit D-Day — Jun 13',
      'NT, TAS & International: online submission Jun 22–29',
      'Top 3 per age category & division from every state/country advance',
    ],
  },
  {
    name: 'MHQ Championship',
    dates: 'Aug 29–30 · Seaworks Williamstown VIC',
    status: 'Next up',
    done: false,
    lines: [
      'Athlete check-in Friday Aug 28: Intermediate 5:00–5:45 PM, RX 5:45–6:30 PM',
      'Competition days Sat & Sun, 6:30 AM – 6:00 PM',
      'Intermediate compete mornings, RX afternoons',
      'Presentation Sunday 6:00 PM onsite',
      'After party Sunday from 6:30 PM',
    ],
  },
  {
    name: 'World Fitness Project Finals',
    dates: 'Dec 17–20 · Copenhagen, Denmark',
    status: 'Invite only',
    done: false,
    lines: [
      'Top RX athlete (M & F) from 35–39, 40–44, 45–49, 50–54 & 55+ at the Championship receives a direct invitation',
      'Features the newly launched Masters age group divisions',
    ],
  },
];

export const COMPETITION_CORNER_URL =
  'https://competitioncorner.net/events/mastershq-online-qualifier-2026-21e8';
export const LEADERBOARD_URL = 'https://www.mastershq.com.au/leaderboard/';

const briefs = {
  w1: 'https://www.canva.com/design/DAG-PcKFOEs/s613-JqnqwB6bmxN34f_1g/view',
  w2rx: 'https://www.canva.com/design/DAG-Y19nB00/U5ss9dw6Qb2njOuUol57vA/view',
  w2int: 'https://www.canva.com/design/DAG-cxYZsOo/WlVD7PjNgseO4C7oGIAHKQ/view',
  w3rx: 'https://www.canva.com/design/DAG-c8Ty__k/PLKI754FfhwN392JKzuNbQ/view',
  w3int: 'https://www.canva.com/design/DAG-derEDDU/4IUbv1LzGvR3ytG2sFKccQ/view',
  w4: 'https://www.canva.com/design/DAG-eJNtz5s/2kHtQnOQgHo-j2Ytpnc1-w/view',
};
const cards = {
  w1: 'https://www.mastershq.com.au/wp-content/uploads/2026/01/MHQ_26.1-2.pdf',
  w2: 'https://www.mastershq.com.au/wp-content/uploads/2026/01/MHQ_26.2.pdf',
  w3: 'https://www.mastershq.com.au/wp-content/uploads/2026/01/MHQ_26.3-2.pdf',
  w4: 'https://www.mastershq.com.au/wp-content/uploads/2026/01/MHQ_26.4.pdf',
};
const timer = (n: number) =>
  'https://wetime.io/competitions/mastershq-online-qualifier/timers/mhq-26-' + n;

interface LoadRow {
  g: string;
  a: string;
  b: string;
}

interface Workout {
  code: string;
  cap: string;
  format: string;
  moves: string[];
  hasLoads: boolean;
  colA?: string;
  colB?: string;
  loads?: LoadRow[];
  note: string | null;
  brief: string;
  card: string;
  timer: string;
}

const w2ByDivision: Record<WorkoutDivisionKey, { moves: string[]; colB: string; loads: LoadRow[]; brief: string }> = {
  RX: {
    moves: [
      'Part A — AMRAP 7 min: 9 Cleans + 9 Lateral Burpees Over Bar',
      'Rest 2 minutes',
      'Part B — For time (9 min cap): 21–15–9 Deadlifts + Handstand Push-Ups',
    ],
    colB: 'Deadlift · HSPU',
    loads: [
      { g: '30–54', a: '60 / 40 kg', b: '100 / 70 kg · ground' },
      { g: '55+', a: '45 / 30 kg', b: '80 / 55 kg · ABMAT' },
    ],
    brief: briefs.w2rx,
  },
  INT: {
    moves: [
      'Part A — AMRAP 7 min: 9 Cleans + 9 Lateral Burpees Over Bar',
      'Rest 2 minutes',
      'Part B — For time (9 min cap): 21–15–9 Deadlifts + Elevated Handstand Push-Ups',
    ],
    colB: 'Deadlift · HSPU',
    loads: [
      { g: '30–54', a: '45 / 30 kg', b: '80 / 55 kg · ABMAT' },
      { g: '55+', a: '35 / 20 kg', b: '60 / 40 kg · ABMAT' },
    ],
    brief: briefs.w2int,
  },
  SC: {
    moves: [
      'Part A — AMRAP 7 min: 9 Cleans + 9 Lateral Burpees Over Bar',
      'Rest 2 minutes',
      'Part B — For time (9 min cap): 21–15–9 Deadlifts + Double DB Shoulder to Overhead',
    ],
    colB: 'Deadlift · DB S2OH',
    loads: [
      { g: '30–54', a: '35 / 20 kg', b: '60 / 40 kg · DB 15/10' },
      { g: '55+', a: '30 / 15 kg', b: '40 / 30 kg · DB 10/5' },
    ],
    brief: briefs.w2int,
  },
};

const w3ByDivision: Record<WorkoutDivisionKey, { moves: string[]; note: string; brief: string }> = {
  RX: {
    moves: [
      'Ascending ladder: 40 Double-Unders + 10 Chest-to-Bar Pull-Ups',
      'Every 3rd round: +3 Bar Muscle-Ups',
    ],
    note: '60+: 10 Pull-Ups each round, +3 Chest-to-Bar every 3rd round. Tiebreak: time at completion of 3rd round of C2B.',
    brief: briefs.w3rx,
  },
  INT: {
    moves: ['Ascending ladder: 40 Double-Unders + 8 Pull-Ups', 'Every 3rd round: +3 Toes-to-Bar'],
    note: 'Tiebreak: time at completion of the 3rd round of pull-ups.',
    brief: briefs.w3int,
  },
  SC: {
    moves: ['Ascending ladder: 40 Single-Unders + 10 Ring Rows', 'Every 3rd round: +3 Knee Raises'],
    note: 'Tiebreak: time at completion of the 3rd round of ring rows.',
    brief: briefs.w3int,
  },
};

export function getWorkouts(wdiv: WorkoutDivisionKey): Workout[] {
  const w2 = w2ByDivision[wdiv];
  const w3 = w3ByDivision[wdiv];
  return [
    {
      code: 'MHQ 26.1',
      cap: 'Cap 22:00',
      format: '4 rounds for time · all divisions',
      moves: ['20 / 16 Calorie Row (M/F)', '30 Wall Balls', '20 Double Dumbbell Step-Ups'],
      hasLoads: false,
      note: null,
      brief: briefs.w1,
      card: cards.w1,
      timer: timer(1),
    },
    {
      code: 'MHQ 26.2a & 2b',
      cap: 'A 7:00 · B cap 9:00',
      format: 'Couplet + rest + descending triplet',
      moves: w2.moves,
      hasLoads: true,
      colA: 'Clean',
      colB: w2.colB,
      loads: w2.loads,
      note: null,
      brief: w2.brief,
      card: cards.w2,
      timer: timer(2),
    },
    {
      code: 'MHQ 26.3',
      cap: 'Cap 10:00',
      format: 'Ascending ladder',
      moves: w3.moves,
      hasLoads: false,
      note: w3.note,
      brief: w3.brief,
      card: cards.w3,
      timer: timer(3),
    },
    {
      code: 'MHQ 26.4',
      cap: '5:00 window',
      format: 'Max lift · all divisions',
      moves: ['1-Rep Max Snatch — 5 minutes to establish a 1RM'],
      hasLoads: false,
      note: null,
      brief: briefs.w4,
      card: cards.w4,
      timer: timer(4),
    },
  ];
}

export const workoutDivisionOptions: { key: WorkoutDivisionKey; label: string }[] = [
  { key: 'RX', label: 'RX' },
  { key: 'INT', label: 'Intermediate' },
  { key: 'SC', label: 'Scaled' },
];

export interface StdAgeGroup {
  label: string;
  loads: [string, string][];
  gym: string;
  note: string | null;
}

export const STD: Record<WorkoutDivisionKey, StdAgeGroup[]> = {
  RX: [
    {
      label: '30–54',
      loads: [
        ['Kettlebell Swing', '24 / 16 kg'],
        ['Wall Ball', '9 / 6 kg'],
        ['Snatch (Power/Full)', '50 / 35 kg'],
        ['Clean (Power/Full)', '60 / 45 kg'],
        ['Jerk', '60 / 45 kg'],
        ['Thrusters', '40 / 30 kg'],
      ],
      gym: 'Also: Burpee, Row, Assault Bike, Run, Swim, Sit-Up, Double Under, Box Jump 24/20", Pull-Up, Chest-to-Bar, Toes-to-Bar, Handstand Push-Up, Rope Climb, Bar/Ring Muscle-Up, Squats & Pistols (varied).',
      note: null,
    },
    {
      label: '55–64',
      loads: [
        ['Kettlebell Swing', '24 / 16 kg'],
        ['Wall Ball', '9 / 6 kg'],
        ['Snatch (Power/Full)', '45 / 30 kg'],
        ['Clean (Power/Full)', '55 / 40 kg'],
        ['Jerk', '55 / 40 kg'],
        ['Thrusters', '45 / 30 kg'],
      ],
      gym: 'Also: Burpee, Row, Assault Bike, Run, Swim, Sit-Ups, Double Unders, Box Jump 24/20", Pull-Up, Chest-to-Bar, Toes-to-Bar, Rope Climb, Bar/Ring Muscle-Up, Squats & Pistols (varied).',
      note: 'Handstand Push-Ups on ABMAT. Box jumps & burpees: may step.',
    },
    {
      label: '65+',
      loads: [
        ['Kettlebell Swing', '20 / 16 kg'],
        ['Wall Ball', '9 / 6 kg'],
        ['Snatch (Power/Full)', '40 / 25 kg'],
        ['Clean (Power/Full)', '50 / 35 kg'],
        ['Jerk', '50 / 35 kg'],
        ['Thrusters', '35 / 25 kg'],
      ],
      gym: 'Also: Row, Assault Bike, Run, Swim, Sit-Ups, Double Unders, Pull-Up, Chest-to-Bar, Toes-to-Bar, Rope Climb, Bar/Ring Muscle-Up, Squats (varied).',
      note: 'Burpees & box jumps 24/20": may step. Handstand Push-Ups on ABMAT.',
    },
  ],
  INT: [
    {
      label: '30–54',
      loads: [
        ['Kettlebell Swing', '24 / 16 kg'],
        ['Wall Ball', '9 / 6 kg'],
        ['Snatch (Power/Full)', '45 / 30 kg'],
        ['Clean (Power/Full)', '55 / 40 kg'],
        ['Jerk', '55 / 40 kg'],
        ['Thrusters', '35 / 25 kg'],
      ],
      gym: 'Also: Burpee, Row, Assault Bike, Run, Swim, Sit-Up, Double Under, Box Jump 24/20", Pull-Up, Chest-to-Bar, Toes-to-Bar, Rope Climb, Squats (varied).',
      note: 'Handstand Push-Ups on ABMAT.',
    },
    {
      label: '55–64',
      loads: [
        ['Kettlebell Swing', '24 / 16 kg'],
        ['Wall Ball', '9 / 6 kg'],
        ['Snatch (Power/Full)', '40 / 25 kg'],
        ['Clean (Power/Full)', '50 / 35 kg'],
        ['Jerk', '50 / 35 kg'],
        ['Thrusters', '40 / 25 kg'],
      ],
      gym: 'Also: Burpee, Row, Assault Bike, Run, Swim, Sit-Ups, Double Unders, Box Jump 24/20", Pull-Up, Chest-to-Bar, Toes-to-Bar, Rope Climb, Squats (varied).',
      note: 'Handstand Push-Ups on ABMAT.',
    },
    {
      label: '65+',
      loads: [
        ['Kettlebell Swing', '16 / 12 kg'],
        ['Wall Ball', '6 / 3 kg'],
        ['Snatch (Power/Full)', '35 / 20 kg'],
        ['Clean (Power/Full)', '45 / 30 kg'],
        ['Jerk', '45 / 30 kg'],
        ['Thrusters', '30 / 20 kg'],
      ],
      gym: 'Also: Row, Assault Bike, Run, Swim, Sit-Ups, Double Unders, Pull-Up, Chest-to-Bar, Toes-to-Bar, Rope Climb, Squats (varied).',
      note: 'Burpees & box jumps: may step. Handstand Push-Ups on ABMAT.',
    },
  ],
  SC: [
    {
      label: '30–49',
      loads: [
        ['Kettlebell Swing', '16 / 12 kg'],
        ['Wall Ball', '9/6 or 6/3 kg'],
        ['Snatch (Power/Full)', '35 / 25 kg'],
        ['Clean (Power/Full)', '40 / 25 kg'],
        ['Jerk', '40 / 25 kg'],
        ['Thrusters', '30 / 20 kg'],
      ],
      gym: 'Also: Burpee (may step), Row, Assault Bike, Run, Swim, Sit-Up, Single Skip, Step-Up, Ring Row, Squat, Leg/Knee Raise.',
      note: null,
    },
    {
      label: '55–64',
      loads: [
        ['Kettlebell Swing', '16 / 12 kg'],
        ['Wall Ball', '6 / 3 kg'],
        ['Snatch (Power/Full)', '30 / 20 kg'],
        ['Clean (Power/Full)', '40 / 25 kg'],
        ['Jerk', '40 / 25 kg'],
        ['Thrusters', '30 / 20 kg'],
      ],
      gym: 'Also: Burpee (may step), Row, Assault Bike, Run, Swim, Sit-Up, Single Skip, Step-Up, Ring Row, Squat (varied), Leg/Knee Raise.',
      note: null,
    },
    {
      label: '65+',
      loads: [
        ['Kettlebell Swing', '12 / 9 kg'],
        ['Wall Ball', '6 / 3 kg'],
        ['Snatch (Power/Full)', '25 / 15 kg'],
        ['Clean (Power/Full)', '30 / 20 kg'],
        ['Jerk', '30 / 20 kg'],
        ['Thrusters', '25 / 15 kg'],
      ],
      gym: 'Also: Burpee (may step and down), Row, Assault Bike, Run, Swim, Sit-Up, Single Skip, Step-Up, Ring Row, Squat, Knee Raise.',
      note: null,
    },
  ],
};

export const standardsDivisionOptions: { key: WorkoutDivisionKey; label: string }[] = [
  { key: 'RX', label: 'RX' },
  { key: 'INT', label: 'Intermediate' },
  { key: 'SC', label: 'Scaling options' },
];

export const MOVES: [string, string[]][] = [
  [
    'Thruster',
    [
      'Barbell starts from the ground — power clean into a thruster, or full squat clean into the thruster.',
      'Hip crease below the top of the knee at the bottom; knees, hips and arms fully extended at the top with the bar over mid-foot.',
      'Front squat + push press permitted; a push jerk is a no-rep.',
    ],
  ],
  [
    'Wall Ball',
    [
      'Ball taken from the bottom of a squat, hip crease below the knee.',
      'Centre of the ball must hit at or above the specified target height — lower or missing the wall is a no-rep.',
    ],
  ],
  [
    'Chest-to-Bar Pull-Up',
    [
      'Arms fully extended at the bottom.',
      'Chest clearly makes contact with the bar below the collarbone at the top.',
      'Any pull-up style is allowed provided standards are met.',
    ],
  ],
  [
    'Bar Muscle-Up',
    [
      'Begins in a dead hang with arms fully extended, feet off the ground.',
      'At the top, elbows fully locked out while supporting yourself above the bar.',
    ],
  ],
  [
    'Toes-to-Bar',
    [
      'From a full hang, both feet touch the bar together, inside the hands.',
      'Arms and hips fully extended at the bottom; feet brought back behind the line of the bar.',
    ],
  ],
  [
    'Handstand Push-Up',
    [
      'Hands within a 36" × 24" box on the floor.',
      'Starts at the top of a handstand, arms locked out, heels on the wall; head touches the ground at the bottom.',
      'Kipping allowed. ABMAT permitted for RX 55–65+.',
    ],
  ],
  [
    'Burpee Over Bar (Lateral)',
    [
      'Performed side-on to the bar; chest and hips touch the ground at the bottom.',
      'Jump with both feet over the bar. Intermediate and RX 55–65+ may step over.',
    ],
  ],
  [
    'Box Jump',
    [
      'Two-foot jump onto the box; hips and knees open fully in control on top.',
      'Intermediate and RX 55–65+ may step up. Jump or step down.',
    ],
  ],
  [
    'Deadlift',
    [
      'Bar starts on and touches the ground between reps; arms straight throughout.',
      'Knees and hips fully extended at the top, shoulders behind the bar.',
      'Hands outside the knees — sumo not allowed. Belts permitted.',
    ],
  ],
  [
    'Double Under',
    [
      'Rope passes twice around the body in a forward motion with one jump.',
      'Rope must clear the feet twice for the rep to count.',
    ],
  ],
  [
    'Kettlebell Swing',
    [
      'Hips and knees fully extended at the top, arms straight, ears visible.',
      'Bell passes behind the mid-foot at the bottom; no high-pull and press out.',
    ],
  ],
  [
    'Power Clean',
    [
      'Bar travels from the ground to the shoulders, received above a parallel squat.',
      'Finishes racked on the shoulders, elbows in front of the bar, hips and knees fully extended.',
    ],
  ],
];

export const videoRules: string[] = [
  'State your name, age, category, division and state before starting; show all equipment and loads on camera.',
  'A running clock must be visible for the entire workout (WeTime app recommended).',
  'Stay in frame for the full workout — videos must be uncut and unedited, with a time & date stamp.',
  'Film from an angle where all movements are clearly visible; fisheye lenses are rejected.',
  'Altered equipment or movements result in penalties.',
];

export interface SeasonProgress {
  icon: string;
  color: 'done' | 'next' | 'future';
  name: string;
  detail: string;
}

export function getMySeason(division: Division, ageGroup: string): SeasonProgress[] {
  return [
    { icon: 'CheckCircle', color: 'done', name: 'Online Qualifier', detail: '4 workouts submitted · Top 8 — advanced' },
    {
      icon: 'CheckCircle',
      color: 'done',
      name: 'VIC Semi Final · Aus Fitness Expo',
      detail: 'Top 3 in ' + division + ' ' + ageGroup + ' — qualified',
    },
    { icon: 'FlagCheckered', color: 'next', name: 'MHQ Championship', detail: 'Aug 29–30 · Seaworks Williamstown' },
    { icon: 'AirplaneTilt', color: 'future', name: 'World Fitness Project Finals', detail: 'Copenhagen · top RX athlete per age group' },
  ];
}
