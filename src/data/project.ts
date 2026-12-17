export const project = {
  name: "Clean Slate Project",
  term: "Fall 2026",
  course: "BIT 4484: Project Management",
  team: "Team 2",
  partner: "Laundry Love",
  tagline:
    "A Virginia Tech service project supporting Laundry Love, which pays the laundry costs of people who are struggling financially.",
};

export type Member = {
  name: string;
  role: string;
  email: string;
  image: string;
  bio?: string;
};

export const members: Member[] = [
  {
    name: "Sarah Veepujarla",
    role: "Project Management",
    email: "sarahv05@vt.edu",
    image: "/team/sarah-veepujarla.jpg",
    bio: "Project Manager leading overall team coordination, schedule tracking, and stakeholder communication for Team 2.",
  },
  {
    name: "Immanuel Kim",
    role: "Team Member",
    email: "immanuelkim@vt.edu",
    image: "/team/immanuel-kim.jpg",
    bio: "Focused on project deliverables, website architecture, and technical coordination.",
  },
  {
    name: "Jenna Skoric",
    role: "Team Member",
    email: "jennas04@vt.edu",
    image: "/team/jenna-skoric.png",
    bio: "Assisting in partner relations, event scheduling, and volunteer operations.",
  },
];

export type Stakeholder = {
  name: string;
  position: string;
  scope: "Internal" | "External";
  role: string;
  email: string;
  notes?: string;
};

export const stakeholders: Stakeholder[] = [
  {
    name: "Jenna Skoric",
    position: "Student",
    scope: "Internal",
    role: "Team Member",
    email: "jennas04@vt.edu",
  },
  {
    name: "Sarah Veepujarla",
    position: "Student",
    scope: "Internal",
    role: "Project Management",
    email: "sarahv05@vt.edu",
  },
  {
    name: "Immanuel Kim",
    position: "Student",
    scope: "Internal",
    role: "Team Member",
    email: "immanuelkim@vt.edu",
  },
  {
    name: "Jill Sible",
    position: "Vice-Provost",
    scope: "External",
    role: "Project Sponsor",
    email: "siblej@vt.edu",
  },
  {
    name: "Mimi Harris",
    position: "Vice-Provost",
    scope: "External",
    role: "Project Sponsor",
    email: "mimih@vt.edu",
  },
  {
    name: "Jason Deane",
    position: "Professor",
    scope: "Internal",
    role: "Project Champion",
    email: "jdeane1@vt.edu",
  },
];

export const currentWork = {
  what: "Laundry Love pays the laundry costs of people who are struggling financially.",
  how: "Volunteers staff the laundromat during the hours the program runs.",
  fundraisers: [
    {
      name: "Namaste 25% Percentage Night",
      detail:
        "A 25% percentage night hosted in partnership with Namaste to raise funds for Laundry Love.",
    },
    {
      name: "Baan Thai 10% Percentage Night",
      detail:
        "A 10% percentage night hosted in partnership with Baan Thai to raise funds for Laundry Love.",
    },
    {
      name: "Pure Charity ($188.50 USD)",
      detail:
        "Raised $188.50 USD through Pure Charity directly involved with Laundry Love.",
    },
    {
      name: "Bake Sale Table Stand",
      detail:
        "A bake sale hosted at a table stand to raise funds directly for Laundry Love.",
    },
  ],
};

export type MeetingMinute = {
  id: string;
  number: string;
  title: string;
  date: string;
  time?: string;
  location: string;
  attendees: string[];
  absent?: string[];
  summary: string;
  pdfPath: string;
  downloadName: string;
  actionItems?: { what: string; who: string; when: string }[];
  keyTopics?: string[];
};

