// Discovery topic banks used by the branching call engine.
// Each topic represents a thing the prospect said; selecting it reveals the
// recommended next question(s) — one at a time, never a wall of text.

export interface FollowUp {
  id: string;
  text: string;
  /** Discovery tag this reveals, used later for Zoom-worthiness & notes */
  tag?: string;
}

export interface DiscoveryTopic {
  id: string;
  label: string; // button label
  /** First recommended follow-up question shown after picking this topic */
  primary: FollowUp;
  /** Optional deeper follow-ups, revealed one at a time after "They Finished" */
  deeper?: FollowUp[];
  /** Whether this topic on its own is a valid reason to suggest a Zoom */
  zoomWorthy?: boolean;
  zoomIssueLabel?: string; // fills {issue} in the Zoom transition script
}

export const OWNER_DISCOVERY_TOPICS: DiscoveryTopic[] = [
  {
    id: 'dealership',
    label: 'Buys from a dealership',
    primary: { id: 'd1', text: 'What works well about that process?', tag: 'uses dealership' },
    deeper: [{ id: 'd2', text: 'What part of it takes the most time?', tag: 'dealership pain point' }],
    zoomWorthy: true,
    zoomIssueLabel: 'the time the dealership process takes',
  },
  {
    id: 'vendor',
    label: 'Uses a preferred vendor',
    primary: { id: 'v1', text: 'That makes sense. What do you value most about that relationship?', tag: 'has a vendor' },
    deeper: [
      {
        id: 'v2',
        text: "I'm not asking you to replace a good relationship. Would it be useful to have me as a second option when they can't find something or timing gets tight?",
        tag: 'open to backup source',
      },
    ],
    zoomWorthy: true,
    zoomIssueLabel: 'having a backup source when timing gets tight',
  },
  {
    id: 'cash',
    label: 'Pays cash',
    primary: { id: 'c1', text: 'What makes cash the best fit for you?', tag: 'pays cash' },
    deeper: [
      { id: 'c2', text: 'Do you normally buy one vehicle at a time or several?', tag: 'cash purchase pattern' },
      { id: 'c3', text: 'When you pay cash, is that planned in advance or handled when a need comes up?', tag: 'cash planning style' },
      { id: 'c4', text: 'Would comparing the cash impact against a payment option ever be useful?', tag: 'open to cash-flow comparison' },
    ],
    zoomWorthy: true,
    zoomIssueLabel: 'comparing the cash impact against a payment option',
  },
  {
    id: 'financing',
    label: 'Uses bank financing',
    primary: { id: 'f1', text: 'What do you like about the way your bank handles it?', tag: 'uses bank financing' },
    deeper: [
      {
        id: 'f2',
        text: 'When you need a vehicle quickly, does the bank and dealership process move fast enough?',
        tag: 'financing speed concern',
      },
    ],
    zoomWorthy: true,
    zoomIssueLabel: 'how fast the bank and dealership process moves',
  },
  {
    id: 'leases',
    label: 'Already leases',
    primary: { id: 'l1', text: 'What do you like or dislike about your current lease?', tag: 'already leases' },
    deeper: [
      { id: 'l2', text: 'How do the mileage limits work for you day to day?', tag: 'lease mileage limits' },
      { id: 'l3', text: 'Have end-of-term charges ever caught you off guard?', tag: 'lease end-of-term charges' },
      { id: 'l4', text: 'How has vehicle availability been when you need one?', tag: 'lease vehicle availability' },
      { id: 'l5', text: 'How do upfits usually get handled on your leased units?', tag: 'lease upfits' },
      { id: 'l6', text: 'How has communication been with your current leasing company?', tag: 'lease communication' },
      { id: 'l7', text: 'How does the payment structure feel relative to what you get?', tag: 'lease payment' },
      { id: 'l8', text: 'How much flexibility do you have if plans change?', tag: 'lease flexibility' },
      { id: 'l9', text: 'How do you handle timing when it comes time to replace a unit?', tag: 'lease replacement timing' },
    ],
    zoomWorthy: true,
    zoomIssueLabel: 'your current lease',
  },
  {
    id: 'used',
    label: 'Buys used vehicles',
    primary: { id: 'u1', text: 'What has worked well about buying used?', tag: 'buys used' },
    deeper: [{ id: 'u2', text: 'What do you look for to know a used unit is a safe buy?', tag: 'used-vehicle criteria' }],
  },
  {
    id: 'longterm',
    label: 'Keeps vehicles a long time',
    primary: { id: 'lt1', text: 'What tends to finally trigger a replacement for you?', tag: 'keeps vehicles long-term' },
    deeper: [{ id: 'lt2', text: 'Has downtime on an older unit ever caused a real problem?', tag: 'downtime on old vehicles' }],
  },
  {
    id: 'noprocess',
    label: 'Has no current process',
    primary: { id: 'np1', text: 'When a vehicle need comes up, who usually ends up handling it?', tag: 'no defined process' },
    deeper: [{ id: 'np2', text: 'Has that ever caused a delay you wish you could avoid?', tag: 'process-related delay' }],
    zoomWorthy: true,
    zoomIssueLabel: 'not having a set process today',
  },
  {
    id: 'noneed',
    label: 'Has no immediate need',
    primary: {
      id: 'nn1',
      text: 'When do you think the next vehicle decision could realistically come up?',
      tag: 'no immediate need',
    },
    deeper: [{ id: 'nn2', text: 'What type of vehicle will likely be next?', tag: 'future vehicle type identified' }],
  },
  {
    id: 'recent',
    label: 'Recently purchased',
    primary: { id: 'r1', text: 'What did you end up buying?', tag: 'recently purchased' },
    deeper: [
      { id: 'r2', text: 'What made you choose that vehicle and that payment structure?', tag: 'recent purchase rationale' },
      { id: 'r3', text: 'Would it help if I prepared a comparison for the next one so you have a benchmark?', tag: 'wants future benchmark' },
    ],
  },
  {
    id: 'growing',
    label: 'Growing',
    primary: { id: 'g1', text: 'How many vehicles are you running now?', tag: 'growing fleet' },
    deeper: [
      { id: 'g2', text: 'Where do you think that number could be a year from now?', tag: 'growth projection' },
      { id: 'g3', text: 'What could slow you down when it is time to add the next one?', tag: 'growth bottleneck' },
    ],
    zoomWorthy: true,
    zoomIssueLabel: 'planning ahead for your growth',
  },
  {
    id: 'replacing',
    label: 'Replacing an older vehicle',
    primary: { id: 'rp1', text: 'What is telling you it is time to replace that one?', tag: 'replacing older vehicle' },
    deeper: [{ id: 'rp2', text: 'Is there a timeline you are hoping to hit?', tag: 'replacement timeline' }],
    zoomWorthy: true,
    zoomIssueLabel: 'replacing that older unit',
  },
  {
    id: 'downtime',
    label: 'Experiencing downtime',
    primary: { id: 'dt1', text: 'What has that downtime been costing you?', tag: 'experiencing downtime' },
    deeper: [{ id: 'dt2', text: 'Is that a one-time issue or something that keeps happening?', tag: 'recurring downtime' }],
    zoomWorthy: true,
    zoomIssueLabel: 'the downtime you have been dealing with',
  },
  {
    id: 'specificunit',
    label: 'Needs a specific unit',
    primary: { id: 'su1', text: 'What is the unit you are having the hardest time finding?', tag: 'needs specific unit' },
    deeper: [{ id: 'su2', text: 'What have you tried so far to track one down?', tag: 'sourcing attempts' }],
    zoomWorthy: true,
    zoomIssueLabel: 'sourcing that specific unit',
  },
  {
    id: 'small',
    label: 'Too small',
    primary: { id: 'sm1', text: 'When you eventually need the next one, who normally handles everything?', tag: 'small fleet' },
  },
  {
    id: 'retiring',
    label: 'Selling or retiring',
    primary: { id: 'sr1', text: 'Are you still planning to operate the current fleet until the sale?', tag: 'selling or retiring' },
    deeper: [
      {
        id: 'sr2',
        text: 'Is the goal to avoid adding more long-term obligations, or do you still need reliable vehicles during the transition?',
        tag: 'transition goals',
      },
    ],
  },
  {
    id: 'notinterested',
    label: 'Not interested',
    primary: { id: 'ni1', text: 'Understood. How do you currently handle vehicles when a need does come up?', tag: 'not interested (early)' },
  },
  {
    id: 'busy',
    label: 'Busy right now',
    primary: { id: 'bz1', text: 'No problem. When would be a better time for a five-minute call?', tag: 'asked to reschedule' },
  },
];

