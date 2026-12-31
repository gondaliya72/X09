import { archiveCases } from './stories'

export const DOSSIERS_MAP = {
  hinterkaifeck: {
    slug: 'hinterkaifeck',
    caseNumber: 'ARC-006',
    year: '1922',
    title: 'THE HINTERKAIFECK MURDERS',
    subLabelLine1: 'UNSOLVED',
    subLabelLine2: 'CASE',
    location: 'GRÖBERN / WAIDHOFEN, BAVARIA, GERMANY',
    coordinates: '48.59° N, 11.32° E',
    heroImage: '/images/hinterkaifeck-farm.jpg',
    leadParagraph:
      'Six people murdered on an isolated Bavarian farmstead in March 1922, days after the father discovered fresh footprints in the snow leading into the barn—and none leading back out.',
    followUpParagraph:
      'For four days after the killings, neighbors noticed smoke still rising from the chimney and cattle freshly fed in the stalls, indicating the perpetrator remained inside the farmhouse beside the bodies before vanishing without a confirmed trace.',
    timeline: [
      {
        id: 'h1',
        timestamp: 'MID-MARCH 1922',
        title: 'FOOTPRINTS IN THE SNOW',
        description:
          'Andreas Gruber tells neighbors he found single-direction boot tracks leading from the forest edge to his locked machine shed, with house keys missing and strange footsteps heard in the attic.',
        media: {
          type: 'photo',
          src: '/images/hinterkaifeck-farm.jpg',
          caption: 'FIG 01 // HINTERKAIFECK FARMSTEAD PERIMETER (1922)',
        },
      },
      {
        id: 'h2',
        timestamp: 'MARCH 31, 1922',
        title: 'THE BARN LURE & ATTACK',
        description:
          'Four family members are lured one by one into the barn and killed with a mattock. Inside the house, the killer strikes the newly hired maid Maria Baumgartner and two-year-old Josef.',
        media: null,
      },
      {
        id: 'h3',
        timestamp: 'APRIL 1–4, 1922',
        title: 'SMOKE FROM THE CHIMNEY',
        description:
          'A postman notices mail piling up and neighbors report chimney smoke and tended livestock over the weekend before five men enter the barn on April 4 and uncover the stacked bodies.',
        media: {
          type: 'photo',
          src: '/images/hinterkaifeck-card.jpg',
          caption: 'FIG 02 // GRUBER FAMILY ARCHIVAL RECORD (BAVARIA)',
        },
      },
      {
        id: 'h4',
        timestamp: '1922–1955',
        title: 'COLD INQUEST & UNRESOLVED FILE',
        description:
          'Munich Police inspect more than 100 suspects without securing an indictment; the farmstead is demolished in 1923 and the Bavaria Police Academy closes its formal review in 2007 without naming a culprit.',
        media: null,
      },
    ],
    videos: [
      {
        id: 'hv1',
        title: 'BAVARIAN FARMSTEAD FIELD RECONSTRUCTION',
        duration: '01:54',
        src: '/videos/video_1.mp4',
        poster: '/images/hinterkaifeck-farm.jpg',
        caption: 'Topographical survey of the woods-to-barn perimeter approach.',
      },
    ],
    photos: [
      {
        id: 'hp1',
        src: '/images/hinterkaifeck-farm.jpg',
        caption: 'FIG 01 // HINTERKAIFECK BARN & FARMHOUSE EXTERIOR (1922)',
      },
      {
        id: 'hp2',
        src: '/images/hinterkaifeck-card.jpg',
        caption: 'FIG 02 // ARCHIVAL PORTRAIT PLATE — GRUBER HOUSEHOLD',
      },
    ],
    caseFiles: [
      {
        id: 'hcf1',
        code: 'REC-01 // MUNICH CRIMINAL POLICE INQUEST',
        operationName: 'Hinterkaifeck Homicide Dossier',
        participatingUnits: 'Munich Police Department (Inspector Georg Reingruber), Bavarian State Court',
        keyFigures: 'Andreas Gruber, Cäzilia Gruber, Viktoria Gabriel, Maria Baumgartner',
        outcome: 'Unsolved. No robbery motive established; banknotes and valuables left untouched inside the house.',
        sources: 'Bavarian State Archives, Fürstenfeldbruck Police Academy 2007 Cold Case Study.',
        drawerNote:
          'Former maid Kreszenz Rieger resigned six months prior claiming she heard footsteps above the ceiling and felt the house was watched.',
      },
    ],
  },

  alvarenga: {
    slug: 'alvarenga',
    caseNumber: 'ARC-007',
    year: '2012–2014',
    title: 'LOST AT SEA: 438 DAYS',
    subLabelLine1: 'PACIFIC',
    subLabelLine2: 'SURVIVAL',
    location: 'COSTA AZUL, MEXICO → EBON ATOLL, MARSHALL ISLANDS',
    coordinates: '4.63° N, 168.72° E',
    heroImage: '/images/alvarenga-boat.webp',
    leadParagraph:
      'Fisherman José Salvador Alvarenga drifted more than 6,700 miles across the open Pacific Ocean for 438 days after a five-day storm disabled his 24-foot fiberglass skiff off Chiapas, Mexico.',
    followUpParagraph:
      'Surviving without oars, charts, or fresh rations by catching raw fish, sea turtles, and rainwater in plastic jugs, he washed ashore on Ebon Atoll in January 2014 as one of the longest verified open-ocean drifts in maritime history.',
    timeline: [
      {
        id: 'a1',
        timestamp: 'NOV 17, 2012',
        title: 'DEPARTURE FROM COSTA AZUL',
        description:
          'Alvarenga and deckhand Ezequiel Córdoba launch on a 30-hour shark-fishing trip into open water before a sudden gale destroys the outboard motor and radio.',
        media: {
          type: 'photo',
          src: '/images/alvarenga-boat.webp',
          caption: 'FIG 01 // RECOVERED 24-FOOT FIBERGLASS SKIFF AT EBON ATOLL',
        },
      },
      {
        id: 'a2',
        timestamp: 'EARLY 2013',
        title: 'SOLITARY PACIFIC DRIFT',
        description:
          'After four months adrift without rain, Córdoba succumbs to dehydration. Alvarenga maintains orientation by counting lunar cycles and sheltering under his overturned icebox.',
        media: null,
      },
      {
        id: 'a3',
        timestamp: 'JAN 30, 2014',
        title: 'LANDFALL AT EBON ATOLL',
        description:
          'Spotted swimming ashore at Tile Islet in the Marshall Islands after 438 days, he is assisted by local residents and medically evacuated to Majuro Hospital.',
        media: null,
      },
    ],
    videos: [
      {
        id: 'av1',
        title: 'PACIFIC EQUATORIAL CURRENT DRIFT VECTOR',
        duration: '02:05',
        src: '/videos/video_1.mp4',
        poster: '/images/alvarenga-boat.webp',
        caption: 'Oceanographic reconstruction of the 6,700-mile westward drift path.',
      },
    ],
    photos: [
      {
        id: 'ap1',
        src: '/images/alvarenga-boat.webp',
        caption: 'FIG 01 // BARNACLE-ENCRUSTED HULL PHOTOGRAPHED ON EBON ATOLL (2014)',
      },
    ],
    caseFiles: [
      {
        id: 'acf1',
        code: 'REC-01 // MARITIME VERIFICATION LOG',
        operationName: 'North Equatorial Drift Documentation',
        participatingUnits: 'Marshall Islands Ministry of Foreign Affairs, University of Hawaii Oceanography Drift Modelers',
        keyFigures: 'José Salvador Alvarenga, Ezequiel Córdoba',
        outcome: 'Confirmed 438-day trans-Pacific survival via drift modeling, barnacle growth analysis, and Majuro medical evaluation.',
        sources: 'NOAA / UH Drift Hindcast Report, Majuro Hospital Records (Feb 2014).',
        drawerNote:
          'Oceanographers verified that windage and surface currents between Nov 2012 and Jan 2014 align closely with the Costa Azul-to-Ebon trajectory.',
      },
    ],
  },

  'covid-19': {
    slug: 'covid-19',
    caseNumber: 'ARC-008',
    year: '2019–2026',
    title: 'COVID-19: THE 90 DAYS',
    subLabelLine1: 'GLOBAL',
    subLabelLine2: 'OUTBREAK',
    location: 'GLOBAL (FIRST CLUSTER: WUHAN, CHINA)',
    coordinates: '30.59° N, 114.30° E',
    heroImage: '/images/covid-headlines.jpg',
    leadParagraph:
      'Within ninety days of an unexplained viral pneumonia cluster in late December 2019, international borders sealed, global commercial aviation halted, and billions entered synchronized urban lockdowns.',
    followUpParagraph:
      'Rapid whole-genome sequencing in January 2020 accelerated unprecedented vaccine platforms while reshaping supply chains, public-health surveillance, and economic policy across nearly every nation on Earth.',
    timeline: [
      {
        id: 'c1',
        timestamp: 'DEC 31, 2019',
        title: 'PROMED & WHO ALERT',
        description:
          'Municipal health authorities report an atypical pneumonia cluster in Wuhan; epidemiological tracing links early cases to Huanan Wholesale Market.',
        media: {
          type: 'photo',
          src: '/images/covid-headlines.jpg',
          caption: 'FIG 01 // ARCHIVAL BROADCAST & HEADLINE LOG (Q1 2020)',
        },
      },
      {
        id: 'c2',
        timestamp: 'JAN 23, 2020',
        title: 'CORDON SANITAIRE ENACTED',
        description:
          'Rail, metro, and air transit out of Wuhan are suspended for a city of 11 million residents—the largest modern quarantine enacted prior to global spread.',
        media: null,
      },
      {
        id: 'c3',
        timestamp: 'MAR 11, 2020',
        title: 'PANDEMIC DECLARATION',
        description:
          'The World Health Organization declares COVID-19 a global pandemic as European hospitals hit surge capacity and capital cities fall silent.',
        media: null,
      },
    ],
    videos: [
      {
        id: 'cv1',
        title: '90-DAY GLOBAL FLIGHT CORRIDOR COLLAPSE',
        duration: '01:48',
        src: '/videos/video_1.mp4',
        poster: '/images/covid-headlines.jpg',
        caption: 'Airspace telemetry and capital city street silence across March 2020.',
      },
    ],
    photos: [
      {
        id: 'cp1',
        src: '/images/covid-headlines.jpg',
        caption: 'FIG 01 // EARLY QUARANTINE & INTERNATIONAL EMERGENCY LOGS (2020)',
      },
    ],
    caseFiles: [
      {
        id: 'ccf1',
        code: 'REC-01 // BIO-ARCHIVE SURVEILLANCE RECORD',
        operationName: 'SARS-CoV-2 First 90 Days Dossier',
        participatingUnits: 'World Health Organization (WHO), National Public Health Institutes, Genomic Sequencing Consortia',
        keyFigures: 'Dr. Zhang Yongzhen (First Published Genome), Frontline ICU & Epidemiology Teams',
        outcome: 'Global emergency protocols triggered across 190+ countries; transition to endemic surveillance.',
        sources: 'WHO Situation Reports 1–70, Nature Genomic Sequence Archive (MN908947).',
        drawerNote:
          'Publishing the complete viral RNA sequence on January 11, 2020 allowed PCR assay design and mRNA candidate formulation within 48 hours.',
      },
    ],
  },

  chernobyl: {
    slug: 'chernobyl',
    caseNumber: 'ARC-009',
    year: '1986',
    title: 'CHERNOBYL: 01:23:40',
    subLabelLine1: 'NUCLEAR',
    subLabelLine2: 'DISASTER',
    location: 'PRIPYAT, UKRAINIAN SSR (EXCLUSION ZONE)',
    coordinates: '51.39° N, 30.10° E',
    heroImage:
      'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1400&q=80',
    leadParagraph:
      'During a delayed late-night turbine rundown test on April 26, 1986, a catastrophic power surge inside RBMK Reactor 4 ruptured the core and blew the 1,000-ton biological shield lid off its hall at 01:23:40.',
    followUpParagraph:
      'Open-air graphite fires burned for ten days, propelling radioactive fallout across Europe and forcing the permanent evacuation of Pripyat alongside 350,000 residents within the Exclusion Zone.',
    timeline: [
      {
        id: 'ch1',
        timestamp: 'APR 26, 1986 (01:23:40)',
        title: 'AZ-5 SCRAM & STEAM EXPLOSIONS',
        description:
          'Control room operators press the emergency shutdown button AZ-5 as reactivity spikes uncontrollably; positive void feedback and graphite-tipped control rods trigger twin explosions.',
        media: {
          type: 'photo',
          src: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=80',
          caption: 'FIG 01 // PRIPYAT INDUSTRIAL SECTOR & SARCOPHAGUS PERIMETER',
        },
      },
      {
        id: 'ch2',
        timestamp: 'APR 27, 1986 (14:00)',
        title: 'EVACUATION OF PRIPYAT',
        description:
          'A fleet of 1,225 buses evacuates nearly 50,000 residents with instructions to pack for three days; almost none are permitted to return permanently.',
        media: null,
      },
      {
        id: 'ch3',
        timestamp: 'MAY–NOV 1986',
        title: 'LIQUIDATOR CLEANUP & SARCOPHAGUS',
        description:
          'Over 600,000 Soviet liquidators extinguish core fires via helicopter drops, excavate beneath the foundation, and enclose Unit 4 inside a concrete Shelter Structure.',
        media: null,
      },
    ],
    videos: [
      {
        id: 'chv1',
        title: 'CONTROL ROOM 04 SEQUENCE RECONSTRUCTION',
        duration: '02:14',
        src: '/videos/video_1.mp4',
        poster:
          'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=900&q=80',
        caption: 'Second-by-second instrumentation trace of the 01:23 power excursion.',
      },
    ],
    photos: [
      {
        id: 'chp1',
        src: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1000&q=80',
        caption: 'FIG 01 // REACTOR INDUSTRIAL COMPLEX — CHERNOBYL EXCLUSION ZONE',
      },
    ],
    caseFiles: [
      {
        id: 'chcf1',
        code: 'REC-01 // IAEA INSAG-7 TECHNICAL REPORT',
        operationName: 'RBMK-1000 Unit 4 Excursion File',
        participatingUnits: 'Soviet State Commission, IAEA International Nuclear Safety Advisory Group, Kiev Military Liquidators',
        keyFigures: 'Valery Legasov, Boris Shcherbina, Anatoly Dyatlov, Leonid Toptunov',
        outcome: '30-kilometer Exclusion Zone established; New Safe Confinement arch slid over Unit 4 in Nov 2016.',
        sources: 'IAEA INSAG-7 Report (1992), Ukrainian State Security Declassified Archives.',
        drawerNote:
          'Declassified KGB memos from 1982–1984 revealed prior structural and control-rod anomalies inside RBMK reactors years before Unit 4 failed.',
      },
    ],
  },

  titanic: {
    slug: 'titanic',
    caseNumber: 'ARC-010',
    year: '1912',
    title: 'RMS TITANIC: 11:40 PM',
    subLabelLine1: 'MARITIME',
    subLabelLine2: 'TRAGEDY',
    location: 'NORTH ATLANTIC OCEAN (~400 MI OFF NEWFOUNDLAND)',
    coordinates: '41.73° N, 49.95° W',
    heroImage: '/images/titanic-ocean.jpg',
    heroVideo: '/videos/video_1.mp4',
    leadParagraph:
      'Constructed by Harland & Wolff as the pinnacle of Edwardian maritime engineering, RMS Titanic struck a North Atlantic iceberg at 11:40 PM on April 14, 1912 and sank in two hours and forty minutes.',
    followUpParagraph:
      'Flooding six of sixteen supposedly watertight compartments along a 300-foot hull buckling line, the disaster claimed over 1,500 lives and catalyzed the modern International Convention for the Safety of Life at Sea (SOLAS).',
    timeline: [
      {
        id: 't1',
        timestamp: 'APR 14, 1912 (23:40)',
        title: 'ICEBERG COLLISION ON STARBOARD BOW',
        description:
          'Lookouts spot an iceberg dead ahead; First Officer William Murdoch orders hard-a-starboard and engines reversed, but submerged ice buckles hull plates across six compartments.',
        media: {
          type: 'photo',
          src: '/images/titanic-ocean.jpg',
          caption: 'FIG 01 // NORTH ATLANTIC ICE FIELD SECTOR (41.73° N, 49.95° W)',
        },
      },
      {
        id: 't2',
        timestamp: 'APR 15, 1912 (00:15)',
        title: 'MARCONI CQD / SOS TRANSMISSIONS',
        description:
          'Wireless operators Jack Phillips and Harold Bride transmit distress coordinates picked up 58 nautical miles away by RMS Carpathia, which turns immediately at full steam.',
        media: null,
      },
      {
        id: 't3',
        timestamp: 'APR 15, 1912 (02:20)',
        title: 'FINAL BREAKUP & SUBMERSION',
        description:
          'With lifeboats carrying only 706 survivors due to incomplete capacity and under-filled launches, the hull splits near the third funnel and plunges 12,500 feet.',
        media: null,
      },
    ],
    videos: [
      {
        id: 'tv1',
        title: 'NORTH ATLANTIC NIGHT SEA STATE & DISTRESS LOG',
        duration: '01:58',
        src: '/videos/video_1.mp4',
        poster: '/images/titanic-ocean.jpg',
        caption: 'Reconstruction of the flat-calm freezing ocean visibility on April 14.',
      },
    ],
    photos: [
      {
        id: 'tp1',
        src: '/images/titanic-ocean.jpg',
        caption: 'FIG 01 // GRAND BANKS NORTH ATLANTIC WATERS NEAR WRECK COORDINATES',
      },
    ],
    caseFiles: [
      {
        id: 'tcf1',
        code: 'REC-01 // BRITISH BOARD OF TRADE & U.S. SENATE INQUIRY',
        operationName: 'RMS Titanic Loss Inquiry (1912)',
        participatingUnits: 'White Star Line, Harland & Wolff, U.S. Senate Commerce Committee, Lord Mersey Inquiry',
        keyFigures: 'Capt. Edward J. Smith, Thomas Andrews, J. Bruce Ismay, Jack Phillips',
        outcome: 'Mandated 24-hour wireless watches, lifeboat capacity for every passenger, and the International Ice Patrol.',
        sources: 'U.S. Senate Inquiry Transcripts (May 1912), British Wreck Commissioner Report (July 1912).',
        drawerNote:
          'Wreck discovery by Robert Ballard in 1985 confirmed the hull separated in two main sections resting 2,000 feet apart on the abyssal plain.',
      },
    ],
  },

  'bhangarh-fort': {
    slug: 'bhangarh-fort',
    caseNumber: 'ARC-011',
    year: '1573',
    title: 'BHANGARH FORT',
    subLabelLine1: 'RAJASTHAN',
    subLabelLine2: 'FOLKLORE',
    location: 'ALWAR DISTRICT, RAJASTHAN, INDIA',
    coordinates: '27.09° N, 76.28° E',
    heroImage: '/images/bhangarh-hero.jpg',
    heroVideo: '/videos/video_1.mp4',
    leadParagraph:
      'Commissioned in 1573 at the edge of the Aravalli Range by Raja Bhagwant Das, Bhangarh Fort grew into a meticulously planned Rajputana citadel before being abandoned in the late eighteenth century.',
    followUpParagraph:
      'Today an Archaeological Survey of India plaque prohibits entry between sunset and sunrise, fusing historical decline—regional siege warfare and the 1783 famine—with two enduring legends of royal curses.',
    timeline: [
      {
        id: 'b1',
        timestamp: '1573',
        title: 'CITADEL FOUNDATION & URBAN GRID',
        description:
          'Raja Bhagwant Das constructs three concentric fortification walls enclosing Jauhari Bazaar, royal palaces, stepwells, and carved sandstone temples.',
        media: {
          type: 'photo',
          src: '/images/bhangarh-hero.jpg',
          caption: 'FIG 01 // BHANGARH FORT RUINS & ARAVALLI HILLSIDE',
        },
      },
      {
        id: 'b2',
        timestamp: '1720–1783',
        title: 'SIEGE & CHALISA FAMINE ABANDONMENT',
        description:
          'Following annexation by neighboring Ajabgarh and severe drought during the Chalisa famine of 1783, residents vacate the walled settlement.',
        media: null,
      },
      {
        id: 'b3',
        timestamp: 'MODERN ERA',
        title: 'ASI DUSK-TO-DAWN CURFEW',
        description:
          'Protected as a national heritage monument, entry to Bhangarh Fort grounds is strictly barred after dark alongside wildlife safety boundaries near Sariska Reserve.',
        media: null,
      },
    ],
    videos: [
      {
        id: 'bv1',
        title: 'ARAVALLI CITADEL TWILIGHT SURVEY',
        duration: '01:36',
        src: '/videos/video_1.mp4',
        poster: '/images/bhangarh-hero.jpg',
        caption: 'Sandstone temple gates and ruined bazaar corridor along the valley floor.',
      },
    ],
    photos: [
      {
        id: 'bp1',
        src: '/images/bhangarh-hero.jpg',
        caption: 'FIG 01 // FORTIFICATIONS & TEMPLE COURTYARD — ALWAR DISTRICT',
      },
    ],
    caseFiles: [
      {
        id: 'bcf1',
        code: 'REC-01 // ARCHAEOLOGICAL SURVEY OF INDIA RECORD',
        operationName: 'Bhangarh Protected Monument Registry',
        participatingUnits: 'Archaeological Survey of India (Jaipur Circle), Rajasthan Tourism & Forest Department',
        keyFigures: 'Raja Bhagwant Das, Madho Singh, Chhatar Singh',
        outcome: 'Preserved roofless medieval citadel restricted strictly to 06:00–18:00 visiting hours.',
        sources: 'ASI Jaipur Circle Monument Catalogue, Rajputana Gazetteer Historical Notes.',
        drawerNote:
          'While every residential roofline in Bhangarh has collapsed, the Someshwar Mahadev and Gopinath stone shrines still stand remarkably intact.',
      },
    ],
  },

  'neptune-spear': {
    slug: 'neptune-spear',
    caseNumber: 'OPS-2011',
    year: '2011',
    title: 'OPERATION NEPTUNE SPEAR',
    subLabelLine1: 'COVERT',
    subLabelLine2: 'OPERATION',
    location: 'ABBOTTABAD, PAKISTAN',
    coordinates: '34.169° N, 73.242° E',
    heroImage: '/images/neptune-situation-room.webp',
    leadParagraph:
      'A covert 40-minute Joint Special Operations Command night raid executed on May 2, 2011 by U.S. Naval Special Warfare Development Group operators on a walled compound in Abbottabad, Pakistan.',
    followUpParagraph:
      'Conducted without prior notification to Pakistani authorities after months of courier tracking and satellite pattern-of-life analysis, the mission killed Osama bin Laden and yielded the largest cache of al-Qaeda digital records ever seized.',
    timeline: [
      {
        id: 't1',
        timestamp: 'JAN 2011',
        title: 'CIA BRIEFS JSOC LEADERSHIP',
        description:
          'CIA briefs Vice Admiral William H. McRaven on the Abbottabad compound.',
        media: {
          type: 'photo',
          src: '/images/neptune-compound.jpg',
          caption: 'FIG 01 // ABBOTTABAD COMPOUND SATELLITE RECONNAISSANCE',
        },
      },
      {
        id: 't2',
        timestamp: 'MAR 14, 2011',
        title: 'NSC SECURITY DECISION',
        description:
          'National Security Council meets; President Obama rules out notifying Pakistani authorities to protect operational security.',
        media: null,
      },
      {
        id: 't3',
        timestamp: 'MAY 2, 2011 (00:00–01:00 PKT)',
        title: 'ABBOTTABAD COMPOUND RAID',
        description:
          '40-minute DEVGRU/SEAL raid executed; one U.S. helicopter crashes during insertion; Osama bin Laden and four others in the compound are killed.',
        media: {
          type: 'photo',
          src: '/images/neptune-helicopter.jpg',
          caption: 'FIG 02 // DOWNED STEALTH MH-60 TAIL SECTION AT COMPOUND WALL',
        },
      },
      {
        id: 't4',
        timestamp: 'MAY 2, 2011 (POST-RAID)',
        title: 'DNA CONFIRMATION & ANNOUNCEMENT',
        description:
          'DNA confirmation and televised announcement by President Obama.',
        media: {
          type: 'photo',
          src: '/images/neptune-situation-room.webp',
          caption: 'FIG 03 // WHITE HOUSE SITUATION ROOM — LIVE OPERATION MONITORING',
        },
      },
    ],
    videos: [
      {
        id: 'v1',
        title: 'INSERTION FLIGHT CORRIDOR // JALALABAD TO ABBOTTABAD',
        duration: '01:42',
        src: '/videos/video_1.mp4',
        poster: '/images/neptune-compound.jpg',
        caption: 'Low-altitude radar evasion flight profile across the border corridor.',
      },
      {
        id: 'v2',
        title: 'COMPOUND PERIMETER BREACH & EXTRACTION',
        duration: '02:18',
        src: '/videos/video_1.mp4',
        poster: '/images/neptune-helicopter.jpg',
        caption: '40-minute tactical sweep, hard-drive seizure, and CH-47 extraction.',
      },
    ],
    photos: [
      {
        id: 'p1',
        src: '/images/neptune-compound.jpg',
        caption: 'FIG 01 // SATELLITE RECONNAISSANCE — ABBOTTABAD COMPOUND (34.169° N, 73.242° E)',
      },
      {
        id: 'p2',
        src: '/images/neptune-helicopter.jpg',
        caption: 'FIG 02 // DOWNED STEALTH MH-60 BLACK HAWK TAIL SECTION AT COMPOUND WALL',
      },
      {
        id: 'p3',
        src: '/images/neptune-situation-room.webp',
        caption: 'FIG 03 // WHITE HOUSE SITUATION ROOM DURING OPERATION NEPTUNE SPEAR (MAY 2, 2011)',
      },
    ],
    caseFiles: [
      {
        id: 'cf1',
        code: 'REC-01 // COMMAND STRUCTURE',
        operationName: 'Operation Neptune Spear',
        participatingUnits:
          'U.S. Naval Special Warfare Development Group (DEVGRU), 160th SOAR (Night Stalkers), CIA Special Activities Division',
        keyFigures:
          'President Barack Obama, Vice Adm. William H. McRaven, CIA Director Leon Panetta',
        outcome:
          'Target neutralized; compound digital media recovered; 1 modified MH-60 Black Hawk destroyed on site due to vortex ring state.',
        sources:
          'Declassified White House Situation Room logs, 9/11 Commission follow-up briefings, Abbottabad Commission Report.',
        drawerNote:
          'Operational planners rehearsed on full-scale compound mockups at Harvey Point, North Carolina, and Nevada test ranges prior to final presidential authorization on April 29, 2011.',
      },
      {
        id: 'cf2',
        code: 'REC-02 // TELEMETRY & EXTRACTION',
        operationName: 'Operation Neptune Spear — Exfil Phase',
        participatingUnits: 'Two modified stealth MH-60 Black Hawks; two CH-47 Chinook backup platforms',
        keyFigures: 'JSOC Forward Tactical Command (Jalalabad, Afghanistan)',
        outcome:
          'All U.S. personnel extracted safely within 40 minutes; DNA and facial recognition confirmed identity aboard USS Carl Vinson.',
        sources:
          'DoD Press Transcripts (May 2, 2011), U.S. Naval Institute archival operational summaries.',
        drawerNote:
          'The tail section of the downed MH-60 remained outside the compound wall after demolition charges were detonated to destroy classified avionics.',
      },
    ],
  },

  '2016-surgical-strikes': {
    slug: '2016-surgical-strikes',
    caseNumber: 'OPS-2016',
    year: '2016',
    title: '2016 SURGICAL STRIKES',
    subLabelLine1: 'CROSS-LOC',
    subLabelLine2: 'RAIDS',
    location: 'LINE OF CONTROL, KASHMIR',
    coordinates: '34.083° N, 74.062° E',
    heroImage: '/images/surgical-strike-4.jpg',
    leadParagraph:
      'Eleven days after 19 Indian Army soldiers were killed in the Uri terror attack, Indian Army Para (Special Forces) teams crossed the Line of Control on the night of September 28–29, 2016, to strike militant launch pads across the border.',
    followUpParagraph:
      'Executed on foot without air support to limit escalation, the raids marked a sharp shift in Indian doctrine—combining tactical cross-border action with an immediate public briefing and diplomatic outreach to 25 nations.',
    keySpecs: [
      { label: 'RAID NIGHT', value: 'SEP 28–29, 2016' },
      { label: 'URI ATTACK', value: '19 KIA' },
      { label: 'ENVOYS BRIEFED', value: '25 NATIONS' },
      { label: 'BORDER RESIDENTS EVACUATED', value: '~10,000' },
    ],
    fullDossierSections: [
      {
        id: 'sec-1',
        number: 'SECTION 01',
        title: 'Background: The Uri Attack (September 18, 2016)',
        intro:
          'Eleven days before the strikes, on September 18, 2016, four heavily armed militants carried out a fedayeen attack on an Indian Army installation near the town of Uri in Jammu and Kashmir.',
        points: [
          {
            label: 'The Attack',
            text: 'Infiltrators breached perimeter security at the camp—reportedly entering Indian territory through the Haji Pir Pass on the night of September 16–17 and staging from nearby Sukhdar village, which offered a clear view of the camp layout.',
          },
          {
            label: 'Casualties',
            text: '19 Indian Army soldiers were killed and roughly 19–30 others were injured, making it one of the deadliest attacks on Indian security forces in Kashmir in two decades. Several incoming troops were housed in tents—normally avoided near sensitive Line of Control (LoC) sectors—and seven of the dead were support staff such as cooks and barbers.',
          },
          {
            label: 'Attribution',
            text: 'India blamed Jaish-e-Mohammed (JeM), a Pakistan-based militant group, and cited evidence of military training and Pakistani-linked equipment recovered from the four killed attackers.',
          },
          {
            label: 'Immediate Pressure',
            text: 'Public anger surged across India, leading to heightened alerts on both sides of the LoC and diplomatic isolation of Pakistan—including the postponement of the 19th SAARC summit in Islamabad after India, Afghanistan, Bangladesh, and Bhutan withdrew.',
          },
        ],
      },
      {
        id: 'sec-2',
        number: 'SECTION 02',
        title: 'Strategic Planning & Decision-Making (September 19–28, 2016)',
        intro:
          'Unlike earlier cross-border responses that remained covert, India’s political and military leadership decided on a calibrated, limited ground strike—and planned to own it publicly once completed.',
        points: [
          {
            label: 'Political & Military Leadership',
            text: 'Overseen by Prime Minister Narendra Modi, Chief of Army Staff Gen. Dalbir Singh Suhag, and Director-General of Military Operations (DGMO) Lt. Gen. Ranbir Singh, with President Pranab Mukherjee as head of state.',
          },
          {
            label: 'Cabinet Committee on Security (Sep 24, 2016)',
            text: 'Senior ministers and security chiefs met to review broad options for targeting terrorist infrastructure across the LoC without triggering a full-scale conventional war.',
          },
          {
            label: 'Intelligence Preparation',
            text: 'Indian intelligence agencies identified multiple militant launch pads positioned just across the LoC in Pakistan-administered Kashmir, where teams were reportedly gathered to infiltrate India and carry out further attacks.',
          },
          {
            label: 'Why a Ground Raid Instead of Air Power',
            text: 'Analysts and subsequent official clarifications noted that the strikes were intentionally shallow, ground-based raids with no helicopters used for insertion or air strikes, keeping escalation risk manageable while maximizing precision and surprise.',
          },
        ],
      },
      {
        id: 'sec-3',
        number: 'SECTION 03',
        title: 'Execution of the Strikes (Night of September 28–29, 2016)',
        intro:
          'On the night of September 28–29, 2016, Indian Army Para (Special Forces) teams crossed the Line of Control under the cover of darkness to hit multiple militant staging areas.',
        points: [
          {
            label: 'Ground Operation',
            text: 'Moving silently across rugged, mountainous terrain on foot, the special forces teams approached the identified launch pads, engaged militants and those supporting them, destroyed temporary staging shelters, and exfiltrated back across the LoC before daylight.',
          },
          {
            label: "India's Account",
            text: 'The strikes targeted terrorist launch pads based on specific intelligence, inflicted significant casualties on militants and their guides (Indian media reports widely cited roughly 35–40 militants killed and 1–2 Indian soldiers wounded), and achieved the objective cleanly before concluding.',
          },
          {
            label: "Pakistan's Account",
            text: 'Islamabad denied any "surgical strike" occurred, characterizing the incident as routine cross-border firing. Pakistan acknowledged 2 Pakistani soldiers killed and 9 wounded, while claiming 8 Indian soldiers were killed and 1 Indian soldier captured (separate from the raid, a soldier accidentally crossed the LoC during the heightened tension).',
          },
          {
            label: 'Public Footage (2018)',
            text: 'In June 2018, the Indian government released alleged thermal/drone footage from the operation to the media as proof of the strikes.',
          },
        ],
      },
      {
        id: 'sec-4',
        number: 'SECTION 04',
        title: 'The Announcement & Diplomatic Blitz (September 29, 2016)',
        intro:
          'In a rare break from precedent, India did not keep the cross-border raid secret.',
        points: [
          {
            label: 'Joint Press Briefing',
            text: 'On September 29, 2016, Lt. Gen. Ranbir Singh (DGMO) appeared alongside the Ministry of External Affairs to announce that the Indian Army had conducted surgical strikes the previous night against terrorist launch pads across the LoC, adding that the operation had concluded and India had no intention of continuing it.',
          },
          {
            label: 'Global Outreach',
            text: 'Immediately after the operation ended, India briefed top envoys from 25 countries—including the United States, China, Russia, the United Kingdom, and France—framing the raids as a measured, preemptive act of self-defense against imminent infiltration.',
          },
        ],
      },
      {
        id: 'sec-5',
        number: 'SECTION 05',
        title: 'Immediate Aftermath & Strategic Impact',
        intro:
          'Following the raids, both security posture along the border and Indian strategic doctrine shifted markedly.',
        points: [
          {
            label: 'Border Evacuations & Skirmishes',
            text: 'Anticipating retaliatory artillery fire, Indian authorities evacuated roughly 10,000 residents from villages within 10 km of the border in Punjab and Jammu & Kashmir. The strikes marked the start of an intensified wave of 2016–2018 India–Pakistan border skirmishes with frequent shelling and casualties on both sides.',
          },
          {
            label: 'International Reactions',
            text: "Afghanistan & Bangladesh voiced support for India's right to respond to cross-border terrorism; Russia backed the strikes and urged Pakistan to curb terror activities; the United States & United Nations called for restraint and continued dialogue between New Delhi and Islamabad to prevent further escalation.",
          },
          {
            label: 'Shifting Doctrine',
            text: 'Strategically, the 2016 strikes challenged Pakistan’s long-held assumption that India would avoid crossing the LoC for fear of escalation—setting the precedent for India’s later public military responses (such as the 2019 Balakot airstrike).',
          },
          {
            label: 'Commemoration',
            text: 'In 2018, India’s Defence Ministry began observing September 29 as Surgical Strikes Day (Parakram Parv), and the operation was later adapted into popular media such as the web series Avrodh: The Siege Within (2020).',
          },
        ],
      },
    ],
    timeline: [
      {
        id: 'ss-t1',
        timestamp: 'SEP 16–17, 2016',
        title: 'INFILTRATION THROUGH HAJI PIR PASS',
        description:
          'Four armed militants cross into Indian territory via the Haji Pir Pass and stage from nearby Sukhdar village overlooking the Uri garrison.',
        media: null,
      },
      {
        id: 'ss-t2',
        timestamp: 'SEP 18, 2016',
        title: 'URI GARRISON ATTACK',
        description:
          'Fedayeen assault on the Indian Army camp at Uri leaves 19 soldiers killed and 19–30 injured; India attributes the attack to Jaish-e-Mohammed.',
        media: {
          type: 'photo',
          src: '/images/surgical-strike-2.webp',
          caption: 'FIG 01 // URI GARRISON PERIMETER & SECURITY RESPONSE (SEP 2016)',
        },
      },
      {
        id: 'ss-t3',
        timestamp: 'SEP 24, 2016',
        title: 'CABINET COMMITTEE ON SECURITY REVIEW',
        description:
          'Senior ministers and military chiefs review calibrated cross-LoC ground strike options designed to hit launch pads without triggering conventional war.',
        media: null,
      },
      {
        id: 'ss-t4',
        timestamp: 'SEP 28–29, 2016',
        title: 'CROSS-LOC PARA (SF) RAIDS',
        description:
          'Indian Army Para (Special Forces) teams cross the Line of Control on foot under darkness, strike multiple militant launch pads, and exfiltrate before dawn.',
        media: {
          type: 'photo',
          src: '/images/surgical-strike-3.jpg',
          caption: 'FIG 02 // DECISIVE THRUST — CROSS-LOC STRIKE CORRIDORS & LAUNCHPADS',
        },
      },
      {
        id: 'ss-t5',
        timestamp: 'SEP 29, 2016',
        title: 'DGMO BRIEFING & 25-NATION OUTREACH',
        description:
          'DGMO Lt. Gen. Ranbir Singh and the MEA publicly announce the concluded strikes while India briefs envoys from 25 countries.',
        media: {
          type: 'photo',
          src: '/images/surgical-strike-1.jpg',
          caption: 'FIG 03 // BORDER AIRSPACE & STRATEGIC DETERRENCE POSTURE',
        },
      },
      {
        id: 'ss-t6',
        timestamp: 'SEP 30, 2016',
        title: 'BORDER EVACUATIONS & SAARC POSTPONEMENT',
        description:
          'Authorities evacuate ~10,000 border residents across Punjab and Jammu & Kashmir as the 19th SAARC summit in Islamabad is postponed.',
        media: null,
      },
      {
        id: 'ss-t7',
        timestamp: 'JUN 2018',
        title: 'THERMAL / DRONE FOOTAGE RELEASED',
        description:
          'Indian government releases alleged thermal and drone footage from the cross-LoC raids alongside the institution of Surgical Strikes Day.',
        media: {
          type: 'photo',
          src: '/images/surgical-strike-4.jpg',
          caption: 'FIG 04 // TARGET 01 RECONNAISSANCE & STRIKE TELEMETRY (34°40\'48"N 74°06\'36"E)',
        },
      },
    ],
    videos: [
      {
        id: 'ss-v1',
        title: 'CROSS-LOC GROUND INSERTION CORRIDOR',
        duration: '01:56',
        src: '/videos/video_1.mp4',
        poster: '/images/surgical-strike-4.jpg',
        caption: 'Nocturnal foot infiltration route across rugged LoC ridge sectors.',
      },
    ],
    photos: [
      {
        id: 'ss-p1',
        src: '/images/surgical-strike-4.jpg',
        caption: 'FIG 01 // TARGET 01 RECONNAISSANCE & STRIKE TELEMETRY ACROSS THE LOC',
      },
      {
        id: 'ss-p2',
        src: '/images/surgical-strike-3.jpg',
        caption: 'FIG 02 // DECISIVE THRUST — 200 KM ARC LAUNCHPADS & PARA SF PROFILE',
      },
      {
        id: 'ss-p3',
        src: '/images/surgical-strike-2.webp',
        caption: 'FIG 03 // URI GARRISON PERIMETER & COUNTER-TERROR RESPONSE (SEP 2016)',
      },
      {
        id: 'ss-p4',
        src: '/images/surgical-strike-1.jpg',
        caption: 'FIG 04 // BORDER AIRSPACE & STRATEGIC DETERRENCE FORMATION',
      },
    ],
    caseFiles: [
      {
        id: 'ss-cf1',
        code: 'REC-01 // COMMAND & DIPLOMATIC BRIEF',
        operationName: '2016 Cross-LoC Surgical Strikes',
        participatingUnits: 'Indian Army Para (Special Forces), DGMO Operations Directorate, Ministry of External Affairs',
        keyFigures: 'PM Narendra Modi, Gen. Dalbir Singh Suhag, Lt. Gen. Ranbir Singh',
        outcome: 'Multiple militant launch pads neutralized on Sept 28–29; 25 foreign envoys briefed; shift to overt deterrence doctrine.',
        sources: 'DGMO Joint Press Briefing (Sep 29, 2016), MEA Diplomatic Statements, Released 2018 Thermal Clips.',
        drawerNote:
          'Observed annually on September 29 as Parakram Parv since 2018; marked the doctrinal bridge toward the 2019 Balakot airstrike.',
      },
    ],
  },

  'operation-sindoor': {
    slug: 'operation-sindoor',
    caseNumber: 'OPS-2025',
    year: '2025',
    title: 'OPERATION SINDOOR',
    subLabelLine1: 'TRI-SERVICE',
    subLabelLine2: 'STRIKE',
    location: 'PAKISTAN & POK',
    coordinates: '33.729° N, 73.093° E',
    heroImage: '/images/sindoor-1.avif',
    heroVideo: '/videos/operation-sindoor.mp4',
    leadParagraph:
      'On May 7, 2025, fifteen days after 26 people were killed in the Pahalgam terror attack, India launched Operation Sindoor—a coordinated tri-service strike involving the Army, Navy, and Air Force against nine terror hubs across Pakistan and Pakistan-administered Kashmir.',
    followUpParagraph:
      'Combining precision missile strikes, a 114-aircraft beyond-visual-range air battle, Carrier Battle Group maritime surveillance, and the suspension of the 1960 Indus Waters Treaty, the four-day conflict marked a decisive shift in Indian counter-terror doctrine.',
    keySpecs: [
      { label: 'CONFLICT WINDOW', value: 'MAY 7–10, 2025' },
      { label: 'TERROR HUBS TARGETED', value: '9 SITES' },
      { label: 'STAND-OFF AIR BATTLE', value: '114+ AIRCRAFT' },
      { label: 'PAHALGAM ATTACK', value: '26 KILLED' },
    ],
    fullDossierSections: [
      {
        id: 'sin-sec-1',
        number: 'SECTION 01',
        title: 'Background: The Pahalgam Terror Attack (April 22, 2025)',
        intro:
          'Fifteen days before the military strikes, on April 22, 2025, Pakistan-backed attackers stormed a village in Pahalgam, Jammu and Kashmir.',
        points: [
          {
            label: 'The Attack',
            text: 'Attackers questioned victims about their religion before killing them, resulting in 26 deaths.',
          },
          {
            label: 'Strategic Intent',
            text: 'The Indian government described the attack as a deliberate attempt to incite communal violence and divide India from within—marking a shift in cross-border militancy.',
          },
          {
            label: 'Indus Waters Treaty Suspended',
            text: 'India placed the 1960 Indus Waters Treaty in abeyance with immediate effect until Pakistan credibly and irrevocably ends support for cross-border terrorism—declaring "Blood and water cannot flow together."',
          },
          {
            label: 'Diplomatic Isolation',
            text: 'In response, Pakistan called the treaty suspension an "act of war," suspended bilateral trade, and closed its airspace to Indian carriers on April 30, 2025.',
          },
        ],
      },
      {
        id: 'sin-sec-2',
        number: 'SECTION 02',
        title: 'Strategic Purpose & Target Selection',
        intro:
          'India’s initial targeting framework focused on dismantling cross-border militant infrastructure while controlling vertical escalation.',
        points: [
          {
            label: 'Objective',
            text: 'Destroy terror bases, training sites, and leadership infrastructure linked to Lashkar-e-Taiba (LeT), Jaish-e-Mohammed (JeM), and Hizbul Mujahideen (HuM) across Pakistan and Pakistan-administered Kashmir.',
          },
          {
            label: 'Measured Scope',
            text: 'India publicly described the initial operation as "focused, measured, and non-escalatory," stating that no Pakistani military facilities were initially targeted and locations were chosen to minimize civilian infrastructure damage.',
          },
          {
            label: 'Nine Primary Targets',
            text: 'Strikes hit nine identified terror hubs spread across Pakistan-administered Azad Kashmir and Pakistan’s Punjab province.',
          },
        ],
      },
      {
        id: 'sin-sec-3',
        number: 'SECTION 03',
        title: 'Execution: Tri-Service Joint Operation (May 7–10, 2025)',
        intro:
          'Operation Sindoor became a defining showcase of jointness and synergy across the Indian Army, Navy, and Air Force:',
        points: [
          {
            label: 'May 7, 2025 — Opening Missile & Air Strikes',
            text: 'India launched precision missile and air strikes against the nine terror sites. The strikes triggered a major stand-off aerial battle involving more than 114 aircraft (reportedly 72 from the IAF and 42 from the PAF) lasting roughly 52 minutes—widely described as the largest beyond-visual-range engagement along the India–Pakistan border. Neither side crossed the border, firing at stand-off distances exceeding 100 km.',
          },
          {
            label: 'Indian Navy Deployment',
            text: 'The Navy deployed its Carrier Battle Group equipped with MiG-29K fighter jets and airborne early warning helicopters to maintain persistent surveillance and real-time maritime threat identification across the region.',
          },
          {
            label: 'Indian Air Force & Escalation (May 7–10)',
            text: 'According to India’s Ministry of Defence Annual Report 2025–26, the conflict expanded to target key Pakistani military infrastructure—including runways, radars, and aircraft hangars at airbases such as Jacobabad, Sargodha, and Rahim Yar Khan—along with long-range air defense engagements (including a reported 314-km S-400 engagement).',
          },
          {
            label: 'Retaliatory Fire & Shelling',
            text: 'Pakistan launched heavy cross-border artillery shelling and drone/missile strikes targeting areas in Poonch, Rajouri, Kupwara, Baramulla, Uri, and Akhnoor, as well as religious sites (including the Shambhu Temple in Jammu, a Gurdwara in Poonch, and Christian convents). Over May 7–10, 2025, fighting remained active for four days before India halted the operation.',
          },
        ],
      },
      {
        id: 'sin-sec-4',
        number: 'SECTION 04',
        title: 'Contested Claims & Casualties',
        intro:
          'Official narratives from New Delhi and Islamabad differed sharply on tactical losses and target impact during the four-day exchange.',
        points: [
          {
            label: "India's Account",
            text: 'India stated it targeted only perpetrators and terror infrastructure, exercising strict restraint to avoid civilian harm, and halted the operation "entirely on our own terms" rather than due to exhausted capabilities. Indian authorities reported civilian and military casualties from Pakistani shelling (including 11+ deaths in Poonch, a deputy commissioner in Rajouri, and an IAF soldier at Udhampur Air Force Station).',
          },
          {
            label: "Pakistan's Account",
            text: 'Islamabad condemned the strikes as an "act of war," confirming hits on six of the nine sites (denying Barnala and Gulpur) while claiming they struck civilian areas and mosques. Pakistan also claimed to have shot down Indian aircraft (including three Rafales, one MiG-29, one Su-30MKI, and a Heron UAV) and alleged 25–50 Indian soldiers were killed.',
          },
        ],
      },
      {
        id: 'sin-sec-5',
        number: 'SECTION 05',
        title: 'Strategic Aftermath & Legacy',
        intro:
          'The four-day operation reshaped India’s counter-terror doctrine, defense procurement priorities, and tri-service command integration.',
        points: [
          {
            label: 'Doctrine Shift',
            text: 'Prime Minister Narendra Modi framed the operation around two principles: any terrorist attack on India will receive a fitting reply, and India will not tolerate nuclear blackmail.',
          },
          {
            label: 'Defense Reforms & Procurement',
            text: 'In the wake of Operation Sindoor, the Ministry of Defence accelerated jointness/theaterization initiatives and extended Emergency Procurement Powers (with an Army revenue ceiling of ₹9,100 crore).',
          },
          {
            label: 'Republic Day 2026',
            text: 'The Indian Armed Forces showcased a Tri-Service tableau titled "Operation Sindoor: Victory Through Jointness" during the 77th Republic Day Parade at Kartavya Path.',
          },
        ],
      },
    ],
    timeline: [
      {
        id: 'sin-t1',
        timestamp: 'APR 22, 2025',
        title: 'PAHALGAM ATTACK',
        description:
          'Pakistan-backed attackers kill 26 civilians in Pahalgam, Jammu & Kashmir.',
        media: null,
      },
      {
        id: 'sin-t2',
        timestamp: 'APR 30, 2025',
        title: 'DIPLOMATIC ESCALATION',
        description:
          'India suspends the 1960 Indus Waters Treaty; Pakistan closes airspace to Indian carriers and suspends trade.',
        media: null,
      },
      {
        id: 'sin-t3',
        timestamp: 'MAY 7, 2025',
        title: 'OPERATION SINDOOR BEGINS',
        description:
          'Missile and air strikes hit 9 LeT, JeM, and HuM terror sites; triggers a 52-minute, 114-aircraft stand-off air battle.',
        media: {
          type: 'photo',
          src: '/images/sindoor-1.avif',
          caption: 'FIG 01 // OPERATION SINDOOR — OPENING PRECISION STRIKE RELEASE',
        },
      },
      {
        id: 'sin-t4',
        timestamp: 'MAY 7–10, 2025',
        title: 'FOUR-DAY CONFLICT',
        description:
          'Navy deploys Carrier Battle Group (MiG-29K); cross-border shelling and drone/air exchanges escalate across Jammu & Kashmir and key airbases.',
        media: {
          type: 'photo',
          src: '/images/sindoor-2.webp',
          caption: 'FIG 02 // STRUCTURAL DAMAGE ASSESSMENT AT TARGETED COMPOUND',
        },
      },
      {
        id: 'sin-t5',
        timestamp: 'JAN 26, 2026',
        title: 'REPUBLIC DAY TABLEAU',
        description:
          'Indian Armed Forces feature "Operation Sindoor: Victory Through Jointness" at the 77th Republic Day Parade.',
        media: {
          type: 'photo',
          src: '/images/sindoor-3.webp',
          caption: 'FIG 03 // POST-STRIKE INSPECTION IN PAKISTAN-ADMINISTERED KASHMIR',
        },
      },
    ],
    videos: [
      {
        id: 'sin-v1',
        title: 'TRI-SERVICE JOINT STRIKE BRIEFING // MAY 2025',
        duration: '02:24',
        src: '/videos/operation-sindoor.mp4',
        poster: '/images/sindoor-1.avif',
        caption: 'Stand-off BVR air battle, Carrier Battle Group, and precision strike overview.',
      },
    ],
    photos: [
      {
        id: 'sin-p1',
        src: '/images/sindoor-1.avif',
        caption: 'FIG 01 // OPERATION SINDOOR — INDIAN ARMY OFFICIAL RELEASE',
      },
      {
        id: 'sin-p2',
        src: '/images/sindoor-2.webp',
        caption: 'FIG 02 // DAMAGED INFRASTRUCTURE FOLLOWING MAY 7 STRIKES',
      },
      {
        id: 'sin-p3',
        src: '/images/sindoor-3.webp',
        caption: 'FIG 03 // POST-STRIKE PERIMETER DAMAGE ASSESSMENT IN POK',
      },
    ],
    caseFiles: [
      {
        id: 'sin-cf1',
        code: 'REC-01 // TRI-SERVICE JOINTNESS RECORD',
        operationName: 'Operation Sindoor (May 7–10, 2025)',
        participatingUnits:
          'Indian Army, Indian Air Force (72 aircraft), Indian Navy Carrier Battle Group (MiG-29K)',
        keyFigures:
          'PM Narendra Modi, Ministry of Defence, Tri-Service Operational Command',
        outcome:
          'Nine LeT/JeM/HuM terror hubs struck; 114-aircraft BVR stand-off battle; accelerated MoD theaterization and ₹9,100 crore Emergency Procurement.',
        sources:
          'Ministry of Defence Annual Report 2025–26, 77th Republic Day Kartavya Path Tableau Briefing.',
        drawerNote:
          'Marked the first tri-service joint counter-terror operation combining missile strikes, S-400 air defense, Carrier Battle Group surveillance, and Indus Waters Treaty suspension.',
      },
    ],
  },

  'operation-epic-fury': {
    slug: 'operation-epic-fury',
    caseNumber: 'OPS-2026',
    year: '2026',
    title: 'OPERATION EPIC FURY',
    subLabelLine1: 'MAJOR',
    subLabelLine2: 'STRIKES',
    location: 'TEHRAN & STRAIT OF HORMUZ, IRAN',
    coordinates: '35.689° N, 51.389° E',
    heroImage: '/images/epic-fury-1.avif',
    leadParagraph:
      'On February 28, 2026, following President Donald Trump’s go-order to U.S. Central Command, the United States and Israel launched coordinated military strikes across Iran—codenamed Operation Epic Fury and Operation Roaring Lion.',
    followUpParagraph:
      "Beginning with precision missile strikes on Tehran's Pasteur district that killed Supreme Leader Ali Khamenei and top military commanders, the campaign rapidly expanded into a multi-theater regional conflict, a prolonged crisis in the Strait of Hormuz, a U.S. naval blockade, and one of the most consequential geopolitical shifts in the modern Middle East.",
    keySpecs: [
      { label: 'LAUNCH DATE', value: 'FEB 28, 2026' },
      { label: 'OPENING-PHASE TARGETS', value: '1,000+' },
      { label: 'IRAN OIL EXPORTS (BPD)', value: '1.8M → 0' },
      { label: 'U.S. FATALITIES', value: '23–26 KIA' },
      { label: 'U.S. WOUNDED', value: '871 WIA' },
      { label: 'GULF SEAFARERS (FEB–APR)', value: '13 KILLED' },
    ],
    youtubeEmbed: {
      url: 'https://www.youtube.com/embed/uu8Wuf_9O_g',
      label: 'BRIEFING — MAJOR COMBAT OPERATIONS (ABC7)',
    },
    fullDossierSections: [
      {
        id: 'ef-sec-1',
        number: 'SECTION 01',
        title: 'Background, Intelligence Assessment & Final Go-Order (February 2026)',
        intro:
          'Weeks of stalled backchannel nuclear diplomacy and heightened Persian Gulf deployments preceded the presidential execution directive.',
        points: [
          {
            label: 'Diplomatic Deadlock',
            text: "Throughout February 2026, indirect negotiations over Iran's nuclear program continued between Washington and Tehran amid escalating military deployments across the Persian Gulf and Eastern Mediterranean. Despite diplomatic backchannels, intelligence agencies warned that regional deterrence was eroding.",
          },
          {
            label: 'Classified Postwar Warning',
            text: "On February 15, 2026, U.S. Central Command (CENTCOM) commander Adm. Brad Cooper submitted a classified assessment—requested by Chairman of the Joint Chiefs of Staff Gen. Dan Caine—explicitly outlining the risks of state fragmentation or a hard-line military succession if Iran's senior leadership were removed without a postwar stabilization plan.",
          },
          {
            label: 'Authorization',
            text: 'At 3:38 p.m. ET (20:38 GMT) on February 27, 2026, President Donald Trump issued the final go-order directly to U.S. Central Command: "Operation Epic Fury is approved. No aborts. Good luck." The order authorized joint execution with Israel\'s parallel offensive, codenamed Operation Roaring Lion.',
          },
        ],
      },
      {
        id: 'ef-sec-2',
        number: 'SECTION 02',
        title: 'Opening Wave & Decapitation of Tehran Leadership (February 28 – March 1, 2026)',
        intro:
          'Coordinated daytime strikes targeted command nodes, nuclear infrastructure, air defenses, and senior state leadership in Tehran.',
        points: [
          {
            label: 'Pasteur District Precision Strikes',
            text: "On the morning of February 28, 2026, U.S. and Israeli forces launched coordinated daytime strikes against Iranian command nodes, nuclear infrastructure, air-defense batteries, missile production facilities, and naval assets. Early reports indicated at least seven missiles struck Tehran's Pasteur district, hitting the compound of Supreme Leader Ali Khamenei, the Sa'dabad Complex, and the National Security Council.",
          },
          {
            label: 'Leadership Fatalities',
            text: 'Early on March 1, 2026, Iranian state media confirmed that Supreme Leader Ali Khamenei had been killed in the February 28 compound strike and declared 40 days of national mourning. Other top officials confirmed killed in the opening wave included Defense Minister Aziz Nasirzadeh, Islamic Revolutionary Guard Corps (IRGC) commander Mohammad Pakpour, and Defence Council secretary Ali Shamkhani, alongside senior intelligence and military commanders.',
          },
          {
            label: 'Broader Strike Footprint & Civilian Toll',
            text: 'Coalition strikes extended beyond Tehran to missile production sites, naval bases, and Iranian-backed militias in Iraq (including Popular Mobilization Forces facilities in Jurf al-Sakhar). On February 28, a strike on the Shajareh Tayyebeh school in Minab killed between 148 and 168 people, drawing sharp international scrutiny and condemnation.',
          },
        ],
      },
      {
        id: 'ef-sec-3',
        number: 'SECTION 03',
        title: 'Force Composition & Weapons Deployed',
        intro:
          'Long-range stealth bombers, naval cruise missiles, autonomous strike drones, and layered theater missile defenses operated across multiple commands.',
        points: [
          {
            label: 'Coalition Strike Packages',
            text: 'Pentagon briefings by Defense Secretary Pete Hegseth and Gen. Dan Caine highlighted more than 1,000 targets hit during the opening phase, utilizing B-2 stealth bombers for deeply buried command and missile sites, U.S. Navy destroyer-launched Tomahawk cruise missiles, and the first publicly confirmed combat deployment of Task Force Scorpion Strike one-way attack drones.',
          },
          {
            label: 'Layered Air & Missile Defense',
            text: 'Across the Persian Gulf and Levant, U.S. Patriot and THAAD batteries worked alongside Aegis ballistic-missile-defense Navy destroyers to intercept hundreds of incoming Iranian ballistic missiles and persistent one-way attack drone swarms.',
          },
          {
            label: 'Objective Stated',
            text: 'The Department of Defense characterized the campaign as a focused effort to permanently dismantle Iran\'s offensive missile, naval, and nuclear capabilities. President Trump initially suggested active major combat operations could conclude within "four weeks or less."',
          },
        ],
      },
      {
        id: 'ef-sec-4',
        number: 'SECTION 04',
        title: 'Iranian Retaliation & Multi-Theater Regional Escalation (Feb 28 – Mar 2026)',
        intro:
          'Tehran responded with sustained regional ballistic missile and drone barrages alongside maritime disruption in the Strait of Hormuz.',
        points: [
          {
            label: 'Regional Missile & Drone Barrages',
            text: 'Within hours of the February 28 strikes, Iran launched waves of ballistic missiles and drones targeting Israel (including a fatal strike in Tel Aviv) and U.S.-aligned nations and bases across Bahrain, Kuwait, Qatar, the UAE, Saudi Arabia (including strikes affecting energy infrastructure such as the Aramco Ras Tanura refinery), Jordan, Oman, Iraq, and Syria.',
          },
          {
            label: 'Strait of Hormuz Crisis',
            text: "Tehran moved to disrupt and block commercial maritime transit through the Strait of Hormuz—one of the world's most critical oil chokepoints—triggering a global fuel-price spike and supply-chain inflation. Independent monitoring by Airwars tracked 13 civilian seafarers killed and 10 injured in Gulf maritime incidents between February and the April ceasefire.",
          },
          {
            label: 'Humanitarian & Infrastructure Impact',
            text: 'Civilian airspace closures rippled across the Middle East, commercial shipping rerouted or anchored outside the Gulf, and regional states activated civil defense shelters nightly during the peak March exchanges.',
          },
        ],
      },
      {
        id: 'ef-sec-5',
        number: 'SECTION 05',
        title: 'Ceasefire, Islamabad Direct Talks & Dual Naval Blockade (April 2026)',
        intro:
          'After a Pakistan-brokered pause and historic direct talks in Islamabad failed to yield a binding treaty, hostilities shifted into a prolonged naval blockade.',
        points: [
          {
            label: 'Brokered Pause',
            text: 'On April 7–8, 2026, President Trump announced a fragile two-week ceasefire brokered by Pakistan, which Iranian officials confirmed in an effort to halt active exchanges and open a diplomatic corridor.',
          },
          {
            label: 'Highest-Level Direct Talks Since 1979',
            text: 'On April 11–12, 2026, U.S. Vice President JD Vance and Iranian Parliament Speaker Mohammad Bagher Ghalibaf held direct face-to-face negotiations in Islamabad, Pakistan—the highest-level direct U.S.–Iran meeting in nearly five decades.',
          },
          {
            label: 'Breakdown & Blockade',
            text: 'When the Islamabad talks failed to yield a binding long-term agreement, hostilities shifted into maritime containment. The U.S. Navy established a formal naval blockade of Iranian ports and vessels transiting the Strait of Hormuz, cutting off commercial access and turning the standoff into a prolonged economic siege.',
          },
        ],
      },
      {
        id: 'ef-sec-6',
        number: 'SECTION 06',
        title: 'Casualties, Economic Toll & Strategic Aftermath (May – Dec 2026)',
        intro:
          'By late 2026, sustained maritime containment and coalition combat losses reshaped regional deterrence and global energy security.',
        points: [
          {
            label: 'U.S. & Coalition Toll',
            text: 'Official CENTCOM and Department of Defense figures tallied 23 U.S. service members killed (26 in independent estimates) and 871 wounded, while congressional oversight reports highlighted notable aircraft losses and munitions stockpile shortfalls.',
          },
          {
            label: 'Economic Collapse (IMF Assessment, Dec 2026)',
            text: "By December 2026, the International Monetary Fund (IMF) assessed that the war and sustained U.S. naval blockade had driven Iran's seaborne oil exports from roughly 1.8 million barrels per day pre-war down to zero—crippling state revenue and accelerating domestic inflation.",
          },
          {
            label: 'Strategic Legacy',
            text: 'Operation Epic Fury fundamentally reshaped Middle Eastern deterrence, demonstrated the vulnerabilities of hardened leadership compounds to modern stand-off precision strikes, and cemented maritime blockades and energy chokepoints as central levers of 21st-century conflict.',
          },
        ],
      },
    ],
    timeline: [
      {
        id: 'ef-t1',
        timestamp: 'FEB 15, 2026',
        title: 'CENTCOM ASSESSMENT',
        description:
          'Adm. Brad Cooper submits a classified postwar planning assessment to Gen. Dan Caine.',
        media: null,
      },
      {
        id: 'ef-t2',
        timestamp: 'FEB 27, 2026',
        title: 'FINAL GO-ORDER',
        description:
          'President Trump approves Operation Epic Fury at 3:38 p.m. ET ("No aborts. Good luck.").',
        media: null,
      },
      {
        id: 'ef-t3',
        timestamp: 'FEB 28, 2026',
        title: 'OPENING STRIKES',
        description:
          "U.S. and Israel launch Operation Epic Fury & Operation Roaring Lion against Tehran's Pasteur district and military sites; Shajareh Tayyebeh school strike in Minab kills 148–168; Iran retaliates across the region.",
        media: {
          type: 'photo',
          src: '/images/epic-fury-1.avif',
          caption: 'FIG 01 // OPENING WAVE STRIKE SECTOR & REGIONAL DEPLOYMENTS',
        },
      },
      {
        id: 'ef-t4',
        timestamp: 'MAR 1, 2026',
        title: 'LEADERSHIP CONFIRMED KILLED',
        description:
          'Iranian state media confirms the death of Supreme Leader Ali Khamenei alongside top defense and IRGC commanders; 40 days of mourning declared.',
        media: {
          type: 'photo',
          src: '/images/epic-fury-2.avif',
          caption: 'FIG 02 // COALITION PRECISION STRIKE AFTERMATH',
        },
      },
      {
        id: 'ef-t5',
        timestamp: 'MAR 2–5, 2026',
        title: 'PENTAGON BRIEFINGS & ESCALATION',
        description:
          'More than 1,000 targets reported struck; B-2 bombers and Task Force Scorpion Strike drones deployed; Iran strikes regional bases and shuts down Strait of Hormuz transit.',
        media: {
          type: 'photo',
          src: '/images/epic-fury-3.avif',
          caption: 'FIG 03 // STRUCTURAL DAMAGE ASSESSMENT IN URBAN SECTOR',
        },
      },
      {
        id: 'ef-t6',
        timestamp: 'APR 7–8, 2026',
        title: 'PAKISTAN-BROKERED CEASEFIRE',
        description:
          'Two-week pause in active fighting announced and confirmed by both capitals.',
        media: null,
      },
      {
        id: 'ef-t7',
        timestamp: 'APR 11–12, 2026',
        title: 'ISLAMABAD DIRECT TALKS',
        description:
          'VP JD Vance and Speaker Mohammad Bagher Ghalibaf hold the highest-level direct U.S.–Iran talks since 1979; talks stall and U.S. Navy initiates port blockade.',
        media: {
          type: 'photo',
          src: '/images/epic-fury-4.jpg',
          caption: 'FIG 04 // COMPOSITE DAMAGE SURVEY ACROSS TARGETED DISTRICTS',
        },
      },
      {
        id: 'ef-t8',
        timestamp: 'DEC 2026',
        title: 'IMF ECONOMIC ASSESSMENT',
        description:
          "Iran's seaborne oil exports assessed down from ~1.8M barrels/day pre-war to zero; U.S. casualty toll stands at 23 official / 26 independent KIA and 871 wounded.",
        media: null,
      },
    ],
    videos: [
      {
        id: 'ef-v1',
        title: 'TEHRAN STRIKES — AFTERMATH & FIELD FOOTAGE',
        duration: '01:00',
        src: '/videos/operation-epic-fury.mp4',
        poster: '/images/epic-fury-2.avif',
        caption: 'Destruction across Tehran following coordinated U.S.–Israeli strikes.',
      },
    ],
    photos: [
      {
        id: 'ef-p1',
        src: '/images/epic-fury-1.avif',
        caption: 'FIG 01 // TEHRAN STRIKE PLUME & OPENING WAVE IMPACT (FEB 2026)',
      },
      {
        id: 'ef-p2',
        src: '/images/epic-fury-2.avif',
        caption: 'FIG 02 // COALITION PRECISION STRIKE AFTERMATH',
      },
      {
        id: 'ef-p3',
        src: '/images/epic-fury-3.avif',
        caption: 'FIG 03 // STRUCTURAL DAMAGE ASSESSMENT IN URBAN SECTOR',
      },
      {
        id: 'ef-p4',
        src: '/images/epic-fury-4.jpg',
        caption: 'FIG 04 // COMPOSITE DAMAGE SURVEY ACROSS TARGETED DISTRICTS',
      },
    ],
    caseFiles: [
      {
        id: 'ef-cf1',
        code: 'REC-01 // CENTCOM & COALITION COMMAND LOG',
        operationName: 'Operation Epic Fury / Operation Roaring Lion (2026)',
        participatingUnits:
          'U.S. Central Command (CENTCOM), U.S. Navy Carrier & Aegis Groups, USAF B-2 Stealth Wing, Task Force Scorpion Strike, IDF',
        keyFigures:
          'President Donald Trump, VP JD Vance, SecDef Pete Hegseth, Gen. Dan Caine, Adm. Brad Cooper, Ali Khamenei, Mohammad Bagher Ghalibaf',
        outcome:
          '1,000+ opening targets struck; senior Tehran leadership killed; Strait of Hormuz blockade; Iran oil exports reduced to zero by Dec 2026.',
        sources:
          'CENTCOM Briefings, DoD Casualty Tallies, IMF Assessment (Dec 2026), Airwars Maritime Monitoring.',
        drawerNote:
          'Included the first publicly confirmed combat deployment of Task Force Scorpion Strike one-way attack drones and the highest-level U.S.–Iran meeting since 1979.',
      },
    ],
  },

  'havana-port-strikes': {
    slug: 'havana-port-strikes',
    caseNumber: 'OPS-2026',
    year: '2026',
    title: 'HAVANA PORT STRIKES',
    subLabelLine1: 'AIRSTRIKE',
    subLabelLine2: 'OPERATIONS',
    location: 'HAVANA HARBOR, CUBA (~145 KM FROM FLORIDA)',
    coordinates: '23.136° N, 82.345° W',
    heroImage: '/images/havana-3.jpg',
    leadParagraph:
      'Pre-dawn stealth airstrikes hit a naval shipyard and military warehouses in Havana Harbor, closing out 2026 with the most direct U.S. military action against Cuba since 1961 amid sharp legal scrutiny under the 1973 War Powers Resolution.',
    followUpParagraph:
      'At approximately 1:25 a.m. EST on December 28, 2026, U.S. President Donald Trump authorized the operation, with USAF F-35A stealth fighter jets under U.S. Southern Command initiating strikes at 01:57 EST (06:57 UTC) from outside Cuban airspace.',
    keySpecs: [
      { label: 'DATE', value: 'DEC 28, 2026' },
      { label: 'TIME', value: '01:57 EST / 06:57 UTC' },
      { label: 'EXECUTED BY', value: 'USAF F-35A / SOUTHCOM' },
      { label: 'ORDNANCE', value: '32 BOMBS (6 EXPLOSIONS)' },
      { label: 'CASUALTIES / IMPACT', value: '1 INJURED · 4 WAREHOUSES' },
      { label: 'LEGAL SCRUTINY', value: 'UN ART. 2(4) / 1973 WPR' },
    ],
    fullDossierSections: [
      {
        id: 'hp-sec-1',
        number: 'SECTION 01',
        title: 'Stated Objective vs. Independent Evidence',
        intro:
          'Washington framed the strike as a defensive counter-proliferation action, while independent analysts questioned the capabilities of the systems shown.',
        points: [
          {
            label: 'Official Rationale',
            text: 'President Trump and Defense Secretary Pete Hegseth stated the strike aimed to eliminate an alleged Cuban offensive drone and missile program, claiming drones, missiles, and torpedoes posed a "direct threat to our homeland."',
          },
          {
            label: 'Independent Assessment',
            text: 'Defense experts reviewing photos posted by U.S. officials described the depicted systems as mostly short- to medium-range reconnaissance drones that likely do not pose an immediate threat to the U.S. mainland.',
          },
        ],
      },
      {
        id: 'hp-sec-2',
        number: 'SECTION 02',
        title: 'Execution, Targets & Casualties',
        intro:
          'Stealth aircraft operated from outside Cuban airspace to strike port infrastructure in Havana Harbor.',
        points: [
          {
            label: 'Force & Munitions',
            text: 'Carried out by U.S. Southern Command using USAF F-35A stealth fighter jets deploying precision-guided munitions. Trump told Fox News that fighter jets dropped 32 bombs on the target, while an AFP reporter in Havana heard six explosions.',
          },
          {
            label: 'Damage & Casualties',
            text: 'Strikes hit the La Habana Naval Shipyard and adjacent military warehouse facilities roughly 145 km (90 miles) from Florida. U.S. officials reported four warehouses were struck; Cuban President Miguel Díaz-Canel stated one person was injured and military facility infrastructure was damaged.',
          },
        ],
      },
      {
        id: 'hp-sec-3',
        number: 'SECTION 03',
        title: 'Immediate Context (2026 Escalation)',
        intro:
          'The strike followed a year-long U.S. fuel blockade and severe economic contraction across Cuba.',
        points: [
          {
            label: 'Economic & Humanitarian Pressure',
            text: 'Tightened U.S. sanctions and a year-long fuel blockade triggered acute electricity, medicine, and water shortages in Cuba, with Havana projecting a 12% GDP contraction in 2026.',
          },
          {
            label: 'Historical Precedent',
            text: "The operation represents the most direct U.S. military action against Cuba since the 1961 Bay of Pigs Invasion and made Cuba the eighth country struck by the U.S. during Trump's second term.",
          },
        ],
      },
      {
        id: 'hp-sec-4',
        number: 'SECTION 04',
        title: 'Legal & Global Fallout',
        intro:
          'International law scholars, U.S. lawmakers, and foreign governments challenged the strike’s legality while commercial aviation temporarily halted.',
        points: [
          {
            label: 'International Law & UN Charter',
            text: "Legal experts, Amnesty International, and Cuba's UN Mission condemned the strike as likely unlawful under Article 2(4) of the UN Charter, noting the U.S. had not publicly demonstrated an armed attack or imminent threat required for Article 51 self-defense.",
          },
          {
            label: 'U.S. War Powers & Polling',
            text: 'Both Democratic and Republican lawmakers questioned the legality of launching the strike without prior congressional authorization under the 1973 War Powers Resolution. Initial U.S. polling showed Americans disapproving of the attack by roughly a two-to-one margin.',
          },
          {
            label: 'Global Reactions & Aviation Halt',
            text: 'French President Emmanuel Macron stated the strike violated international law; Russia and China condemned it; Britain expressed concern and confirmed no involvement; Mexico urged dialogue. The FAA temporarily halted commercial flights over Cuba (prompting cancellations by American Airlines, Southwest Airlines, and Viva) before airspace gradually reopened by December 31, 2026.',
          },
        ],
      },
    ],
    timeline: [
      {
        id: 'hp-t1',
        timestamp: 'DEC 28, 2026 · 01:25 EST',
        title: 'PRESIDENTIAL AUTHORIZATION',
        description:
          'U.S. President Donald Trump gives the go-ahead for pre-dawn airstrikes targeting Havana Harbor.',
        media: {
          type: 'photo',
          src: '/images/havana-3.jpg',
          caption: 'FIG 01 // SATELLITE IMAGERY — TARGETED HAVANA HARBOR WAREHOUSES',
        },
      },
      {
        id: 'hp-t2',
        timestamp: 'DEC 28, 2026 · 01:57 EST',
        title: 'HAVANA HARBOR AIRSTRIKES',
        description:
          'USAF F-35A stealth jets under U.S. Southern Command strike the La Habana Naval Shipyard and four military warehouses from outside Cuban airspace; six explosions heard in Havana.',
        media: {
          type: 'photo',
          src: '/images/havana-1.jpg',
          caption: 'FIG 02 // LA HABANA NAVAL SHIPYARD STRUCTURAL COLLAPSE',
        },
      },
      {
        id: 'hp-t3',
        timestamp: 'DEC 28–31, 2026',
        title: 'AVIATION HALT & LEGAL FALLOUT',
        description:
          'FAA temporarily halts commercial flights over Cuba as UN Charter Article 2(4) and 1973 War Powers Resolution challenges mount; airspace gradually reopens by Dec 31.',
        media: {
          type: 'photo',
          src: '/images/havana-2.jpg',
          caption: 'FIG 03 // ON-SITE INSPECTION TEAM AT DAMAGED PORT FACILITY',
        },
      },
    ],
    videos: [
      {
        id: 'hp-v1',
        title: 'SATELLITE IMAGERY — HAVANA PORT STRIKES AFTERMATH',
        duration: '01:00',
        src: '/videos/havana-port-strikes.mp4',
        poster: '/images/havana-3.jpg',
        caption: 'Satellite imagery capturing aftermath of U.S. strikes on Havana Port.',
      },
    ],
    photos: [
      {
        id: 'hp-p1',
        src: '/images/havana-3.jpg',
        caption: 'FIG 01 // SATELLITE IMAGERY — TARGETED HAVANA HARBOR WAREHOUSES',
      },
      {
        id: 'hp-p2',
        src: '/images/havana-1.jpg',
        caption: 'FIG 02 // LA HABANA NAVAL SHIPYARD STRUCTURAL COLLAPSE',
      },
      {
        id: 'hp-p3',
        src: '/images/havana-2.jpg',
        caption: 'FIG 03 // ON-SITE INSPECTION TEAM AT DAMAGED PORT FACILITY',
      },
    ],
    caseFiles: [
      {
        id: 'hp-cf1',
        code: 'REC-01 // SOUTHCOM & LEGAL REVIEW LOG',
        operationName: 'Havana Port Strikes (Dec 28, 2026)',
        participatingUnits: 'U.S. Southern Command (SOUTHCOM), USAF F-35A Stealth Fighter Wing',
        keyFigures:
          'President Donald Trump, SecDef Pete Hegseth, President Miguel Díaz-Canel, President Emmanuel Macron',
        outcome:
          'Four military warehouses and naval shipyard infrastructure struck; 1 injured reported by Havana; temporary FAA flight halt and international legal condemnation.',
        sources:
          'AFP Reporting, White House / Pentagon Statements, Amnesty International, FAA NOTAM Logs.',
        drawerNote:
          'Most direct U.S. military action against Cuba since the 1961 Bay of Pigs Invasion; eighth country struck by the U.S. during Trump’s second term.',
      },
    ],
  },

  'russia-ukraine-war-2026': {
    slug: 'russia-ukraine-war-2026',
    caseNumber: 'OPS-2026',
    year: '2026',
    title: 'RUSSIA-UKRAINE WAR: 2026',
    subLabelLine1: 'WAR',
    subLabelLine2: 'OPERATIONS',
    location: 'UKRAINE & DEEP INSIDE RUSSIA',
    coordinates: '50.450° N, 30.523° E',
    heroImage: '/images/ru-war-1.jpg',
    leadParagraph:
      'Nearly five years into the conflict, 2026 shifted toward drone attrition, deep strikes, and four major Ukrainian counteroffensives—closing with pre-ceasefire energy strikes across Kyiv and the largest multi-stage POW exchange of the war.',
    followUpParagraph:
      'Beginning in February 2026, Ukrainian forces launched coordinated counteroffensives across eastern Dnipropetrovsk, Donetsk, and Zaporizhzhia oblasts, achieving a net monthly territorial gain by April 2026 for the first time since the 2024 Kursk offensive.',
    keySpecs: [
      { label: 'CAMPAIGN WINDOW', value: 'FEB–DEC 2026' },
      { label: 'EXECUTED BY', value: 'RF ARMED FORCES / AFU' },
      { label: 'RU MIL. DEATHS (CONF.)', value: '300,131+' },
      { label: 'UA CIV. DEATHS (UN)', value: '18,342 TOTAL' },
      { label: 'COUNTEROFFENSIVES', value: '4 NAMED OPS' },
      { label: 'YEAR-END POW SWAP', value: '350/SIDE × 2 + 1,002' },
    ],
    youtubeEmbed: {
      url: 'https://www.youtube.com/embed/H1p6QZWn4rE',
      title: 'Russia-Ukraine brief ceasefire takes effect after prisoner swap',
      label: 'AL JAZEERA // DEC 31, 2026 (01:41)',
      caption:
        "A New Year's truce between Russia and Ukraine took effect following a new wave of escalated attacks, with 350 prisoners of war from each side exchanged hours before the ceasefire.",
      sourceUrl:
        'https://www.aljazeera.com/video/newsfeed/2026/12/31/russia-ukraine-brief-ceasefire-takes-effect-after-prisoner-swap',
      sourceLabel: 'Watch on Al Jazeera ↗',
      isShort: true,
    },
    fullDossierSections: [
      {
        id: 'ru-sec-1',
        number: 'SECTION 01',
        title: 'Battlefield Overview & The 2026 Strategic Shift',
        intro:
          'Rather than sweeping mechanized breakthroughs, 2026 evolved into a contest of long-range attrition, robotics, unmanned systems, and localized counteroffensives.',
        points: [
          {
            label: 'First Net Monthly Territorial Gain Since 2024',
            text: 'Beginning in February 2026, Ukrainian forces launched coordinated counteroffensives across eastern Dnipropetrovsk Oblast, northern and southwestern Donetsk Oblast, and northeastern Zaporizhzhia Oblast. By April 2026, Ukraine achieved a monthly net gain of territory over Russia for the first time since the 2024 Kursk offensive—marking the largest Ukrainian offensive inside the country since 2023.',
          },
          {
            label: "Disrupting Russia's Spring–Summer Offensive",
            text: 'Ukrainian military leadership (Oleksandr Syrskyi, Mykhailo Drapatyi, Oleh Apostol, and Andriy Biletsky) utilized localized mechanized maneuvers paired with dense drone coverage to prevent Russian forces from executing their planned 2026 spring–summer offensive.',
          },
          {
            label: 'End-of-Year Momentum',
            text: 'Even as Russia continued grinding assaults along the eastern front—including west of Huliaipole toward Orikhiv—Ukrainian forces recorded fresh advances in northern Kharkiv Oblast, the Slovyansk direction, Kostyantynivka, and the Chasiv Yar tactical area in late December 2026.',
          },
        ],
      },
      {
        id: 'ru-sec-2',
        number: 'SECTION 02',
        title: "Ukraine's Four Named 2026 Counteroffensives",
        intro:
          "Four major named operations defined Kyiv's effort to reclaim tactical initiative across northern, eastern, and southeastern sectors.",
        points: [
          {
            label: 'Operation Vivaldi',
            text: 'Focused on pushing Russian forces back from critical Ukrainian supply routes and disrupting southern/eastern logistics, including advances around Ridkodub.',
          },
          {
            label: 'Operation Bear Trap (November 2026)',
            text: 'Conducted in northeastern Ukraine, liberating 14 settlements in the Kharkiv region.',
          },
          {
            label: 'Operation Whale (Publicized December 2026)',
            text: "Carried out in the southeast with heavy drone support (National Guard's Lasar's Group, K-2 Regiment, Special Operations Center A). Ukrainian commanders reported reclaiming 37 settlements and ~875 sq km (ISW independently confirmed at least 383 sq km), inflicting ~5,000 Russian casualties, knocking the Russian 144th Motor Rifle Division out of action as an organized force, and reaching areas near a lithium, tantalum, niobium, and beryllium deposit captured by Russia in June 2025.",
          },
          {
            label: 'Operation Veles',
            text: "Highlighted by Ukraine's Khartiia unit as the world's first full-scale underground counteroffensive maneuver, with Ukrainian troops reportedly advancing 15 kilometers (9 miles) underground to bypass Russian surface defenses and strike behind enemy lines.",
          },
        ],
      },
      {
        id: 'ru-sec-3',
        number: 'SECTION 03',
        title: 'Year-End Strikes & Domestic Missile Campaign (Late Dec 2026)',
        intro:
          'Both sides closed out December 2026 with intensified long-range strikes aimed at degrading infrastructure and military supply chains.',
        points: [
          {
            label: 'Pre-Ceasefire Energy Infrastructure Barrage (Dec 29–30, 2026)',
            text: "Hours before the scheduled New Year's ceasefire began at 23:01 Kyiv time on December 30, Russia launched a heavy missile and long-range drone barrage knocking out electricity in seven of the 10 districts of Kyiv. ISW analysts noted Russia appeared to time massive strike packages immediately before and after short-term holiday truces.",
          },
          {
            label: "Ukraine's All-Domestic Missile Strike (Dec 27, 2026)",
            text: 'President Volodymyr Zelenskyy announced Ukraine struck a target inside Russia using exclusively domestically produced missiles (FP-5, Neptune, Sapsan, and FP-7) for the first time, hitting the Elektrodetal plant in Bryansk Oblast—a supplier of electrical connectors for Iskander-K, Su-34, and Su-35 systems.',
          },
          {
            label: 'Kerch Bridge, Airbases & Cross-Border Spillover',
            text: 'Ukraine struck the Kerch Bridge on Dec 20–21 (suspending rail traffic) and hit Russian Su-34 aircraft at Khanskaya Airbase in Adygea on Dec 30. In Kursk, the local governor reported a Ukrainian drone strike killed 18+ in Lgov on Dec 30 (unverified). Meanwhile, a Russian drone crashed in Moldova on Dec 27 (three others violated airspace), and President Putin acknowledged a Russian missile crossed into Finland.',
          },
        ],
      },
      {
        id: 'ru-sec-4',
        number: 'SECTION 04',
        title: 'Casualties, Losses & Humanitarian Toll (2026 Verified Data)',
        intro:
          'Open-source investigators, UN monitors, and independent journalists released major year-end updates documenting the scale of human losses.',
        points: [
          {
            label: 'Identified Russian Military Deaths & Leaked Mortality Data',
            text: 'By Dec 18, 2026, Mediazona, BBC News Russian, and volunteers confirmed 300,131 deceased Russian military personnel (~141,988 added in 2026), including 100,000+ volunteers, 8,157 officers, and 17 generals (3 killed in 2026: Alexander Otroshchenko, Valery Plokhotnyuk, and Maj. Gen. Anton Grunis). On Nov 1, 2026, Cyber Partisans and Silent Crow leaked unpublished Rosstat mortality data.',
          },
          {
            label: 'Ukrainian Civilian Casualties',
            text: 'The UN Monitoring Mission confirmed 3,305 civilian deaths in Jan–Nov 2026 (18,342 total since Feb 2022). Between June and November alone, at least 2,087 civilians were killed and 12,390 injured. The deadliest single attack occurred on Nov 2, 2026, when nine Russian aerial bombs hit Komyshuvakha near Zaporizhzhia, killing 72 people.',
          },
          {
            label: 'Russian Civilian & Captivity Toll',
            text: "Russia's Investigative Committee cited 1,472 Russian civilian deaths since 2022 (as of July 2026), while CIT recorded 583 civilian fatalities in Jan–Oct 2026 (peaking with 122 in August). Ukrainian authorities and UN Special Rapporteur Mariana Katzarova cited at least 438 Ukrainian deaths in Russian captivity since 2022.",
          },
        ],
      },
      {
        id: 'ru-sec-5',
        number: 'SECTION 05',
        title: 'Holiday Ceasefires & Record Year-End POW Exchanges',
        intro:
          'Diplomacy closed out 2026 around a sequence of short-term truces and the largest multi-stage prisoner swap of the war.',
        points: [
          {
            label: 'Three Holiday Ceasefires',
            text: "The New Year's ceasefire—the second of three scheduled holiday truces—took effect at 23:01 Kyiv time on Dec 30 through early Jan 2, 2027, with a third two-day truce scheduled around Orthodox Christmas on Jan 7, 2027.",
          },
          {
            label: 'Largest Prisoner Exchange of the War',
            text: 'On Dec 30–31, 2026, Russia and Ukraine executed the ninth POW swap of the year, freeing 350 prisoners per side each day at the Novaya Huta crossing. Combined with the Dec 15–16 phase (1,002 Ukrainians returned), this marked the largest multi-stage POW exchange since 2022.',
          },
        ],
      },
    ],
    timeline: [
      {
        id: 'ru-t1',
        timestamp: 'FEB – APR 2026',
        title: 'COORDINATED COUNTEROFFENSIVES & NET GAIN',
        description:
          'Ukraine launches offensives across Dnipropetrovsk, Donetsk, and Zaporizhzhia, achieving a monthly net territorial gain by April 2026 for the first time since 2024.',
        media: {
          type: 'photo',
          src: '/images/ru-war-1.jpg',
          caption: 'FIG 01 // DESTROYED ARMORED COLUMN ALONG CONTESTED FRONT',
        },
      },
      {
        id: 'ru-t2',
        timestamp: 'NOV 1–2, 2026',
        title: 'ROSSTAT LEAK & KOMYSHUVAKHA BOMBING',
        description:
          'Cyber Partisans & Silent Crow leak unpublished Rosstat mortality data (Nov 1); nine Russian aerial bombs hit Komyshuvakha near Zaporizhzhia, killing 72 civilians (Nov 2).',
        media: {
          type: 'photo',
          src: '/images/ru-war-4.webp',
          caption: 'FIG 02 // RESIDENTIAL INFRASTRUCTURE DAMAGE & CIVILIAN TOLL',
        },
      },
      {
        id: 'ru-t3',
        timestamp: 'NOV – DEC 2026',
        title: 'OPERATION BEAR TRAP, WHALE & VELES',
        description:
          'Bear Trap liberates 14 Kharkiv settlements; Operation Whale reclaims 37 settlements (~383 sq km ISW-confirmed); Khartiia executes a 15 km underground maneuver in Operation Veles.',
        media: {
          type: 'photo',
          src: '/images/ru-war-2.jpg',
          caption: 'FIG 03 // DOWNED RUSSIAN AIRCRAFT WRECKAGE IN COMBAT SECTOR',
        },
      },
      {
        id: 'ru-t4',
        timestamp: 'DEC 20–27, 2026',
        title: 'KERCH BRIDGE & ALL-DOMESTIC MISSILE STRIKE',
        description:
          'Kerch Bridge struck Dec 20–21 suspending rail traffic; Ukraine conducts its first all-domestic missile strike (FP-5, Neptune, Sapsan, FP-7) on Bryansk Elektrodetal plant (Dec 27).',
        media: null,
      },
      {
        id: 'ru-t5',
        timestamp: 'DEC 29–31, 2026',
        title: 'KYIV ENERGY BARRAGE & RECORD POW SWAP',
        description:
          'Pre-ceasefire barrage cuts power in 7 of 10 Kyiv districts; New Year truce begins 23:01 Dec 30; 350 prisoners per side freed daily at Novaya Huta (Dec 30–31).',
        media: {
          type: 'photo',
          src: '/images/ru-war-3.jpg',
          caption: 'FIG 04 // URBAN DEVASTATION PRIOR TO YEAR-END CEASEFIRE',
        },
      },
    ],
    videos: [],
    photos: [
      {
        id: 'ru-p1',
        src: '/images/ru-war-1.jpg',
        caption: 'FIG 01 // DESTROYED ARMORED COLUMN ALONG CONTESTED FRONT',
      },
      {
        id: 'ru-p2',
        src: '/images/ru-war-2.jpg',
        caption: 'FIG 02 // DOWNED RUSSIAN AIRCRAFT WRECKAGE IN COMBAT SECTOR',
      },
      {
        id: 'ru-p3',
        src: '/images/ru-war-3.jpg',
        caption: 'FIG 03 // URBAN DEVASTATION IN EASTERN FRONT SECTOR',
      },
      {
        id: 'ru-p4',
        src: '/images/ru-war-4.webp',
        caption: 'FIG 04 // RESIDENTIAL INFRASTRUCTURE DAMAGE & CIVILIAN IMPACT',
      },
    ],
    caseFiles: [
      {
        id: 'ru-cf1',
        code: 'REC-01 // 2026 CAMPAIGN & HUMANITARIAN LOG',
        operationName: 'Russia-Ukraine War (2026 Campaign & Year-End Status)',
        participatingUnits:
          'Armed Forces of Ukraine (AFU, Lasar’s Group, K-2 Regiment, Special Operations Center A, Khartiia), Russian Armed Forces',
        keyFigures:
          'Volodymyr Zelenskyy, Oleksandr Syrskyi, Mykhailo Drapatyi, Oleh Apostol, Andriy Biletsky, Vladimir Putin',
        outcome:
          'Four named Ukrainian counteroffensives; 300,131+ confirmed Russian military deaths; 18,342 UN-verified Ukrainian civilian deaths; record multi-stage Dec 2026 POW exchange.',
        sources:
          'Mediazona / BBC News Russian, UN Monitoring Mission, ISW, Conflict Intelligence Team, AFU Disclosures.',
        drawerNote:
          'Marked Ukraine’s first net monthly territorial gain since the 2024 Kursk offensive and first strike using exclusively domestic missiles (Dec 27, 2026).',
      },
    ],
  },
}

