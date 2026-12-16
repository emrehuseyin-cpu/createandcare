export interface RoadTripStop {
  number: number;
  wpId: string;
  title: string;
  lead: string;
  dateLabel: string;
  location: string;
  description: string;
  startDate: string; // YYYY-MM-DD
  endDate: string;   // YYYY-MM-DD
  pastel: 'rose' | 'peach' | 'butter' | 'mint' | 'sky' | 'lilac';
}

export interface ContinuousActivity {
  wpId: string;
  title: string;
  lead: string;
  dateLabel: string;
  description: string;
}

export const CONTINUOUS_ACTIVITIES: ContinuousActivity[] = [
  {
    wpId: 'A1.2',
    title: 'Project Management & Monthly Coordination (Zoom, last Sunday)',
    lead: 'All partners',
    dateLabel: '1 Sep 2026 – 28 Feb 2028',
    description:
      'Monthly coordination calls on the last Sunday of each month covering quality assurance, risk tracking, safeguarding, financial administration and reporting across all three partner organisations.',
  },
  {
    wpId: 'A6.1',
    title: 'Project Website – build + updates (continuous)',
    lead: 'Associação Ramifica (web) + all partners',
    dateLabel: '15 Sep 2026 – 28 Feb 2028',
    description:
      'Continuous publishing of project news, local workshop announcements, downloadable open educational resources, evaluation findings and VR gallery access on createandcare.eu.',
  },
];

export const ROAD_TRIP_STOPS: RoadTripStop[] = [
  {
    number: 1,
    wpId: 'A1.1',
    title: 'Kick-off Meeting (Germany)',
    lead: 'Integrational e.V.',
    dateLabel: '28–30 Nov 2026',
    location: 'Bonn, Germany',
    description:
      'Project coordinators from Integrational e.V. (Germany), Associação Ramifica (Portugal) and Modern Gelişim Derneği (Türkiye) align the 18-month roadmap, safeguarding rules, evaluation instruments and outreach schedule.',
    startDate: '2026-11-28',
    endDate: '2026-11-30',
    pastel: 'rose',
  },
  {
    number: 2,
    wpId: 'A2',
    title: 'Training Course in Madeira (7 days)',
    lead: 'Associação Ramifica (host) + all partners',
    dateLabel: '21–27 Feb 2027',
    location: 'Funchal, Madeira (Portugal)',
    description:
      '12 adult educators (4 per country) spend 7 days in Madeira practising and co-designing safe, non-clinical creative workshops using drawing, storytelling, drama and music.',
    startDate: '2027-02-21',
    endDate: '2027-02-27',
    pastel: 'peach',
  },
  {
    number: 3,
    wpId: 'A3.1–A3.3',
    title: 'Three local workshops',
    lead: 'Integrational e.V. · Ramifica · Modern Gelişim Derneği',
    dateLabel: 'Bonn 18 May, Madeira 19 May, Eskişehir 20 May 2027',
    location: 'Bonn · Madeira · Eskişehir',
    description:
      'One-day creative adult education workshops for 60 adult learners aged 25+ (20 per city, at least half with fewer opportunities). Free to attend, no art skills required.',
    startDate: '2027-05-18',
    endDate: '2027-05-20',
    pastel: 'mint',
  },
  {
    number: 4,
    wpId: 'A3.4',
    title: 'Multicultural Online Adult Hub',
    lead: 'All partners',
    dateLabel: '25 May 2027',
    location: 'Online (Germany · Portugal · Türkiye)',
    description:
      'Joint online session bringing learners and facilitators from all three countries together to share artworks, stories and reflections across borders.',
    startDate: '2027-05-25',
    endDate: '2027-05-25',
    pastel: 'sky',
  },
  {
    number: 5,
    wpId: 'A4',
    title: 'Methods Manual (4 chapters)',
    lead: 'Integrational e.V. (lead) + all partners',
    dateLabel: '1–30 Jun 2027',
    location: 'Open-access PDF in English',
    description:
      'Drafting, peer-reviewing and merging our practical 4-chapter Methods Manual covering drawing, storytelling, drama and music activities for adult mental well-being and inclusion.',
    startDate: '2027-06-01',
    endDate: '2027-06-30',
    pastel: 'lilac',
  },
  {
    number: 6,
    wpId: 'A-C1 & A-C2',
    title: 'Four awareness campaigns',
    lead: 'All partners',
    dateLabel: 'Jul–Aug (design) & Sep 2027 (roll-out)',
    location: 'Local & online across 3 countries',
    description:
      'Design and content production of four thematic awareness campaigns (Jul–Aug 2027) followed by local roll-out and community actions across all three countries (Sep 2027).',
    startDate: '2027-07-01',
    endDate: '2027-09-30',
    pastel: 'rose',
  },
  {
    number: 7,
    wpId: 'A5',
    title: '3 Local Exhibitions (3 weeks each) + VR gallery',
    lead: 'All partners (VR lead: Associação Ramifica)',
    dateLabel: 'Oct 2027',
    location: 'Bonn · Madeira · Eskişehir · Artsteps VR',
    description:
      'Three-week community exhibitions in each partner city showcasing consenting learners’ works alongside production and launch of our 3D virtual gallery on Artsteps.',
    startDate: '2027-10-01',
    endDate: '2027-10-31',
    pastel: 'peach',
  },
  {
    number: 8,
    wpId: 'A6.2 & A1.3',
    title: 'Final Conferences + Final Transnational Meeting',
    lead: 'All partners · Final meeting host: Modern Gelişim Derneği',
    dateLabel: 'Nov 2027 (Final meeting: 10–11 Nov 2027)',
    location: 'Germany · Madeira · Eskişehir (Türkiye)',
    description:
      'Final multiplier conferences with live method demonstrations in Germany, Madeira and Türkiye (1–30 Nov 2027) and the Final Transnational Meeting in Eskişehir (10–11 Nov 2027).',
    startDate: '2027-11-01',
    endDate: '2027-11-30',
    pastel: 'mint',
  },
];

export type StopStatus = 'done' | 'current' | 'future';

export interface ComputedRoadTripStop extends RoadTripStop {
  status: StopStatus;
}

/**
 * Computes past ("done"), current ("we are here"), and future stops from the build date.
 * The first stop whose endDate >= today is marked "current" so visitors always see where
 * the partnership is on the road trip during the active project window.
 */
export function getComputedRoadTrip(buildDate: Date = new Date()): ComputedRoadTripStop[] {
  const isoToday = buildDate.toISOString().slice(0, 10);

  const currentIndex = ROAD_TRIP_STOPS.findIndex((stop) => stop.endDate >= isoToday);

  return ROAD_TRIP_STOPS.map((stop, idx) => {
    let status: StopStatus;
    if (currentIndex === -1) {
      status = 'done';
    } else if (idx < currentIndex) {
      status = 'done';
    } else if (idx === currentIndex) {
      status = 'current';
    } else {
      status = 'future';
    }
    return {
      ...stop,
      status,
    };
  });
}
