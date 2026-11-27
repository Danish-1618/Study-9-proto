export const SST_ENGLISH_SUBJECTS = {
  sst: {
    id: 'sst',
    name: 'Social Science',
    icon: '🌍',
    color: '#d97706',
    softBg: '#fffbeb',
    description: 'History, Geography, Political Science & Economics — timelines, map points, and structured CBSE answers.',
    chapters: [
      {
        id: 'sst-his1',
        number: 'History Ch 1',
        title: 'The French Revolution',
        readTime: '9 min',
        summary: 'Three Estates, storming of the Bastille (14 July 1789), Reign of Terror, role of women, and legacy.',
        notes: [
          {
            heading: '1. Causes of the 1789 Revolution',
            points: [
              '<strong>Social Inequality (Old Regime):</strong> 1st Estate (Clergy) & 2nd Estate (Nobility) enjoyed feudal privileges and tax exemptions. The 3rd Estate (90% peasants, artisans, middle class) bore all taxes (Tithe & Taille).',
              '<strong>Subsistence Crisis:</strong> Rapid population growth + bad harvests caused bread prices to skyrocket.',
              '<strong>Philosophers:</strong> John Locke (<em>Two Treatises of Government</em>), Rousseau (<em>Social Contract</em>), Montesquieu (separation of powers).'
            ]
          },
          {
            heading: '2. Key Dates & Legacy',
            points: [
              '<strong>5 May 1789:</strong> Estates-General called. <strong>20 June 1789:</strong> Tennis Court Oath.',
              '<strong>14 July 1789:</strong> Storming of the Bastille. <strong>1791:</strong> Constitutional Monarchy.',
              '<strong>1793–1794:</strong> Reign of Terror under Maximilien Robespierre (Jacobin Club).',
              '<strong>1804:</strong> Napoleon Bonaparte crowned Emperor; introduced uniform weights/measures and protection of private property.'
            ],
            tip: 'For 5-mark answers, structure with clear headings: Social Causes, Economic Causes, Political Causes, and Role of Philosophers.'
          }
        ],
        solutions: [
          {
            exercise: 'NCERT History Ch 1 • Q1',
            question: 'Describe the circumstances leading to the outbreak of revolutionary protest in France.',
            hint: 'Cover 5 dimensions: Empty treasury, Three Estates, Subsistence crisis, Middle class, and Immediate voting dispute.',
            steps: [
              '1. Empty Treasury: Long wars (including aiding American independence) and extravagant court at Versailles drained funds.',
              '2. Unfair Tax System: Only the 3rd Estate paid taxes (Taille and Tithe); 1st and 2nd Estates were exempt.',
              '3. Subsistence Crisis: Rising population and droughts raised food prices while wages stayed stagnant.',
              '4. Growing Middle Class: Educated lawyers/merchants questioned birth-based privileges.',
              '5. Voting Dispute (May 1789): Louis XVI insisted on one vote per Estate instead of one vote per member; 3rd Estate walked out and formed the National Assembly.'
            ],
            answer: 'Combination of financial crisis, feudal inequality, subsistence crisis, Enlightenment ideas, and the Estates-General voting deadlock sparked the revolution.'
          }
        ],
        quiz: [
          {
            q: 'On which date was the fortress-prison of Bastille stormed?',
            options: ['5 May 1789', '20 June 1789', '14 July 1789', '4 August 1789'],
            correct: 2,
            explanation: 'On 14 July 1789, an agitated crowd stormed and destroyed the Bastille, symbol of the king’s despotic power.'
          },
          {
            q: 'Who wrote "The Social Contract"?',
            options: ['John Locke', 'Jean Jacques Rousseau', 'Montesquieu', 'Voltaire'],
            correct: 1,
            explanation: 'Rousseau proposed a form of government based on a social contract between people and their representatives.'
          },
          {
            q: '"Tithe" was a tax levied by:',
            options: ['The King', 'The Church', 'Feudal Lords', 'Jacobins'],
            correct: 1,
            explanation: 'Tithe was 1/10th of agricultural produce collected by the Church; Taille was the direct tax paid to the State.'
          }
        ],
        importantQuestions: [
          { marks: 5, q: 'Describe the legacy of the French Revolution for the peoples of the world during the 19th and 20th centuries.', a: 'Ideas of liberty, equality, and democratic rights spread across Europe; feudal systems were abolished; inspired colonised nations (including Tipu Sultan & Raja Rammohan Roy in India).' }
        ]
      },
      {
        id: 'sst-geo1',
        number: 'Geography Ch 1',
        title: 'India – Size and Location',
        readTime: '6 min',
        summary: 'Latitudinal & longitudinal extent, Tropic of Cancer, IST (82°30′E), and India’s neighbours.',
        notes: [
          {
            heading: '1. Location & Strategic Size',
            points: [
              '<strong>Latitudes:</strong> 8°4′N to 37°6′N. <strong>Longitudes:</strong> 68°7′E to 97°25′E.',
              '<strong>Tropic of Cancer (23°30′N):</strong> Divides India into almost two equal halves (passes through 8 states: GJ, RJ, MP, CG, JH, WB, TR, MZ).',
              '<strong>Area:</strong> 3.28 million sq km (2.4% of world land area; 7th largest country).',
              '<strong>Standard Meridian:</strong> 82°30′E passing through Mirzapur (UP) sets Indian Standard Time (IST).'
            ],
            tip: 'Gujarat to Arunachal Pradesh spans ~30° of longitude, creating a 2-hour solar time lag — IST avoids clock confusion across the country!'
          }
        ],
        solutions: [
          {
            exercise: 'NCERT Geo Ch 1 • Q2(ii)',
            question: 'The sun rises two hours earlier in Arunachal Pradesh as compared to Gujarat in the west, but the watches show the same time. How does this happen?',
            hint: '30° longitudinal difference × 4 minutes/degree = 120 minutes.',
            steps: [
              'The longitudinal extent between Gujarat (68°7′E) and Arunachal Pradesh (97°25′E) is about 30°.',
              'Earth rotates 360° in 24 hours, i.e., 1° in 4 minutes, so 30° = 120 minutes (2 hours).',
              'To maintain uniform time across India, 82°30′E (Mirzapur) is chosen as the Standard Meridian, so watches everywhere follow IST.'
            ],
            answer: 'All watches in India follow IST based on 82°30′E despite the 2-hour solar difference.'
          }
        ],
        quiz: [
          {
            q: 'Which meridian is taken as the Standard Meridian of India?',
            options: ['23°30′N', '82°30′E', '68°7′E', '97°25′E'],
            correct: 1,
            explanation: '82°30′E passes through Mirzapur in Uttar Pradesh and gives Indian Standard Time.'
          },
          {
            q: 'What is India’s rank in the world in terms of total land area?',
            options: ['5th', '6th', '7th', '8th'],
            correct: 2,
            explanation: 'Russia, Canada, USA, China, Brazil, Australia are larger; India is 7th.'
          }
        ],
        importantQuestions: [
          { marks: 3, q: 'Why is the difference between durations of day and night hardly felt at Kanyakumari but not so in Kashmir?', a: 'Kanyakumari (8°4′N) is near the Equator where day and night are nearly 12 hours each year-round; Kashmir (37°N) is far from the Equator so seasonal tilt causes larger day-night variation.' }
        ]
      },
      {
        id: 'sst-civ1',
        number: 'Civics Ch 1',
        title: 'What is Democracy? Why Democracy?',
        readTime: '7 min',
        summary: 'Core features of democracy, arguments against & for democracy, and broader meanings.',
        notes: [
          {
            heading: '1. Four Essential Features of Democracy',
            points: [
              '1. Major decisions are taken by rulers <strong>elected by the people</strong>.',
              '2. Elections must offer a <strong>free and fair choice</strong> where those currently in power have a fair chance of losing.',
              '3. Universal Adult Franchise: <strong>One person, one vote, one value</strong>.',
              '4. Rule of Law & Respect for Rights: Elected government rules within constitutional limits and citizens’ rights.'
            ]
          }
        ],
        solutions: [
          {
            exercise: 'NCERT Civics Ch 1 • Q5',
            question: 'Why is democracy considered the best form of government?',
            hint: 'Focus on accountability, decision quality, conflict resolution, and citizen dignity.',
            steps: [
              '1. More accountable: Elected leaders must respond to people’s needs (e.g., preventing famines).',
              '2. Better decision-making: Consultation and discussion reduce hasty mistakes.',
              '3. Peaceful conflict resolution: Provides peaceful ways to handle social diversity.',
              '4. Enhances dignity of citizens & allows correcting its own mistakes.'
            ],
            answer: 'Democracy ensures accountability, citizen dignity, better decisions, and peaceful conflict resolution.'
          }
        ],
        quiz: [
          {
            q: 'In a true democracy, the final decision-making power must rest with:',
            options: ['The army', 'An unelected monarch', 'Those elected by the people', 'Foreign advisors'],
            correct: 2,
            explanation: 'Elected representatives derive authority directly from the people.'
          },
          {
            q: 'Which country had a system where PRI won every election until 2000 using unfair tricks?',
            options: ['China', 'Mexico', 'Zimbabwe', 'Estonia'],
            correct: 1,
            explanation: 'In Mexico, the Institutional Revolutionary Party (PRI) used dirty tricks to win elections continuously till 2000.'
          }
        ],
        importantQuestions: [
          { marks: 3, q: 'Give three arguments against democracy commonly raised in debates.', a: '1. Leaders keep changing, leading to instability. 2. Political competition leaves little room for morality. 3. Delays occur due to wide consultations.' }
        ]
      },
      {
        id: 'sst-eco2',
        number: 'Economics Ch 2',
        title: 'People as Resource',
        readTime: '7 min',
        summary: 'Human capital formation, economic activities (Primary, Secondary, Tertiary), and types of unemployment.',
        notes: [
          {
            heading: '1. Human Capital & Economic Sectors',
            points: [
              'Investment in <strong>education, training, and healthcare</strong> turns population into productive <em>Human Capital</em>.',
              '<strong>Primary Sector:</strong> Agriculture, forestry, fishing, mining.',
              '<strong>Secondary Sector:</strong> Manufacturing.',
              '<strong>Tertiary Sector:</strong> Trade, transport, banking, IT, education, healthcare.'
            ]
          },
          {
            heading: '2. Types of Unemployment in India',
            points: [
              '<strong>Seasonal Unemployment:</strong> People do not find work during certain months (common in agriculture).',
              '<strong>Disguised Unemployment:</strong> More people work on a job than actually required (e.g., 8 people on a plot needing 5).',
              '<strong>Educated Unemployment:</strong> Graduates/matriculates unable to find suitable jobs (common in urban areas).'
            ]
          }
        ],
        solutions: [
          {
            exercise: 'NCERT Eco Ch 2 • Q11',
            question: 'What is the difference between disguised unemployment and seasonal unemployment?',
            hint: 'Compare "extra hands with zero extra output" vs "work available only in specific months".',
            steps: [
              'Disguised Unemployment: More workers are engaged than needed; removing extra workers does not reduce total output.',
              'Seasonal Unemployment: Workers are employed only during busy seasons (like sowing/harvesting) and remain idle in the off-season.'
            ],
            answer: 'Disguised = surplus workers with zero marginal productivity; Seasonal = lack of work during off-season months.'
          }
        ],
        quiz: [
          {
            q: 'Which sector includes banking, transport, and teaching?',
            options: ['Primary', 'Secondary', 'Tertiary', 'Quaternary'],
            correct: 2,
            explanation: 'Services like banking, transport, and education belong to the Tertiary sector.'
          },
          {
            q: 'If 7 family members work on a farm that requires only 4 workers, the extra 3 face:',
            options: ['Seasonal unemployment', 'Disguised unemployment', 'Educated unemployment', 'Frictional unemployment'],
            correct: 1,
            explanation: 'Their contribution adds nothing extra to total output — classic disguised unemployment.'
          }
        ],
        importantQuestions: [
          { marks: 3, q: 'Why is human resource considered superior to other resources like land and physical capital?', a: 'Human resource can make use of land and capital; land and capital cannot become useful on their own without human skill and knowledge.' }
        ]
      }
    ]
  },

  english: {
    id: 'english',
    name: 'English',
    icon: '📖',
    color: '#be185d',
    softBg: '#fdf2f8',
    description: 'Beehive, Moments & CBSE Grammar — themes, literary devices, character sketches, and error correction.',
    chapters: [
      {
        id: 'eng-bh1',
        number: 'Beehive Ch 1',
        title: 'The Fun They Had',
        readTime: '6 min',
        summary: 'Isaac Asimov’s futuristic story comparing mechanical teachers in 2157 with human schools of the past.',
        notes: [
          {
            heading: '1. Plot, Characters & Core Theme',
            points: [
              'Set in the year <strong>2157</strong>. Margie (11) and Tommy (13) discover a real printed paper book in Tommy’s attic.',
              'In their era, children learn alone at home from a <strong>mechanical teacher</strong> (screen + homework slot) with telebooks.',
              '<strong>Theme:</strong> Technology makes learning personalised, yet lacks the warmth, shared laughter, and peer bonding of traditional classrooms.'
            ],
            tip: 'Remember Margie’s hate for the homework slot and how the County Inspector slowed the Geography sector to an average 10-year level.'
          }
        ],
        solutions: [
          {
            exercise: 'NCERT Beehive Ch 1 • Thinking About Text Q4',
            question: 'Why did Margie hate school? Why did she think the old kind of school must have been fun?',
            hint: 'Mention her failing Geography tests and the contrast with children learning together.',
            steps: [
              'Margie hated her school because her mechanical teacher had been giving her test after test in Geography, and she kept doing worse.',
              'She also disliked inserting homework and test papers in punch code into the slot.',
              'She thought old schools were fun because neighbourhood kids laughed, shouted in the schoolyard, sat together, learned the same things, and helped each other with homework.'
            ],
            answer: 'Mechanical monotony vs joyful human companionship made her long for old schools.'
          }
        ],
        quiz: [
          {
            q: 'In which year is "The Fun They Had" set?',
            options: ['2057', '2157', '2257', '2100'],
            correct: 1,
            explanation: 'Margie writes in her diary on 17 May 2157: "Today Tommy found a real book!"'
          },
          {
            q: 'Who repaired Margie’s mechanical teacher?',
            options: ['Tommy’s father', 'The County Inspector', 'A robot mechanic', 'Margie’s mother'],
            correct: 1,
            explanation: 'Mrs. Jones called the County Inspector, who adjusted the Geography sector.'
          }
        ],
        importantQuestions: [
          { marks: 5, q: 'Compare the schools of 2157 with present-day schools as depicted in "The Fun They Had".', a: 'Future: solo study at home, screen/telebooks, mechanical teacher, punch code. Present: physical building, human teachers, printed books, peer collaboration and shared joy.' }
        ]
      },
      {
        id: 'eng-poem1',
        number: 'Beehive Poem 1',
        title: 'The Road Not Taken',
        readTime: '5 min',
        summary: 'Robert Frost’s iconic poem on choices, individuality, and how decisions shape our future.',
        notes: [
          {
            heading: '1. Symbolism & Poetic Devices',
            points: [
              '<strong>Two diverging roads:</strong> Metaphor for life choices where one cannot travel both paths.',
              '<strong>Poetic Devices:</strong> Metaphor (roads = life choices), Alliteration ("wanted wear"), Repetition ("ages and ages", "Two roads diverged"), Rhyme scheme: <strong>ABAAB</strong>.',
              '<strong>Message:</strong> Choose thoughtfully; once made, choices rarely lead back to the starting point.'
            ]
          }
        ],
        solutions: [
          {
            exercise: 'NCERT Poem 1 • Q4',
            question: 'What do you think the last two lines of the poem mean? ("I took the one less traveled by, And that has made all the difference.")',
            hint: 'Reflect on courage to choose an unconventional path.',
            steps: [
              'The poet reflects years later with a sigh on his life-defining choice.',
              'Choosing the unconventional ("less traveled") path shaped his unique identity and destiny.'
            ],
            answer: 'Our bold choices define who we become.'
          }
        ],
        quiz: [
          {
            q: 'What is the rhyme scheme of each stanza in "The Road Not Taken"?',
            options: ['AABB', 'ABAB', 'ABAAB', 'ABCAB'],
            correct: 2,
            explanation: 'Each 5-line stanza follows ABAAB (e.g., wood, both, stood, could, undergrowth).'
          },
          {
            q: 'Which poetic device is used in "wanted wear"?',
            options: ['Simile', 'Alliteration', 'Oxymoron', 'Personification'],
            correct: 1,
            explanation: 'Repetition of the initial consonant sound /w/ in "wanted wear" is alliteration.'
          }
        ],
        importantQuestions: [
          { marks: 3, q: 'Why did the poet leave the first road for another day, even though he doubted he would ever come back?', a: 'Both roads looked appealing, but one choice naturally leads onward to another, making return almost impossible.' }
        ]
      },
      {
        id: 'eng-mom1',
        number: 'Moments Ch 1',
        title: 'The Lost Child',
        readTime: '6 min',
        summary: 'Mulk Raj Anand’s touching story showing how parental love outweighs all material attractions.',
        notes: [
          {
            heading: '1. Emotional Arc & Central Message',
            points: [
              'On the way to a spring fair, the child desires toys, burfi, garlands, balloons, and a roundabout ride — yet silently accepts his parents’ refusals.',
              'The moment he loses his parents in the crowd, <strong>none of those attractions matter anymore</strong>; he refuses every offer from the kind stranger and only cries, "I want my mother, I want my father!"'
            ]
          }
        ],
        solutions: [
          {
            exercise: 'NCERT Moments Ch 1 • Q3',
            question: 'Why does the lost child lose interest in the things that he had wanted earlier?',
            hint: 'Contrast security and love with material desires.',
            steps: [
              'Before getting lost, the child felt safe with his parents, so he could enjoy the fair’s colours and sweets.',
              'After separation, fear and insecurity overwhelm him; he realises only his parents’ love gives true comfort.'
            ],
            answer: 'Fear of separation made him realise parents are far more precious than toys or sweets.'
          }
        ],
        quiz: [
          {
            q: 'Which sweet was the child’s favourite at the fair?',
            options: ['Gulab jamun', 'Jalebi', 'Burfi', 'Rasgulla'],
            correct: 2,
            explanation: 'The child murmured "I want that burfi," knowing it was his favourite sweet.'
          }
        ],
        importantQuestions: [
          { marks: 4, q: 'How did the kind stranger try to soothe the lost child?', a: 'He lifted the child gently and offered him the roundabout ride, snake-charmer music, balloons, garland, and sweets — all of which the child refused.' }
        ]
      },
      {
        id: 'eng-gram1',
        number: 'Grammar',
        title: 'Tenses, Modals & Determiners',
        readTime: '7 min',
        summary: 'High-scoring CBSE Integrated Grammar rules for Gap Filling, Editing, and Reported Speech.',
        notes: [
          {
            heading: '1. Quick CBSE Grammar Rules',
            points: [
              '<strong>Subject–Verb Concord:</strong> "Each / Every / Neither / Either" + singular noun takes a <strong>singular verb</strong> (e.g., Each of the boys <em>was</em> present).',
              '<strong>Since vs For:</strong> "Since" for a point of time (since 2020, since morning); "For" for a duration (for 3 hours).',
              '<strong>Modals:</strong> Must (strong obligation), Ought to (moral duty), Might (weak possibility), Would rather (preference).'
            ],
            mistake: 'After "did" or any modal (can, could, will, should, must), ALWAYS use the base V1 form of the verb (e.g., "He did not went" ❌ → "He did not go" ✅).'
          }
        ],
        solutions: [
          {
            exercise: 'CBSE Grammar Practice • Editing',
            question: 'Correct the error: "Neither of the two answers are correct, and he did not wrote the final step."',
            hint: 'Check concord for "Neither" and verb form after "did not".',
            steps: [
              '"Neither of..." takes a singular verb ⇒ replace "are" with "is".',
              'After "did not", use V1 ⇒ replace "wrote" with "write".'
            ],
            answer: 'Neither of the two answers is correct, and he did not write the final step.'
          }
        ],
        quiz: [
          {
            q: 'Choose the correct option: "By the time we reached the station, the train ____."',
            options: ['left', 'has left', 'had left', 'was leaving'],
            correct: 2,
            explanation: 'When two actions occur in the past, the earlier action takes Past Perfect ("had left").'
          },
          {
            q: 'Identify the correct sentence:',
            options: ['Each of the students have a book.', 'Each of the students has a book.', 'Each of the student has a book.', 'Each students have a book.'],
            correct: 1,
            explanation: '"Each of + plural noun" takes a singular verb ("has").'
          }
        ],
        importantQuestions: [
          { marks: 2, q: 'Convert to reported speech: Rahul said to me, "I am revising Science now."', a: 'Rahul told me that he was revising Science then.' }
        ]
      }
    ]
  }
};

