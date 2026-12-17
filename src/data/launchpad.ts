/*
  FIND YOUR STAGE — the rungs before the directory's own stages begin.

  The directory's STAGES (ZERO → ONE and up) describe players that back a
  company that already exists. This list sits underneath them: it is for people
  who are not there yet, and it names the one kind of place that helps at each
  rung. Numbering is deliberate — −2 → −1 is "I want to build something",
  −1 → 0 is "I have an idea and need proof", 0 → 1 is "I have something real".

  A stop either points at an entry in ASSETS (`assetId` — name, link and
  description come from there, so there is one source of truth) or is external
  (`name` + `url` + `blurb`). `note` is always the reason it belongs on THIS
  rung, which a directory blurb cannot say.

  A stop with no `url` renders as "link coming" instead of a dead link.

  YG Build Club appears on both −2 → −1 and −1 → 0: it describes itself as a
  pre-incubator for −1 → 0, and its open Saturdays also suit people who have
  not yet picked a project. Each card gives its own reason in `note`.
*/

export type StopKind = 'COMMUNITY' | 'MEETUP' | 'HACKATHON' | 'PROGRAM' | 'CALENDAR';

export interface LaunchStop {
  assetId?: string;
  name?: string;
  url?: string;
  kind?: StopKind;
  note: string;
}

export interface LaunchStage {
  id: string;
  label: string; // e.g. '−2 → −1'
  title: string;
  youAreHere: string[];
  nextStep: string;
  stops: LaunchStop[];
}

export const LAUNCHPAD: LaunchStage[] = [
  {
    id: 'minus-two',
    label: '−2 → −1',
    title: 'Curious, not yet building',
    youAreHere: [
      'You want to build something but have not picked what.',
      'You are learning the tools — AI, code, no-code — and want people to learn next to.',
      'You have an itch or half an idea, and nothing written down yet.',
    ],
    nextStep: 'Pick one thing and start building it, in a room with other builders.',
    stops: [
      {
        assetId: 'ygbuildclub',
        kind: 'COMMUNITY',
        note: 'A third space to work on your project instead of alone at the dining table. Free, every Saturday, and nobody asks you to have it figured out.',
      },
      {
        assetId: 'buildersguild',
        kind: 'MEETUP',
        note: 'Demo nights show what other people shipped with AI, and you can sign up to demo.',
      },
      {
        name: 'HackHub Vancouver',
        url: 'https://www.meetup.com/hackhub-vancouver/',
        kind: 'HACKATHON',
        note: 'One-day vibe-coding hackathons for students, young founders and AI builders. A deadline and a team make you finish something.',
      },
      {
        assetId: 'buildrs',
        kind: 'CALENDAR',
        note: 'Every tech event in Vancouver on one calendar — the place to find the next AI meetup or hackathon.',
      },
    ],
  },
  {
    id: 'minus-one',
    label: '−1 → 0',
    title: 'An idea, no proof yet',
    youAreHere: [
      'You have a project or idea you can describe in a sentence.',
      'You have built a rough version, but no one outside your circle has used it.',
      'You do not have customers, users or a waitlist yet.',
    ],
    nextStep: 'Put it in front of real people and get your first sign of traction.',
    stops: [
      {
        assetId: 'ygbuildclub',
        kind: 'COMMUNITY',
        note: 'Calls itself a pre-incubator for the stretch from −1 to 0. Free, every Saturday: bring the half-baked idea and build it into something you can show people.',
      },
      {
        assetId: 'momentum-vancouver-shipped',
        kind: 'PROGRAM',
        note: 'Build a prototype, find your first users and bring it to a Demo Day — the step from idea to first traction.',
      },
    ],
  },
  {
    id: 'zero-one',
    label: '0 → 1',
    title: 'Something real, ready to grow',
    youAreHere: [
      'People outside your circle are using it, or have said they would pay.',
      'You are working out the product, the team and where the first money comes from.',
      'You need mentors, a program or a place to work from.',
    ],
    nextStep: 'Turn early traction into a company that can run on its own.',
    stops: [
      {
        assetId: 'alexic',
        kind: 'PROGRAM',
        note: 'Founders Lab with mentors and entrepreneurs-in-residence, plus an AI accelerator for ventures past the idea stage.',
      },
    ],
  },
];