export const meetingMinutes: MeetingMinute[] = [
  {
    id: "meeting-1",
    number: "Meeting 1",
    title: "Project Kick-off & Needs Assessment",
    date: "September 21, 2026",
    time: "12:00 PM – 12:25 PM",
    location: "Online (Zoom)",
    attendees: ["Sarah Veepujarla", "Immanuel Kim", "Jenna Skoric"],
    absent: [],
    summary:
      "Team kick-off session exploring Laundry Love's core mission and funding constraints. Discussed semester fundraising benchmarks ($150–$500), microbusiness initiatives like The Hamper, community partnership possibilities, and scheduled early volunteer sessions.",
    pdfPath: "/documents/meeting-minutes/meeting-minutes-1.pdf",
    downloadName: "Meeting-Minutes-#1.pdf",
    keyTopics: [
      "Initial review of Laundry Love partner needs and fundraising goals",
      "Historical semester fundraising averages ($150–$500)",
      "Planning early volunteer sessions on Sundays & Thursdays",
      "Brainstorming microbusiness ideas (The Hamper) and organization partnerships",
    ],
    actionItems: [
      {
        what: "Brainstorm events & fundraising initiatives",
        who: "All members",
        when: "Next meeting",
      },
      {
        what: "Coordinate with Mimi Harris for in-person meetings at Burruss Hall",
        who: "Sarah Veepujarla",
        when: "Pending",
      },
    ],
  },
  {
    id: "meeting-2",
    number: "Meeting 2",
    title: "Official Minutes: Fundraising & Media Outreach",
    date: "September 29, 2026",
    time: "5:00 PM – 5:30 PM",
    location: "Zoom",
    attendees: ["Jill Sible (Sponsor)", "Sarah Veepujarla", "Jenna Skoric"],
    absent: ["Immanuel Kim"],
    summary:
      "Official meeting minutes covering past fundraising reviews, business outreach targets (Roots, Coffeeholics, Church on Main, Northstar, Presbyterian Church), and pitching an upcoming feature article in Blacksburg Living.",
    pdfPath: "/documents/meeting-minutes/meeting-minutes-9-29.pdf",
    downloadName: "Meeting_Minutes_9-29_Laundry_Love.pdf",
    keyTopics: [
      "Digital campaign roadmap and Pure Charity donation link generation",
      "Business and church partnership outreach for percent nights and The Hamper",
      "Blacksburg Living publication opportunity to highlight local non-profit work",
    ],
    actionItems: [
      {
        what: "Generate QR code and link for Pure Charity campaign",
        who: "Team",
        when: "Next meeting",
      },
      {
        what: "Plan social media strategy and create Instagram page",
        who: "Team",
        when: "Next meeting",
      },
      {
        what: "Design cards and bookmarks for fundraising sales",
        who: "Team",
        when: "Next meeting",
      },
      {
        what: "Pitch Laundry Love story to Blacksburg Living editorial team",
        who: "Sarah Veepujarla",
        when: "In progress",
      },
    ],
  },
  {
    id: "meeting-3",
    number: "Meeting 3",
    title: "Scope Statement, Media Outreach & Percent Nights",
    date: "October 16, 2026",
    time: "2:10 PM – 2:50 PM",
    location: "Zoom",
    attendees: ["Jill Sible (Sponsor)", "Sarah Veepujarla", "Jenna Skoric"],
    absent: ["Immanuel Kim"],
    summary:
      "Progress meeting with Project Sponsor Jill Sible. Finalized confirmation for the Blacksburg Living 'Ut Prosim in Action' feature, defined short- and long-term scope statements, and coordinated execution for upcoming restaurant percent nights.",
    pdfPath: "/documents/meeting-minutes/meeting-minutes-10-16.pdf",
    downloadName: "Meeting_Minutes_10-16_Laundry_Love.pdf",
    keyTopics: [
      "Blacksburg Living feature: highlighting Laundry Love as 'Ut Prosim in Action'",
      "Scope statement formulation: short-term (2 percent nights) vs long-term sustainability",
      "Percent nights operational rollout (flyers and business promo codes)",
      "Upcoming volunteer shifts: Oct 18 (2–4 PM) & Oct 22 (6–8 PM)",
    ],
    actionItems: [
      {
        what: "Arrange photographer and submit photo assets for Blacksburg Living",
        who: "Team",
        when: "Before deadline",
      },
      {
        what: "Draft responses to Blacksburg Living article questionnaire",
        who: "Team",
        when: "Before deadline",
      },
      {
        what: "Schedule two percent night fundraisers with local businesses",
        who: "Team",
        when: "Ongoing",
      },
      {
        what: "Finalize and write project scope statement deliverable",
        who: "Team",
        when: "Next meeting",
      },
    ],
  },
  {
    id: "meeting-4",
    number: "Meeting 4",
    title: "Fundraising Results, Lessons Learned & Instagram Recovery",
    date: "November 20, 2026",
    time: "8:00 AM",
    location: "Zoom",
    attendees: ["Jill Sible (Sponsor)", "Sarah Veepujarla", "Jenna Skoric"],
    absent: ["Immanuel Kim"],
    summary:
      "Sponsor check-in reviewing the Roots and Namaste Kitchen fundraisers, Pure Charity progress ($83 as of Nov 5), lessons learned on scheduling overlap, building a spreadsheet tracker for fundraising and grants, and rebuilding the banned Instagram page.",
    pdfPath: "/documents/meeting-minutes/meeting-minutes-11-20.pdf",
    downloadName: "Meeting_Minutes_11-20_Laundry_Love.pdf",
    keyTopics: [
      "Review of Roots miscommunication and successful Namaste Kitchen fundraiser",
      "Lessons learned: avoiding same-week fundraiser overlap and church annual event conflicts",
      "Pure Charity progress ($83 as of Nov 5) and $500 minimum payout threshold",
      "Transitioning paper notebook records into a source-by-source finance tracking spreadsheet",
      "Rebuilding Laundry Love's Instagram presence after unexpected account ban",
    ],
    actionItems: [
      {
        what: "Create a new Instagram page and rebuild followers",
        who: "Team",
        when: "As soon as possible",
      },
      {
        what: "Build a spreadsheet to track fundraising by source",
        who: "Team",
        when: "Next meeting",
      },
      {
        what: "Convert the notebook records into the spreadsheet using AI",
        who: "Team",
        when: "Next meeting",
      },
      {
        what: "Write down what worked for future groups",
        who: "Team",
        when: "Before final report",
      },
      {
        what: "Confirm event details with partners in writing to avoid miscommunication",
        who: "Team",
        when: "Before each fundraiser",
      },
    ],
  },
  {
    id: "meeting-5",
    number: "Meeting 5",
    title: "Final Fundraising Results & Finance Tracking Spreadsheet",
    date: "December 9, 2026",
    time: "5:30 PM",
    location: "Zoom",
    attendees: [
      "Jill Sible (Sponsor)",
      "Sarah Veepujarla",
      "Jenna Skoric",
      "Immanuel Kim",
    ],
    absent: [],
    summary:
      "Final semester meeting with sponsor Jill Sible reviewing fundraising totals ($188.50 Pure Charity, $50 Baan Thai, $100 Namaste, plus Top of the Stairs tabling), celebrating the published Blacksburg Living feature, and handing off the finance tracking spreadsheet.",
    pdfPath: "/documents/meeting-minutes/meeting-minutes-12-9.pdf",
    downloadName: "Meeting_Minutes_12-9_Laundry_Love.pdf",
    keyTopics: [
      "Final fundraising totals: $188.50 Pure Charity, $50.00 Baan Thai, $100.00 Namaste, plus Dec 4 Top of the Stairs tabling",
      "Blacksburg Living feature published and positively received by sponsor",
      "Handoff and walkthrough of the finance tracking spreadsheet emailed to Jill Sible",
    ],
    actionItems: [
      {
        what: "Let the team know of any issues accessing the spreadsheet",
        who: "Jill Sible",
        when: "As needed",
      },
      {
        what: "Adjust the spreadsheet to fit Laundry Love's needs",
        who: "Jill Sible",
        when: "Ongoing",
      },
      {
        what: "Add the final tabling total to the spreadsheet",
        who: "Team",
        when: "As soon as possible",
      },
    ],
  },
];