export const SAMPLE_PAPERS = [
  {
    id: 'paper-maths-annual',
    subject: 'maths',
    title: 'CBSE Pattern Sample Paper — Mathematics (Class 9)',
    pattern: '80 Marks Pattern • 3 Hours • Sections A–E Preview',
    yearTag: 'Latest CBSE Rationalised Pattern',
    questions: [
      {
        section: 'Section A (1 Mark MCQ / Assertion)',
        marks: 1,
        q: 'If (2, 0) is a solution of the linear equation 2x + 3y = k, then find the value of k.',
        answer: 'Substitute x = 2, y = 0 ⇒ 2(2) + 3(0) = k ⇒ k = 4.'
      },
      {
        section: 'Section B (2 Marks Short Answer)',
        marks: 2,
        q: 'Find the value of k if (x − 1) is a factor of 4x³ + 3x² − 4x + k.',
        answer: 'By Factor Theorem, p(1) = 0 ⇒ 4(1) + 3(1) − 4(1) + k = 0 ⇒ 3 + k = 0 ⇒ k = −3.'
      },
      {
        section: 'Section C (3 Marks)',
        marks: 3,
        q: 'Rationalise the denominator and simplify: (√5 − √3) / (√5 + √3).',
        answer: 'Multiply by (√5 − √3)/(√5 − √3) = (5 + 3 − 2√15) / (5 − 3) = (8 − 2√15)/2 = 4 − √15.'
      },
      {
        section: 'Section D (5 Marks Long Answer)',
        marks: 5,
        q: 'A conical tent is 10 m high and the radius of its base is 24 m. Find (i) slant height of the tent, (ii) cost of canvas required to make the tent if 1 m² canvas costs ₹70.',
        answer: '(i) l = √(r² + h²) = √(24² + 10²) = √676 = 26 m. (ii) CSA = πrl = (22/7)×24×26 m². Cost = (22/7)×24×26×70 = 22×24×26×10 = ₹1,37,280.'
      },
      {
        section: 'Section E (4 Marks Case-Based)',
        marks: 4,
        q: 'A triangular park has sides 120 m, 80 m, and 50 m. A gardener puts a fence all around leaving a space 3 m wide for a gate on one side, and plants grass inside. Find (i) fencing length needed, (ii) area of the park.',
        answer: '(i) Perimeter = 120 + 80 + 50 = 250 m; Fence = 250 − 3 = 247 m. (ii) s = 125 m; Area = √[125×5×45×75] = 375√15 m².'
      }
    ]
  },
  {
    id: 'paper-science-annual',
    subject: 'science',
    title: 'CBSE Pattern Sample Paper — Science (Class 9)',
    pattern: '80 Marks Pattern • Physics, Chemistry & Biology Mix',
    yearTag: 'Previous Years’ CBSE Pattern',
    questions: [
      {
        section: 'Section A (1 Mark Assertion-Reason)',
        marks: 1,
        q: 'Assertion (A): Ice floats on water. Reason (R): Ice has lower density than liquid water due to cage-like structure.',
        answer: 'Both A and R are true, and R is the correct explanation of A.'
      },
      {
        section: 'Section B (2 Marks)',
        marks: 2,
        q: 'Why does a gun recoil backward when a bullet is fired?',
        answer: 'By Newton’s Third Law (and conservation of momentum), the gun exerts a forward action force on the bullet, and the bullet exerts an equal backward reaction force on the gun.'
      },
      {
        section: 'Section C (3 Marks)',
        marks: 3,
        q: 'Write three differences between Lysosomes and Mitochondria.',
        answer: 'Mitochondria: double membrane, produces ATP (powerhouse), has own DNA/ribosomes. Lysosomes: single membrane, contains hydrolytic digestive enzymes (suicide bags), lacks DNA.'
      },
      {
        section: 'Section D (5 Marks Numerical)',
        marks: 5,
        q: 'A stone is thrown vertically upward with an initial velocity of 40 m/s. Taking g = 10 m/s², find (i) maximum height reached, (ii) net displacement, and (iii) total distance covered when it returns to ground.',
        answer: '(i) v² − u² = 2as ⇒ 0 − 1600 = 2(−10)h ⇒ h = 80 m. (ii) Net displacement = 0 m (returns to start). (iii) Total distance = 80 + 80 = 160 m.'
      }
    ]
  },
  {
    id: 'paper-sst-annual',
    subject: 'sst',
    title: 'CBSE Pattern Sample Paper — Social Science (Class 9)',
    pattern: '80 Marks Pattern • History, Geo, Civics, Economics',
    yearTag: 'CBSE Competency Pattern',
    questions: [
      {
        section: 'Section B (2 Marks)',
        marks: 2,
        q: 'Mention any two steps taken by Robespierre’s government to bring equality in France.',
        answer: '1. Rationing of meat and bread; maximum ceiling on wages and prices. 2. Traditional "Monsieur/Madame" replaced with "Citoyen/Citoyenne" (Citizen).'
      },
      {
        section: 'Section C (3 Marks)',
        marks: 3,
        q: 'Why is India’s central location at the head of the Indian Ocean considered of great significance?',
        answer: '1. Connects West Asia, Africa, and Europe with East Asia via trans-Indian Ocean routes. 2. Long coastline (7,516.6 km) aids maritime trade. 3. Protruding Deccan Peninsula provides strategic reach.'
      },
      {
        section: 'Section D (5 Marks)',
        marks: 5,
        q: 'Explain any five measures to reduce educated unemployment in India.',
        answer: '1. Vocational and skill-based education. 2. Promotion of small-scale and IT/service industries. 3. Easy credit for self-employment startups. 4. Strengthening rural non-farm sectors. 5. Linking school curricula with market demand.'
      }
    ]
  },
  {
    id: 'paper-english-annual',
    subject: 'english',
    title: 'CBSE Pattern Sample Paper — English Language & Literature',
    pattern: '80 Marks Pattern • Grammar & Literature',
    yearTag: 'Latest CBSE Pattern',
    questions: [
      {
        section: 'Section B (Grammar • 1 Mark)',
        marks: 1,
        q: 'Fill in the blank: "Neither the teacher nor the students ____ aware of the schedule change." (was / were)',
        answer: '"were" — with Neither...nor, the verb agrees with the nearer subject ("students", plural).'
      },
      {
        section: 'Section C (Literature • 3 Marks)',
        marks: 3,
        q: 'What message does Robert Frost convey through "The Road Not Taken"?',
        answer: 'Life presents tough choices where we cannot experience every path; thoughtful, courageous decisions shape our individuality and future.'
      },
      {
        section: 'Section C (Long Answer • 6 Marks)',
        marks: 6,
        q: 'Imagine you are Margie from "The Fun They Had". Write a diary entry describing your excitement after reading Tommy’s printed book about old schools.',
        answer: 'Include date (17 May 2157), shock at static yellow crinkly pages, frustration with the mechanical teacher’s Geography tests, and longing to laugh and study with friends in a real building.'
      }
    ]
  }
];