export function getDossierBySlug(slug) {
  if (DOSSIERS_MAP[slug]) return DOSSIERS_MAP[slug]

  const caseEntry =
    archiveCases.find(
      (item) => item.id === slug || item.route === `/case/${slug}`
    ) || archiveCases.find((item) => item.id === 'neptune-spear')

  const isOps =
    caseEntry?.category === 'operations' ||
    caseEntry?.categories?.includes('operations')
  const isNation =
    caseEntry?.category === 'nations' ||
    caseEntry?.categories?.includes('nations')

  return {
    slug: slug || caseEntry.id,
    caseNumber: caseEntry?.caseNumber || 'OPS-FILE',
    year: caseEntry?.year || '2026',
    title: (caseEntry?.title || 'DECLASSIFIED CASE DOSSIER').toUpperCase(),
    subLabelLine1: isOps ? 'COVERT' : isNation ? 'NATION' : 'ARCHIVED',
    subLabelLine2: isOps ? 'OPERATION' : isNation ? 'PROFILE' : 'DOSSIER',
    location: caseEntry?.location || 'CLASSIFIED SECTOR',
    coordinates: 'CLASSIFIED TELEMETRY',
    heroImage: caseEntry?.image,
    heroVideo: '/videos/video_1.mp4',
    leadParagraph:
      caseEntry?.summary ||
      'Declassified archival record compiled from primary intelligence filings, witness logs, and geospatial telemetry.',
    followUpParagraph:
      'Cross-agency operational records, aftermath assessments, and photographic evidence remain indexed under X09 special intelligence protocols for chronological verification.',
    timeline: [
      {
        id: 'g1',
        timestamp: caseEntry?.year || 'PHASE 01',
        title: 'INITIAL INTELLIGENCE & DEPLOYMENT',
        description:
          caseEntry?.summary ||
          'Initial reconnaissance and field verification prior to operational execution.',
        media: caseEntry?.image
          ? {
              type: 'photo',
              src: caseEntry.image,
              caption: `FIG 01 // ${caseEntry.title.toUpperCase()} PRIMARY RECORD`,
            }
          : null,
      },
      {
        id: 'g2',
        timestamp: 'AFTER ACTION',
        title: 'EVIDENCE ARCHIVAL & ASSESSMENT',
        description:
          'Post-operation review, casualty tallying, and strategic impact documentation stored under X09 index telemetry.',
        media: null,
      },
    ],
    videos: [
      {
        id: 'gv1',
        title: `${(caseEntry?.title || 'OPERATION').toUpperCase()} // ARCHIVAL BRIEFING`,
        duration: '01:50',
        src: '/videos/video_1.mp4',
        poster: caseEntry?.image,
        caption: 'Declassified aerial and telemetry log.',
      },
    ],
    photos: [
      {
        id: 'gp1',
        src: caseEntry?.image,
        caption: `FIG 01 // ${(caseEntry?.title || 'CASE FILE').toUpperCase()} (${caseEntry?.year})`,
      },
    ],
    caseFiles: [
      {
        id: 'gcf1',
        code: `REC-01 // ${caseEntry?.caseNumber || 'X09'}`,
        operationName: caseEntry?.title || 'Declassified Operation',
        participatingUnits: 'Joint Special Operations / National Intelligence Authorities',
        keyFigures: 'Command Oversight & Field Reconnaissance Elements',
        outcome: caseEntry?.summary || 'Recorded in X09 dossier archive.',
        sources: 'Declassified Military Logs & Geopolitical Briefings.',
        drawerNote: `Filed under ${caseEntry?.location || 'International Sector'} (${caseEntry?.year}).`,
      },
    ],
  }
}