export const FLEETMANAGER_DISCOVERY_TOPICS: DiscoveryTopic[] = [
  {
    id: 'fleetsize',
    label: 'Fleet size',
    primary: { id: 'fs1', text: 'How many vehicles are you managing today?', tag: 'fleet size known' },
  },
  {
    id: 'vehicletypes',
    label: 'Vehicle types',
    primary: { id: 'vt1', text: 'What types of vehicles make up most of the fleet?', tag: 'vehicle mix known' },
  },
  {
    id: 'replacementcycle',
    label: 'Replacement cycle',
    primary: { id: 'rc1', text: 'How do you decide when a unit needs to be replaced?', tag: 'replacement cycle known' },
    zoomWorthy: true,
    zoomIssueLabel: 'your replacement cycle',
  },
  {
    id: 'mileage',
    label: 'Annual mileage',
    primary: { id: 'ml1', text: 'What kind of annual mileage are you putting on a typical unit?', tag: 'annual mileage known' },
  },
  {
    id: 'vendors',
    label: 'Current vendors',
    primary: { id: 've1', text: 'What do you wish your current vendor handled better?', tag: 'vendor gap identified' },
    zoomWorthy: true,
    zoomIssueLabel: 'the gap with your current vendor',
  },
  {
    id: 'financemethod',
    label: 'Current finance method',
    primary: { id: 'fm1', text: 'Do you purchase, finance, lease, or use a mix?', tag: 'finance method known' },
  },
  {
    id: 'upfit',
    label: 'Upfit process',
    primary: { id: 'up1', text: 'How does the upfit process usually go for a new unit?', tag: 'upfit process known' },
    zoomWorthy: true,
    zoomIssueLabel: 'the upfit complexity you deal with',
  },
  {
    id: 'downtime_fm',
    label: 'Downtime',
    primary: { id: 'dtf1', text: 'What usually creates the biggest delay?', tag: 'downtime cause known' },
    zoomWorthy: true,
    zoomIssueLabel: 'what is creating delays for you',
  },
  {
    id: 'shortages',
    label: 'Vehicle shortages',
    primary: { id: 'sh1', text: 'What has been the hardest vehicle to source?', tag: 'sourcing difficulty known' },
    zoomWorthy: true,
    zoomIssueLabel: 'the difficulty sourcing that unit',
  },
  {
    id: 'approval',
    label: 'Approval process',
    primary: { id: 'ap1', text: 'Who else is involved in approving the acquisition?', tag: 'approval chain known' },
  },
  {
    id: 'budget',
    label: 'Budget timing',
    primary: { id: 'bt1', text: 'How does budget timing usually line up with when you actually need a unit?', tag: 'budget timing known' },
  },
  {
    id: 'growth_fm',
    label: 'Growth plans',
    primary: { id: 'gr1', text: 'Where do you see the fleet heading over the next year?', tag: 'fleet growth plans known' },
    zoomWorthy: true,
    zoomIssueLabel: 'your growth plans',
  },
  {
    id: 'currentorders',
    label: 'Current orders',
    primary: { id: 'co1', text: 'Do you have anything on order right now?', tag: 'current orders known' },
  },
  {
    id: 'nextacquisition',
    label: 'Next expected acquisition',
    primary: { id: 'na1', text: 'When is your next likely acquisition?', tag: 'next acquisition timeline known' },
    zoomWorthy: true,
    zoomIssueLabel: 'your next acquisition',
  },
];

export const CLOSING_QUESTION: FollowUp = {
  id: 'closing',
  text: 'If I could improve one part of the process, which part would matter most?',
  tag: 'top priority identified',
};

export const VEHICLE_TYPE_OPTIONS = [
  'Cargo vans',
  'Pickup trucks',
  'Service trucks',
  'Box trucks',
  'Mixed fleet',
  'Unsure',
];

export const TIMELINE_OPTIONS = [
  'Under 30 days',
  '1–3 months',
  '3–6 months',
  '6–12 months',
  'More than one year',
  'Unknown',
];
