export interface PracticeLine {
  id: string;
  prospect: string; // what the simulated prospect says
  options: { id: string; text: string; good: boolean; feedback: string }[];
}

export interface PracticeScenario {
  id: string;
  title: string;
  description: string;
  lines: PracticeLine[];
}

export const PRACTICE_SCENARIOS: PracticeScenario[] = [
  {
    id: 'helpful_receptionist',
    title: 'Helpful receptionist',
    description: 'Answers quickly and is glad to point you in the right direction.',
    lines: [
      {
        id: 'l1',
        prospect: '"Front desk, this is Maria."',
        options: [
          { id: 'a', text: 'Hey, who am I speaking with?', good: true, feedback: 'Good — you already have her name from the greeting, so you can skip straight to a natural next line.' },
          { id: 'b', text: 'Hi, can you transfer me to whoever handles your vehicles?', good: false, feedback: 'This skips building rapport and treats her like an obstacle rather than a person.' },
        ],
      },
      {
        id: 'l2',
        prospect: '"Sure, how can I help?"',
        options: [
          { id: 'a', text: 'Who normally handles your company vehicles?', good: true, feedback: 'Right — a simple routing question before explaining anything about your company.' },
          { id: 'b', text: 'We offer unlimited mileage and no money down, is that something you need?', good: false, feedback: 'Pitching a receptionist before you even know who the decision-maker is.' },
        ],
      },
    ],
  },
  {
    id: 'protective_gatekeeper',
    title: 'Protective gatekeeper',
    description: 'Cautious about putting sales calls through.',
    lines: [
      {
        id: 'l1',
        prospect: '"What is this regarding?"',
        options: [
          { id: 'a', text: 'I help businesses with commercial vehicles — could you let me know who normally handles that?', good: true, feedback: 'Calm, short, and non-defensive.' },
          { id: 'b', text: 'It\'s important, I really need to speak to someone in charge.', good: false, feedback: 'Sounds pushy and can make a gatekeeper more protective, not less.' },
        ],
      },
    ],
  },
  {
    id: 'busy_owner',
    title: 'Busy owner',
    description: 'Answered the phone but is clearly in the middle of something.',
    lines: [
      {
        id: 'l1',
        prospect: '"This isn\'t a great time, I\'m kind of slammed."',
        options: [
          { id: 'a', text: 'No problem — when would be a better time for a five-minute call?', good: true, feedback: 'Respects the time constraint and asks for a specific slot.' },
          { id: 'b', text: 'This will only take two minutes, I promise.', good: false, feedback: 'Ignoring the stated constraint tends to backfire and feels pushy.' },
        ],
      },
    ],
  },
  {
    id: 'owner_cash',
    title: 'Owner who pays cash',
    description: 'Prefers to buy vehicles outright.',
    lines: [
      {
        id: 'l1',
        prospect: '"We just pay cash for everything, keeps it simple."',
        options: [
          { id: 'a', text: 'What makes cash the best fit for you?', good: true, feedback: 'Curious, not corrective — you\'re not telling them cash is wrong.' },
          { id: 'b', text: 'Financing would actually save you more money long-term.', good: false, feedback: 'This is an unsupported financial claim and argues with their preference.' },
        ],
      },
    ],
  },
  {
    id: 'owner_no_need',
    title: 'Owner with no immediate need',
    description: 'Fleet is fine for now.',
    lines: [
      {
        id: 'l1',
        prospect: '"Honestly we\'re not looking at anything right now."',
        options: [
          { id: 'a', text: 'That makes sense — when do you think the next vehicle decision could realistically come up?', good: true, feedback: 'Keeps the relationship warm and finds a realistic timeline.' },
          { id: 'b', text: 'Are you sure? A lot of people say that and then need something within weeks.', good: false, feedback: 'Sounds skeptical of their answer and slightly confrontational.' },
        ],
      },
    ],
  },
  {
    id: 'small_business_owner',
    title: 'Small business owner',
    description: 'Only has a couple of vehicles.',
    lines: [
      {
        id: 'l1',
        prospect: '"We\'re pretty small, only got two trucks."',
        options: [
          { id: 'a', text: 'That\'s completely fine — when you eventually need the next one, who normally handles everything?', good: true, feedback: 'Validates them and keeps discovery going instead of writing them off.' },
          { id: 'b', text: 'Oh, we usually work with bigger fleets.', good: false, feedback: 'Dismissive — closes the door on a relationship that could matter later.' },
        ],
      },
    ],
  },
  {
    id: 'growing_owner',
    title: 'Growing owner',
    description: 'Adding vehicles as the business expands.',
    lines: [
      {
        id: 'l1',
        prospect: '"We\'ve actually been adding trucks pretty steadily this year."',
        options: [
          { id: 'a', text: 'How many vehicles are you running now?', good: true, feedback: 'Grounds the conversation in a concrete number before going further.' },
          { id: 'b', text: 'Great, want to hop on a Zoom this week?', good: false, feedback: 'Jumping to a Zoom before discovering a specific reason.' },
        ],
      },
    ],
  },
  {
    id: 'fm_vendor',
    title: 'Fleet manager with a vendor',
    description: 'Has an existing relationship they like.',
    lines: [
      {
        id: 'l1',
        prospect: '"We\'ve got a vendor we\'ve used for years."',
        options: [
          { id: 'a', text: 'That makes sense — what do you value most about that relationship?', good: true, feedback: 'Respects the relationship instead of trying to displace it.' },
          { id: 'b', text: 'We could probably beat their pricing.', good: false, feedback: 'Leads with an unverified price claim instead of understanding the relationship.' },
        ],
      },
    ],
  },
  {
    id: 'fm_leasing',
    title: 'Fleet manager already leasing',
    description: 'Runs a leased fleet today.',
    lines: [
      {
        id: 'l1',
        prospect: '"Everything we run is leased already."',
        options: [
          { id: 'a', text: 'What do you like or dislike about your current lease?', good: true, feedback: 'Open, non-judgmental discovery question.' },
          { id: 'b', text: 'Our leases are way better than what you probably have.', good: false, feedback: 'An unsupported comparison with no discovery behind it.' },
        ],
      },
    ],
  },
  {
    id: 'send_email_prospect',
    title: 'Prospect who says send an email',
    description: 'Wants information but isn\'t ready to keep talking.',
    lines: [
      {
        id: 'l1',
        prospect: '"Just send me an email."',
        options: [
          { id: 'a', text: 'Absolutely — what would be most useful for me to include?', good: true, feedback: 'Good — then still needs a specific follow-up day/time before hanging up.' },
          { id: 'b', text: 'Okay, I\'ll send something over.', good: false, feedback: 'No next step secured — email alone isn\'t a complete outcome.' },
        ],
      },
    ],
  },
  {
    id: 'recent_buyer',
    title: 'Prospect who recently bought a vehicle',
    description: 'Just added a unit to the fleet.',
    lines: [
      {
        id: 'l1',
        prospect: '"We actually just picked up a new van last month."',
        options: [
          { id: 'a', text: 'What did you end up buying?', good: true, feedback: 'Curious and specific — sets up a useful benchmark conversation.' },
          { id: 'b', text: 'Too bad, would\'ve been a great time to talk to me.', good: false, feedback: 'Comes across as a little guilt-inducing and closes off the conversation.' },
        ],
      },
    ],
  },
  {
    id: 'retiring_prospect',
    title: 'Prospect considering retirement',
    description: 'Thinking about winding the business down.',
    lines: [
      {
        id: 'l1',
        prospect: '"Honestly, I\'m thinking about selling the business in a year or two."',
        options: [
          { id: 'a', text: 'Are you still planning to operate the current fleet until the sale?', good: true, feedback: 'Respectful and relevant without pushing a sale that may not fit.' },
          { id: 'b', text: 'A lease could actually boost your sale price.', good: false, feedback: 'An unsupported claim about financial or resale benefits.' },
        ],
      },
    ],
  },
  {
    id: 'urgent_need',
    title: 'Prospect with an urgent vehicle need',
    description: 'Needs a vehicle fast.',
    lines: [
      {
        id: 'l1',
        prospect: '"Actually, we need a service truck pretty urgently."',
        options: [
          { id: 'a', text: 'What is the unit you are having the hardest time finding?', good: true, feedback: 'Gets specific fast, which is exactly right when urgency is real.' },
          { id: 'b', text: 'We can definitely beat any price you\'ve been quoted.', good: false, feedback: 'Leads with a price claim instead of understanding the actual need.' },
        ],
      },
    ],
  },
];
