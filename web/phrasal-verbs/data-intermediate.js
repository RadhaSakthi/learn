(function () {
  window.PV_LEVEL_INTERMEDIATE = {
    id: "intermediate",
    name: "Intermediate",
    short: "Interm",
    tagline: "Academic & Journalistic SAT Reading Phrasal Verbs",
    color: "#2563eb",
    pillClass: "pill-intermediate",
    days: [
      {
        id: "i-d1",
        dayNumber: 1,
        title: "Paleontology Discovery",
        theme: "Earth Science & Fossil Evidence",
        verbs: [
          {
            id: "i01",
            verb: "account for",
            meaning: "To explain the cause or reason for something, or to make up a specified portion of a whole.",
            satEquivalent: "explain; constitute",
            separable: false,
            example: "Seasonal flooding may account for the dense concentration of shells in the upper silt layer.",
            tip: "On the SAT, watch for both meanings: 'explain' (account for an anomaly) and 'comprise' (account for 40% of emissions)."
          },
          {
            id: "i02",
            verb: "bear out",
            meaning: "To confirm, support, or prove the accuracy of a claim, prediction, or theory with evidence.",
            satEquivalent: "corroborate; substantiate",
            separable: true,
            example: "Subsequent isotopic tests bore out the team's hypothesis about an arid climate shift.",
            tip: "Past tense is 'bore out' and past participle is 'borne out'—do not confuse with 'born'."
          },
          {
            id: "i03",
            verb: "rule out",
            meaning: "To exclude a possibility, explanation, or option because evidence contradicts it.",
            satEquivalent: "preclude; eliminate",
            separable: true,
            example: "Unbroken sediment layers allowed geologists to rule out a sudden landslide.",
            tip: "Frequently paired with 'cannot' in cautious scientific writing ('cannot rule out') to signal an open possibility."
          },
          {
            id: "i04",
            verb: "stem from",
            meaning: "To originate from or be caused directly by a particular source or condition.",
            satEquivalent: "originate from; derive from",
            separable: false,
            example: "The unusual pitting on the femur appears to stem from prolonged exposure to acidic groundwater.",
            tip: "Always points backward from an effect to its root cause; never separable."
          },
          {
            id: "i05",
            verb: "point to",
            meaning: "To indicate, suggest, or serve as evidence for a particular conclusion or trend.",
            satEquivalent: "indicate; suggest",
            separable: false,
            example: "Parallel claw impressions along the ridge point to coordinated foraging rather than solitary scavenging.",
            tip: "Signals tentative or suggestive evidence—softer than 'prove' or 'confirm', a classic SAT tone distinction."
          }
        ],
        story: {
          title: "Clues in the Patagonian Silt",
          genre: "Paleontology · Science Report",
          paragraphs: [
            "When paleontologist Elena Vargas first surveyed a newly exposed Cretaceous bonebed in southern Patagonia, one detail immediately puzzled her crew: dozens of juvenile titanosaur skeletons lay packed shoulder to shoulder, yet adult specimens were entirely absent. Initial reports suggested that a flash flood might {{i01|account for}} the tightly clustered remains, sweeping smaller animals into a bend in an ancient river channel.",
            "Closer sediment analysis, however, forced the researchers to {{i03|rule out}} a violent flood. The fine-grained mudstone surrounding the bones showed no ripple marks, gravel streaks, or directional alignment typical of fast-moving water. Instead, chemical assays revealed elevated sulfur and clay deposits that appeared to {{i04|stem from}} a slowly drying seasonal lagoon, where young dinosaurs likely congregated as nearby watering holes evaporated.",
            "Microscopic growth rings inside the leg bones soon {{i02|bore out}} this drought-refuge model. Nearly every specimen showed an identical stress band formed during its final months, matching the geochemical timeline of the shrinking basin. Together, the mineral signature and bone histology {{i05|point to}} a nursery-like social structure in which juveniles traveled in age-segregated herds long before reaching adult size."
          ]
        },
        questions: [
          {
            id: "i-d1-q1",
            skill: "words-in-context",
            prompt: "As used in the third paragraph, 'bore out' most nearly means:",
            choices: [
              "gradually eroded",
              "provided confirmation for",
              "publicly questioned",
              "endured despite difficulty"
            ],
            correctIndex: 1,
            hint: "Check how the microscopic growth rings relate to the drought-refuge model introduced in paragraph 2.",
            explanation: "The matching stress bands and geochemical timeline confirmed the drought-refuge model, so 'bore out' means 'provided confirmation for' (corroborated).",
            trap: "'Endured despite difficulty' confuses 'bear out' (corroborate) with 'bear' meaning tolerate or withstand."
          },
          {
            id: "i-d1-q2",
            skill: "comprehension",
            prompt: "According to the passage, why did Vargas's team reject the flash-flood explanation?",
            choices: [
              "Adult titanosaur fossils were discovered upstream from the bonebed.",
              "Sulfur levels in the mudstone were too low to indicate standing water.",
              "The surrounding rock lacked physical indicators of rapid water movement.",
              "Growth rings in the leg bones showed the animals died across several decades."
            ],
            correctIndex: 2,
            hint: "Re-read the second sentence of the second paragraph for specific sediment evidence.",
            explanation: "The mudstone showed no ripple marks, gravel streaks, or directional alignment typical of fast-moving water, which led the team to rule out a violent flood.",
            trap: "The first choice invents a detail about adult fossils upstream; the passage notes adult specimens were absent."
          },
          {
            id: "i-d1-q3",
            skill: "inference",
            prompt: "Based on the passage, which inference about juvenile titanosaurs is best supported?",
            choices: [
              "They may have formed groups separate from older members of their species.",
              "They migrated out of Patagonia whenever seasonal lagoons dried up.",
              "They grew significantly faster during droughts than during wet periods.",
              "They were less vulnerable to rapid river currents than adult titanosaurs were."
            ],
            correctIndex: 0,
            hint: "Look at the final sentence's phrase 'age-segregated herds' together with the opening observation.",
            explanation: "The absence of adults alongside clustered juveniles with matching stress bands points to juveniles traveling in age-segregated herds separate from adults.",
            trap: "The second choice contradicts the passage: the juveniles congregated at the drying lagoon rather than migrating away."
          },
          {
            id: "i-d1-q4",
            skill: "rhetoric",
            prompt: "What is the primary function of the first paragraph in the structure of the passage?",
            choices: [
              "It compares two competing methods of dating Cretaceous mudstone.",
              "It establishes the economic significance of fossil excavation in Patagonia.",
              "It explains why geochemical testing is more reliable than bone histology.",
              "It introduces an anomalous fossil pattern and an initial hypothesis later overturned."
            ],
            correctIndex: 3,
            hint: "Notice how paragraph 1 sets up both a mystery (clustered juveniles, no adults) and a preliminary idea (flash flood).",
            explanation: "Paragraph 1 presents the puzzling juvenile-only bonebed and the initial flash-flood explanation, setting up the turn in paragraph 2 where sediment evidence rules it out.",
            trap: "The first and third choices focus on methodology comparisons that the passage never debates."
          }
        ]
      },
      {
        id: "i-d2",
        dayNumber: 2,
        title: "Clean Energy Grid Transition",
        theme: "Energy Policy & Infrastructure",
        verbs: [
          {
            id: "i06",
            verb: "bring about",
            meaning: "To cause a significant change, outcome, or transformation to happen.",
            satEquivalent: "precipitate; effectuate",
            separable: true,
            example: "Targeted tax credits helped bring about a rapid decline in utility-scale battery prices.",
            tip: "Stronger and more direct than 'contribute to'; implies acting as a primary driver of change."
          },
          {
            id: "i07",
            verb: "call for",
            meaning: "To require, necessitate, or publicly demand a specific action or measure.",
            satEquivalent: "necessitate; demand",
            separable: false,
            example: "Integrating variable wind power calls for more flexible regional transmission lines.",
            tip: "Can mean 'require' (impersonal subject: 'the plan calls for') or 'advocate for' (human subject: 'analysts call for')."
          },
          {
            id: "i08",
            verb: "phase out",
            meaning: "To discontinue, retire, or remove something gradually in planned stages.",
            satEquivalent: "gradually discontinue; retire",
            separable: true,
            example: "Several coastal municipalities plan to phase out diesel backup generators by 2032.",
            tip: "The word 'gradually' is baked into 'phase out'—SAT trap answers often substitute 'abruptly abolish'."
          },
          {
            id: "i09",
            verb: "ramp up",
            meaning: "To increase the level, speed, or scale of production, activity, or output sharply.",
            satEquivalent: "escalate; accelerate",
            separable: true,
            example: "Turbine manufacturers scrambled to ramp up assembly after grid operators doubled orders.",
            tip: "Common in economics and technology passages; opposite of 'scale back' or 'wind down'."
          },
          {
            id: "i10",
            verb: "rely on",
            meaning: "To depend on someone or something for support, supply, or proper functioning.",
            satEquivalent: "depend on; count on",
            separable: false,
            example: "Older distribution networks still rely on mechanical relays installed half a century ago.",
            tip: "Inseparable prepositional verb; watch for shifts from 'rely on X' to 'diversify away from X' in policy passages."
          }
        ],
        story: {
          title: "Rewiring the Harbor Grid",
          genre: "Energy Policy · Journalism",
          paragraphs: [
            "For decades, the industrial port district of New Haven-East had to {{i10|rely on}} two aging oil-fired generating stations whenever August heat waves pushed air-conditioning demand to its peak. Those plants kept lights on during storms, yet their high emissions and rising maintenance bills finally convinced state regulators to {{i08|phase out}} both facilities over a six-year schedule rather than investing in another costly overhaul.",
            "Replacing dependable peak power with offshore wind and rooftop solar, however, {{i07|calls for}} far more than erecting turbines. Because coastal breezes often lull at dusk just as residential electricity use spikes, grid planners had to {{i09|ramp up}} construction of lithium-iron-phosphate battery parks capable of discharging four hours of stored energy within seconds of a voltage drop.",
            "Engineers initially worried that coordinating hundreds of dispersed solar arrays and storage sites would strain legacy substations. Instead, automated forecasting software paired with modular storage helped {{i06|bring about}} a steadier frequency profile than the old combustion turbines had ever achieved, offering a practical blueprint for other coastal grids navigating decarbonization."
          ]
        },
        questions: [
          {
            id: "i-d2-q1",
            skill: "words-in-context",
            prompt: "As used in the first paragraph, 'phase out' most nearly means:",
            choices: [
              "immediately demolish",
              "temporarily inspect",
              "gradually retire",
              "quietly subsidize"
            ],
            correctIndex: 2,
            hint: "Notice the phrase 'over a six-year schedule' immediately following the verb.",
            explanation: "Regulators planned to remove both oil-fired stations across a six-year timeline, so 'phase out' means 'gradually retire'.",
            trap: "'Immediately demolish' misses the staged, incremental meaning built into 'phase out' and confirmed by 'six-year schedule'."
          },
          {
            id: "i-d2-q2",
            skill: "comprehension",
            prompt: "According to the passage, why did grid planners build large battery parks alongside renewable installations?",
            choices: [
              "Wind generation often declines in the evening right as household demand increases.",
              "Offshore wind turbines cannot operate during August heat waves.",
              "State regulators prohibited the construction of any new substations.",
              "Lithium batteries are less expensive to maintain than automated software."
            ],
            correctIndex: 0,
            hint: "Check the second sentence of the second paragraph.",
            explanation: "Coastal breezes tend to lull at dusk just as residential electricity use spikes, so batteries were built to discharge stored power rapidly during that gap.",
            trap: "The second choice exaggerates the timing mismatch into a total inability to operate during heat waves."
          },
          {
            id: "i-d2-q3",
            skill: "inference",
            prompt: "Which conclusion about the transition is best supported by the third paragraph?",
            choices: [
              "Legacy substations had to be completely replaced before software was installed.",
              "The old oil-fired stations delivered more stable grid frequency than battery parks.",
              "Other coastal cities have already rejected the port district's model as too complex.",
              "The technical risks engineers anticipated proved more manageable than expected."
            ],
            correctIndex: 3,
            hint: "Contrast the opening sentence of paragraph 3 ('initially worried') with the outcome ('Instead...').",
            explanation: "Engineers worried dispersed renewables would strain substations, yet automated software and modular storage produced an even steadier frequency profile than before.",
            trap: "The second choice reverses the comparison stated in the passage."
          },
          {
            id: "i-d2-q4",
            skill: "rhetoric",
            prompt: "How does the second paragraph contribute to the author's overall argument?",
            choices: [
              "It argues that offshore wind should be abandoned in favor of oil-fired plants.",
              "It details the technical obstacle of intermittency and the infrastructure used to solve it.",
              "It critiques state regulators for setting an unrealistic six-year timeline.",
              "It compares battery chemistries to prove lithium-iron-phosphate is obsolete."
            ],
            correctIndex: 1,
            hint: "Note the transition word 'however' at the start of paragraph 2 and what follows it.",
            explanation: "After paragraph 1 announces the planned retirement of oil plants, paragraph 2 explains the practical engineering challenge (evening wind lulls) and the storage buildout required to address it.",
            trap: "The third choice assumes a critical tone toward regulators that never appears in the text."
          }
        ]
      },
      {
        id: "i-d3",
        dayNumber: 3,
        title: "Biomedical Trial Review",
        theme: "Clinical Medicine & Methodology",
        verbs: [
          {
            id: "i11",
            verb: "carry on",
            meaning: "To continue an activity, investigation, or process, especially despite obstacles or setbacks.",
            satEquivalent: "persevere; proceed",
            separable: false,
            example: "Despite modest interim numbers, the ethics board authorized investigators to carry on with the study.",
            tip: "In academic contexts, 'carry on' emphasizes persistence after a potential stopping point."
          },
          {
            id: "i12",
            verb: "come about",
            meaning: "To happen, arise, or occur, especially as the result of a specific chain of events.",
            satEquivalent: "transpire; arise",
            separable: false,
            example: "Clinicians struggled to determine how the abrupt drop in inflammation had come about.",
            tip: "Intransitive—it never takes a direct object ('how it came about', never 'came about it')."
          },
          {
            id: "i13",
            verb: "draw on",
            meaning: "To make use of knowledge, data, expertise, or resources as a basis for action or analysis.",
            satEquivalent: "utilize; leverage",
            separable: false,
            example: "To refine dosage thresholds, the statisticians drew on ten years of hospital biomarker archives.",
            tip: "Always inseparable; frequently signals interdisciplinary or historical borrowing in SAT passages."
          },
          {
            id: "i14",
            verb: "fall short of",
            meaning: "To fail to reach an expected standard, target, threshold, or goal.",
            satEquivalent: "fail to meet; underperform",
            separable: false,
            example: "Overall recovery rates fell short of the benchmark required for immediate regulatory approval.",
            tip: "A three-word phrasal verb—never separate it, and notice that it quantifies a gap against a specific benchmark."
          },
          {
            id: "i15",
            verb: "zero in on",
            meaning: "To focus attention or investigation sharply on one specific factor, group, or detail.",
            satEquivalent: "pinpoint; concentrate on",
            separable: false,
            example: "Follow-up lab assays zeroed in on a single enzyme variant shared by the strongest responders.",
            tip: "Suggests narrowing from a broad dataset down to a precise target."
          }
        ],
        story: {
          title: "Reading Between the Clinical Averages",
          genre: "Clinical Medicine · Research Summary",
          paragraphs: [
            "At the midpoint of a three-year cardiology trial testing an anti-inflammatory drug called Veradin, the headline statistics looked discouraging. Across all 1,800 volunteers, reductions in arterial plaque {{i14|fell short of}} the fifteen-percent benchmark the pharmaceutical sponsor had set for phase-three expansion. Several advisors recommended halting enrollment early to conserve research funding.",
            "Rather than scrapping the protocol, principal investigator Dr. Priya Nair persuaded the oversight committee to {{i11|carry on}} while her biostatisticians re-examined baseline blood panels. By {{i13|drawing on}} a genomic registry compiled by an independent European consortium, the team noticed a striking split: patients carrying a specific immune-receptor marker experienced nearly triple the average benefit, whereas non-carriers showed almost none.",
            "Once researchers {{i15|zeroed in on}} that biomarker subgroup, they could trace how the unexpected divergence had {{i12|come about}}. Veradin selectively dampened an overactive signaling pathway present chiefly in carriers. Although the drug will never serve as a universal cardiac therapy, the secondary analysis reshaped the trial into a targeted precision-medicine study rather than an abandoned failure."
          ]
        },
        questions: [
          {
            id: "i-d3-q1",
            skill: "words-in-context",
            prompt: "As used in the third paragraph, 'zeroed in on' most nearly means:",
            choices: [
              "focused precisely on",
              "completely eliminated",
              "reduced the value of",
              "briefly glanced at"
            ],
            correctIndex: 0,
            hint: "Consider how the researchers shifted from 1,800 volunteers to a single biomarker subgroup.",
            explanation: "The team narrowed its analysis directly onto the subgroup with the immune-receptor marker, so 'zeroed in on' means 'focused precisely on'.",
            trap: "'Completely eliminated' and 'reduced the value of' play off the literal word 'zero', a classic SAT literal-meaning distractor."
          },
          {
            id: "i-d3-q2",
            skill: "comprehension",
            prompt: "What enabled Dr. Nair's team to identify the subgroup that responded strongly to Veradin?",
            choices: [
              "Doubling the dosage given to volunteers during the second year",
              "Enrolling an additional 1,800 patients from European hospitals",
              "Replacing the oversight committee with independent biostatisticians",
              "Consulting an external European genomic registry alongside baseline blood data"
            ],
            correctIndex: 3,
            hint: "Look closely at the second sentence of the second paragraph.",
            explanation: "The team re-examined baseline blood panels while drawing on a genomic registry compiled by an independent European consortium.",
            trap: "The second choice confuses using a European genomic registry with recruiting new volunteers from European hospitals."
          },
          {
            id: "i-d3-q3",
            skill: "inference",
            prompt: "What does the passage imply about relying solely on whole-trial averages in clinical studies?",
            choices: [
              "Whole-trial averages are legally invalid without genomic registries.",
              "Aggregate numbers can obscure strong therapeutic effects limited to specific patient subgroups.",
              "Midpoint reviews almost always overestimate a drug's eventual performance.",
              "Sponsors intentionally set benchmarks too high to terminate expensive trials."
            ],
            correctIndex: 1,
            hint: "Compare the discouraging overall result in paragraph 1 with the biomarker split in paragraph 2.",
            explanation: "Because non-carriers showed almost no benefit, the overall average fell short of the benchmark and nearly hid a triple-strength benefit among carriers.",
            trap: "The first and fourth choices introduce extreme legal or motivational claims unsupported by the text."
          },
          {
            id: "i-d3-q4",
            skill: "rhetoric",
            prompt: "Why does the author mention in the final sentence that Veradin 'will never serve as a universal cardiac therapy'?",
            choices: [
              "To argue that the oversight committee made a mistake in continuing the trial",
              "To prove that precision medicine is less cost-effective than broad treatments",
              "To qualify the success of the trial and keep the conclusion balanced and accurate",
              "To suggest that European patients respond differently from other populations"
            ],
            correctIndex: 2,
            hint: "Pay attention to the concessive word 'Although' introducing the final sentence.",
            explanation: "By acknowledging that Veradin is not a universal treatment, the author maintains a measured, scientifically accurate tone while highlighting its value for a targeted group.",
            trap: "The first choice misreads a careful qualification as a rejection of the whole study."
          }
        ]
      },
      {
        id: "i-d4",
        dayNumber: 4,
        title: "Civic Transit Debate",
        theme: "Urban Policy & Public Discourse",
        verbs: [
          {
            id: "i16",
            verb: "weigh in on",
            meaning: "To contribute an opinion, judgment, or comment to a public discussion or debate.",
            satEquivalent: "opine on; comment on",
            separable: false,
            example: "Small-business owners and commuters alike arrived early to weigh in on the parking ordinance.",
            tip: "Three-word phrasal verb; implies entering an active debate where multiple viewpoints compete."
          },
          {
            id: "i17",
            verb: "touch on",
            meaning: "To mention or address a subject briefly without exploring it in full depth.",
            satEquivalent: "briefly address; allude to",
            separable: false,
            example: "The mayor's speech touched on bus electrification but spent most of its time on bridge repairs.",
            tip: "Signals limited coverage—if an SAT question asks whether a topic was thoroughly analyzed, 'touched on' means no."
          },
          {
            id: "i18",
            verb: "boil down to",
            meaning: "To be reducible to one essential issue, core reason, or fundamental choice.",
            satEquivalent: "reduce to; essentially concern",
            separable: false,
            example: "After three hours of technical testimony, the zoning dispute boiled down to street width.",
            tip: "Frequently appears near a passage's thesis or turning point to distill complex arguments into one crux."
          },
          {
            id: "i19",
            verb: "hinge on",
            meaning: "To depend completely on a single decisive condition, factor, or outcome.",
            satEquivalent: "depend decisively on; turn on",
            separable: false,
            example: "Federal matching funds hinge on the city's commitment to dedicated transit lanes.",
            tip: "Stronger than 'relate to'—if the condition fails, the whole outcome collapses."
          },
          {
            id: "i20",
            verb: "lay out",
            meaning: "To present, explain, or arrange a plan, argument, or set of facts clearly and systematically.",
            satEquivalent: "articulate; outline",
            separable: true,
            example: "The transportation director laid out a phased timetable for signal upgrades along Maple Avenue.",
            tip: "Separable ('lay the plan out' / 'lay out the plan'); implies organized, structured presentation."
          }
        ],
        story: {
          title: "The Battle for Maple Avenue",
          genre: "Urban Policy · Editorial Analysis",
          paragraphs: [
            "At Tuesday's packed city council hearing, more than sixty residents queued at the microphone to {{i16|weigh in on}} a proposed bus rapid transit corridor along Maple Avenue. Before opening public comment, transit commissioner Marcus Osei {{i20|laid out}} the engineering blueprint: dedicated center lanes, prepaid boarding platforms, and traffic signals timed to cut crosstown commute times by nearly a third.",
            "Shopkeepers along the four-mile stretch acknowledged the congestion problem yet objected to removing 180 curbside parking spaces. Although Osei briefly {{i17|touched on}} a municipal voucher program for nearby side-street garages, merchants argued that hurried customers rarely circle side streets for errands. Commuter advocates countered that buses currently carry four times as many people along the corridor as private cars do.",
            "By midnight, council members recognized that the heated dispute really {{i18|boiled down to}} competing visions of what a commercial boulevard is for: quick vehicle turnover or high-capacity public mobility. Final passage will likely {{i19|hinge on}} whether planners can add short-term loading zones on cross streets without slowing buses enough to forfeit a forty-million-dollar federal transit grant."
          ]
        },
        questions: [
          {
            id: "i-d4-q1",
            skill: "words-in-context",
            prompt: "As used in the third paragraph, 'hinge on' most nearly means:",
            choices: [
              "be delayed indefinitely by",
              "gradually detach from",
              "lightly reference",
              "depend crucially on"
            ],
            correctIndex: 3,
            hint: "Look at the condition that determines whether the proposal achieves final passage.",
            explanation: "Final passage depends crucially on adding loading zones without slowing buses and losing the federal grant, so 'hinge on' means 'depend crucially on'.",
            trap: "'Gradually detach from' reverses the metaphor of a hinge, which connects and supports a door's movement."
          },
          {
            id: "i-d4-q2",
            skill: "comprehension",
            prompt: "Why were Maple Avenue shopkeepers dissatisfied with the voucher program Osei mentioned?",
            choices: [
              "They doubted the vouchers would cover the full cost of garage maintenance.",
              "They believed busy shoppers would be reluctant to detour onto side streets.",
              "They feared the voucher program would violate federal grant requirements.",
              "They wanted the voucher program restricted to bus commuters."
            ],
            correctIndex: 1,
            hint: "Check the second sentence of the second paragraph.",
            explanation: "Merchants argued that hurried customers rarely circle side streets for errands, making side-street garage vouchers an inadequate substitute for curbside parking.",
            trap: "The third choice blends the merchants' objection with the federal grant constraint introduced later in paragraph 3."
          },
          {
            id: "i-d4-q3",
            skill: "inference",
            prompt: "Based on the passage, what can be reasonably inferred about the forty-million-dollar federal transit grant?",
            choices: [
              "It covers the full cost of constructing side-street parking garages.",
              "It has already been awarded regardless of the council's vote.",
              "It requires the transit corridor to maintain specific bus-speed standards.",
              "It is opposed by commuter advocates who prefer private-car lanes."
            ],
            correctIndex: 2,
            hint: "Re-read the closing clause: 'without slowing buses enough to forfeit a forty-million-dollar federal transit grant.'",
            explanation: "If slowing buses too much would cause the city to forfeit the grant, the grant must be tied to maintaining bus-speed performance standards.",
            trap: "The second choice directly contradicts 'forfeit', which implies the funds can still be lost."
          },
          {
            id: "i-d4-q4",
            skill: "rhetoric",
            prompt: "How does the author characterize Osei's mention of the parking voucher program in paragraph 2?",
            choices: [
              "As a brief remark that left merchants' core concerns unresolved",
              "As a comprehensive financial plan praised by both sides",
              "As an off-topic digression unrelated to Maple Avenue",
              "As a last-minute concession forced by federal officials"
            ],
            correctIndex: 0,
            hint: "Pay attention to the verb phrase 'briefly touched on' and the immediate response from merchants.",
            explanation: "The wording 'Although Osei briefly touched on...' signals limited treatment, immediately followed by the merchants' skeptical response.",
            trap: "The second choice ignores the nuance of 'touched on', which explicitly indicates brief rather than comprehensive coverage."
          }
        ]
      },
      {
        id: "i-d5",
        dayNumber: 5,
        title: "Coastal Ecosystem Restoration",
        theme: "Ecology & Environmental Resilience",
        verbs: [
          {
            id: "i21",
            verb: "shore up",
            meaning: "To reinforce, strengthen, or prop up something that is weakened or at risk of failing.",
            satEquivalent: "fortify; bolster",
            separable: true,
            example: "Ecologists planted native cordgrass to shore up crumbling marsh embankments before hurricane season.",
            tip: "Originally a carpentry and nautical term ('shores' are support props); used both literally for walls/coasts and figuratively for budgets or arguments."
          },
          {
            id: "i22",
            verb: "ward off",
            meaning: "To fend off, repel, or prevent a threat, attack, or harmful condition from taking hold.",
            satEquivalent: "avert; repel",
            separable: true,
            example: "Submerged oyster reefs help ward off destructive wave energy during winter nor'easters.",
            tip: "Implies active defense or prevention before damage strikes; separable ('ward it off')."
          },
          {
            id: "i23",
            verb: "die out",
            meaning: "To become extinct or disappear completely over time.",
            satEquivalent: "vanish; become extinct",
            separable: false,
            example: "Without regular tidal flushing, salt-tolerant marsh reeds quickly die out.",
            tip: "Intransitive and gradual—contrast with 'wipe out', which is transitive and usually sudden or catastrophic."
          },
          {
            id: "i24",
            verb: "wipe out",
            meaning: "To destroy, eradicate, or eliminate something completely and often abruptly.",
            satEquivalent: "eradicate; obliterate",
            separable: true,
            example: "A single storm surge can wipe out decades of unprotected beach nourishment.",
            tip: "Transitive and separable ('wipe them out'); conveys forceful, total destruction."
          },
          {
            id: "i25",
            verb: "build up",
            meaning: "To accumulate gradually or strengthen over time through repeated additions.",
            satEquivalent: "accumulate; amass",
            separable: true,
            example: "Interlocking root mats trap suspended silt and slowly build up the marsh floor.",
            tip: "Can be transitive ('build up sediment') or intransitive ('sediment builds up'); pay attention to whether the subject is the agent or the material."
          }
        ],
        story: {
          title: "Living Breakwaters of Chesapeake Bay",
          genre: "Ecology · Field Report",
          paragraphs: [
            "For most of the twentieth century, coastal engineers relied on concrete seawalls to protect low-lying towns around Chesapeake Bay. Yet rigid walls reflected incoming surf straight downward, scouring the seabed until tidal marshes began to {{i23|die out}} along miles of shoreline. Worse, when a major autumn storm breached an aging barrier in 2018, the resulting surge nearly {{i24|wiped out}} a century-old crabbing wharf in less than three hours.",
            "Seeking a more adaptable defense, marine ecologists launched a 'living shoreline' project along a two-kilometer stretch of eroded cove. Crews placed wire baskets filled with recycled oyster shells just offshore to {{i22|ward off}} the steepest wave crests while leaving gaps for tidal currents and juvenile fish to pass freely.",
            "Within three summers, wild oyster larvae colonized the baskets, cementing them into a self-repairing reef. Behind that calmer zone, planted cordgrass roots began to {{i25|build up}} trapped silt by nearly two centimeters a year—fast enough to keep pace with local sea-level rise and {{i21|shore up}} the retreating bank without a single ton of fresh concrete."
          ]
        },
        questions: [
          {
            id: "i-d5-q1",
            skill: "words-in-context",
            prompt: "As used in the third paragraph, 'shore up' most nearly means:",
            choices: [
              "gradually submerge",
              "reinforce and stabilize",
              "permanently relocate",
              "chemically purify"
            ],
            correctIndex: 1,
            hint: "Consider what accumulating silt and cordgrass roots do for a 'retreating bank'.",
            explanation: "Trapped silt and cordgrass roots strengthen and stabilize the eroding bank, so 'shore up' means 'reinforce and stabilize'.",
            trap: "The word 'shore' in a coastal passage can trick readers into thinking only of a shoreline noun rather than the verb meaning 'fortify'."
          },
          {
            id: "i-d5-q2",
            skill: "comprehension",
            prompt: "According to the passage, what unintended effect did concrete seawalls have on the Chesapeake shoreline?",
            choices: [
              "They redirected wave energy downward, eroding the seabed and harming marshes.",
              "They blocked recycled oyster shells from washing into the cove.",
              "They accelerated sea-level rise by more than two centimeters annually.",
              "They attracted invasive species that replaced native cordgrass."
            ],
            correctIndex: 0,
            hint: "Check the second sentence of the first paragraph.",
            explanation: "Rigid concrete walls reflected surf downward, scouring the seabed until tidal marshes began to die out.",
            trap: "The third choice misattributes the two-centimeter figure, which actually measures silt accumulation behind the new oyster reef."
          },
          {
            id: "i-d5-q3",
            skill: "inference",
            prompt: "Which advantage of oyster-shell reefs over concrete seawalls can be most reasonably inferred from the passage?",
            choices: [
              "Oyster reefs completely eliminate the possibility of autumn storm surges.",
              "Oyster reefs require no initial human labor or materials to establish.",
              "Oyster reefs prevent fish from entering shallow coves during high tide.",
              "Oyster reefs can grow and adapt naturally rather than deteriorating rigidly."
            ],
            correctIndex: 3,
            hint: "Notice the phrases 'more adaptable defense', 'self-repairing reef', and 'keep pace with local sea-level rise'.",
            explanation: "Wild larvae cemented the baskets into a self-repairing reef that allowed sediment behind it to rise alongside sea levels, contrasting with rigid, aging concrete walls.",
            trap: "The second choice ignores that crews had to place wire baskets of recycled shells and plant cordgrass to launch the project."
          },
          {
            id: "i-d5-q4",
            skill: "rhetoric",
            prompt: "Why does the author note that crews left gaps between the oyster-shell baskets in paragraph 2?",
            choices: [
              "To explain why the project ran out of recycled shells before completion",
              "To suggest that the baskets were too fragile to withstand direct waves",
              "To highlight that the design balanced wave protection with ecological connectivity",
              "To warn that tidal currents still threaten the newly planted cordgrass"
            ],
            correctIndex: 2,
            hint: "Look at the purpose stated in the same sentence: 'while leaving gaps for tidal currents and juvenile fish to pass freely.'",
            explanation: "Mentioning the gaps demonstrates that the living shoreline protected the coast without severing natural tidal exchange and fish movement.",
            trap: "The first and second choices treat an intentional ecological design feature as a flaw or shortage."
          }
        ]
      },
      {
        id: "i-d6",
        dayNumber: 6,
        title: "Architectural Preservation",
        theme: "Architecture & Urban Heritage",
        verbs: [
          {
            id: "i26",
            verb: "iron out",
            meaning: "To resolve minor disagreements, complications, or practical glitches through negotiation or adjustment.",
            satEquivalent: "resolve; reconcile",
            separable: true,
            example: "Contractors and preservationists met weekly to iron out disagreements over window insulation.",
            tip: "Metaphor of pressing wrinkles out of fabric; usually applies to solvable logistical or contractual snags."
          },
          {
            id: "i27",
            verb: "map out",
            meaning: "To plan a course of action, project, or strategy in careful detail beforehand.",
            satEquivalent: "chart; devise",
            separable: true,
            example: "Before dismantling the vaulted ceiling, engineers mapped out every numbered limestone block.",
            tip: "Separable ('map the sequence out'); emphasizes methodical foresight."
          },
          {
            id: "i28",
            verb: "push through",
            meaning: "To get a proposal, law, or project approved or completed forcefully despite resistance or delays.",
            satEquivalent: "expedite; force passage of",
            separable: true,
            example: "City officials tried to push through a demolition permit before the landmark board could convene.",
            tip: "Often carries a slightly assertive or urgent tone—implying resistance had to be overcome."
          },
          {
            id: "i29",
            verb: "scale back",
            meaning: "To reduce the size, scope, budget, or ambition of a plan or operation.",
            satEquivalent: "curtail; downsize",
            separable: true,
            example: "Rising steel prices forced the museum to scale back its glass atrium wing.",
            tip: "Means reducing scope—not canceling the entire project (a frequent SAT distractor)."
          },
          {
            id: "i30",
            verb: "stand out",
            meaning: "To be noticeably distinct, prominent, or superior compared with surrounding elements.",
            satEquivalent: "be conspicuous; distinguish itself",
            separable: false,
            example: "Even among newer towers, the 1928 terracotta clock spire continues to stand out on the skyline.",
            tip: "Intransitive; check context to see whether standing out is praised (distinctive) or criticized (jarring)."
          }
        ],
        story: {
          title: "Saving the Meridian Depot",
          genre: "Architecture · Cultural Reporting",
          paragraphs: [
            "Built in 1929 with bronze ticket grilles and a sunlit terrazzo concourse, Meridian Depot was designed to {{i30|stand out}} as the civic gateway to a booming steel town. After passenger rail service ended in 1974, however, the vacant landmark deteriorated so severely that a private developer nearly managed to {{i28|push through}} a demolition variance to replace it with a surface parking lot.",
            "A coalition of local architects intervened, purchasing an option on the site and spending nine months {{i27|mapping out}} an adaptive-reuse blueprint that would convert the concourse into a public market and community library. Early cost estimates proved steep, forcing the nonprofit trust to {{i29|scale back}} plans for an underground parking deck and a cantilevered rooftop theater.",
            "Even with a leaner budget, the team still had to {{i26|iron out}} complex building-code conflicts, such as concealing modern fire sprinklers inside historic plaster moldings without altering the ceiling's Art Deco geometry. When the restored depot reopened last spring, its preserved brass arches blended seamlessly with quiet climate controls—proving that fiscal restraint and architectural fidelity need not be opposites."
          ]
        },
        questions: [
          {
            id: "i-d6-q1",
            skill: "words-in-context",
            prompt: "As used in the second paragraph, 'scale back' most nearly means:",
            choices: [
              "secretly conceal",
              "permanently abandon the entire project of",
              "reduce the scope of",
              "measure the dimensions of"
            ],
            correctIndex: 2,
            hint: "Notice that the trust trimmed two expensive features while keeping the market and library.",
            explanation: "Faced with steep cost estimates, the trust trimmed ambitious add-ons (underground parking and rooftop theater) to achieve a leaner budget, so 'scale back' means 'reduce the scope of'.",
            trap: "'Measure the dimensions of' plays on the architectural meaning of 'scale', while 'abandon the entire project' overstates a partial cut."
          },
          {
            id: "i-d6-q2",
            skill: "comprehension",
            prompt: "What specific technical challenge did the restoration team resolve in the third paragraph?",
            choices: [
              "Replacing the depot's bronze ticket grilles with modern steel frames",
              "Restoring passenger rail lines into the former concourse",
              "Persuading a private developer to fund an underground parking deck",
              "Fitting required fire-safety equipment inside historic moldings without distorting the design"
            ],
            correctIndex: 3,
            hint: "Look at the first sentence of the third paragraph.",
            explanation: "The team resolved building-code conflicts by concealing modern fire sprinklers within historic plaster moldings while preserving the Art Deco ceiling geometry.",
            trap: "The first choice contradicts the passage's emphasis on preserving historic metalwork and plasterwork."
          },
          {
            id: "i-d6-q3",
            skill: "inference",
            prompt: "What does the passage imply about the private developer's effort to demolish Meridian Depot?",
            choices: [
              "It faced opposition and was thwarted before demolition could proceed.",
              "It failed primarily because the developer lacked funds for a parking lot.",
              "It was supported by local architects who considered the depot unsafe.",
              "It succeeded in removing the original terrazzo concourse."
            ],
            correctIndex: 0,
            hint: "Examine the phrase 'nearly managed to push through' in paragraph 1 and the architects' intervention in paragraph 2.",
            explanation: "'Nearly managed to push through' combined with the coalition's purchase of an option shows the demolition variance met resistance and was stopped in time.",
            trap: "The second choice invents a funding problem for the developer that the text never mentions."
          },
          {
            id: "i-d6-q4",
            skill: "rhetoric",
            prompt: "What role does the final clause ('proving that fiscal restraint and architectural fidelity need not be opposites') serve?",
            choices: [
              "It introduces a new debate about whether public libraries belong in train stations.",
              "It synthesizes the passage's central takeaway from the depot's leaner, faithful restoration.",
              "It criticizes the architects for trimming the rooftop theater from the blueprint.",
              "It predicts that future restoration projects will cost less than new construction."
            ],
            correctIndex: 1,
            hint: "Connect 'fiscal restraint' to paragraph 2's budget cuts and 'architectural fidelity' to paragraph 3's careful preservation.",
            explanation: "The closing clause ties together the trimmed budget ('scale back') and careful design preservation into a broader conclusion about adaptive reuse.",
            trap: "The fourth choice makes a broad predictive claim about future construction costs that goes beyond the passage."
          }
        ]
      },
      {
        id: "i-d7",
        dayNumber: 7,
        title: "Behavioral Economics Experiment",
        theme: "Psychology & Decision Science",
        verbs: [
          {
            id: "i31",
            verb: "factor in",
            meaning: "To include a particular variable, cost, or consideration when making a calculation or judgment.",
            satEquivalent: "incorporate; take into account",
            separable: true,
            example: "Standard savings models rarely factor in the cognitive fatigue caused by complex enrollment forms.",
            tip: "Separable ('factor it in'); common in economics and science passages critiquing an incomplete model."
          },
          {
            id: "i32",
            verb: "opt for",
            meaning: "To choose or select one option over available alternatives.",
            satEquivalent: "select; choose",
            separable: false,
            example: "When faced with twelve investment tiers, most first-time employees opted for the preselected default.",
            tip: "Always inseparable; concise formal alternative to 'go with'."
          },
          {
            id: "i33",
            verb: "play out",
            meaning: "To unfold, develop, or reach a conclusion over time in a particular manner.",
            satEquivalent: "unfold; transpire",
            separable: false,
            example: "Longitudinal records revealed how early enrollment nudges played out over a decade.",
            tip: "Intransitive in this sense; watch for contrasts between how a theory predicts something will work and how it actually plays out."
          },
          {
            id: "i34",
            verb: "set apart",
            meaning: "To distinguish someone or something clearly from others of the same kind.",
            satEquivalent: "distinguish; differentiate",
            separable: true,
            example: "Clear visual timelines set apart the redesigned benefits brochure from older HR packets.",
            tip: "Separable ('set this group apart'); highlights the key differentiating variable in an experiment."
          },
          {
            id: "i35",
            verb: "tie in with",
            meaning: "To connect logically with, align with, or reinforce another idea, finding, or pattern.",
            satEquivalent: "correspond with; align with",
            separable: false,
            example: "The field results tie in with earlier laboratory findings on status-quo bias.",
            tip: "Three-word phrasal verb; signals synthesis between two studies or lines of evidence."
          }
        ],
        story: {
          title: "The Quiet Power of Defaults",
          genre: "Behavioral Economics · Study Review",
          paragraphs: [
            "Classical economic models assume that workers weigh retirement plans strictly by long-term return, yet those equations seldom {{i31|factor in}} the sheer friction of administrative paperwork. To test how choice architecture operates outside a university lab, behavioral economist Hannah Lindqvist tracked 4,200 new hires across two mid-sized logistics firms using nearly identical salary scales.",
            "What {{i34|set apart}} the two workplaces was a single onboarding rule. At Firm A, employees had to submit a three-page form to join the pension plan; at Firm B, hires were automatically enrolled at a four-percent contribution rate unless they checked a box to decline. Within six months, 88 percent of workers at Firm B remained enrolled, whereas fewer than half at Firm A had {{i32|opted for}} the same plan despite receiving identical employer matching funds.",
            "Researchers continued tracking both cohorts for five years to see how the initial gap would {{i33|play out}}. Rather than canceling once they noticed paycheck deductions, most Firm B employees kept contributing and even raised their rates after annual raises. Lindqvist's field data neatly {{i35|tie in with}} broader theories of status-quo inertia: small procedural hurdles can outweigh substantial financial incentives."
          ]
        },
        questions: [
          {
            id: "i-d7-q1",
            skill: "words-in-context",
            prompt: "As used in the third paragraph, 'tie in with' most nearly means:",
            choices: [
              "align closely with",
              "restrict the use of",
              "directly contradict",
              "replace entirely"
            ],
            correctIndex: 0,
            hint: "Check how Lindqvist's field results relate to 'broader theories of status-quo inertia'.",
            explanation: "The finding that small procedural hurdles outweighed financial incentives confirms and aligns with status-quo inertia theories, so 'tie in with' means 'align closely with'.",
            trap: "'Restrict the use of' echoes a literal meaning of 'tie' (bind or constrain) rather than the idiomatic meaning of connecting ideas."
          },
          {
            id: "i-d7-q2",
            skill: "comprehension",
            prompt: "According to the passage, what happened during the five-year follow-up at Firm B?",
            choices: [
              "Most workers dropped out once they noticed payroll deductions.",
              "Participation rates fell to match those of Firm A.",
              "Most automatically enrolled workers stayed in the plan and many increased contributions.",
              "Employer matching funds were reduced to offset high enrollment."
            ],
            correctIndex: 2,
            hint: "Re-read the second sentence of the third paragraph.",
            explanation: "Instead of canceling, most Firm B employees maintained their contributions and even raised their rates following annual raises.",
            trap: "The first choice directly states the outcome the passage explicitly rejects ('Rather than canceling...')."
          },
          {
            id: "i-d7-q3",
            skill: "inference",
            prompt: "Why was it methodologically important that Firm A and Firm B offered nearly identical salaries and employer matching funds?",
            choices: [
              "It guaranteed that employees at both firms held university degrees in economics.",
              "It helped isolate the enrollment rule as the main cause of the participation gap.",
              "It ensured that Firm B spent less money on retirement benefits than Firm A.",
              "It proved that employees did not care about the size of their paychecks."
            ],
            correctIndex: 1,
            hint: "Think about experimental design: why keep other financial variables equal between two groups?",
            explanation: "Holding pay scales and matching funds constant ruled out financial differences, isolating the default onboarding rule as the decisive factor behind the gap.",
            trap: "The fourth choice draws an extreme psychological generalization that goes well beyond the study's controlled comparison."
          },
          {
            id: "i-d7-q4",
            skill: "rhetoric",
            prompt: "How does the opening sentence frame the rest of the passage?",
            choices: [
              "It praises classical economic models for predicting employee behavior accurately.",
              "It argues that university laboratory experiments are superior to workplace studies.",
              "It warns that logistics firms offer inadequate retirement benefits.",
              "It identifies a blind spot in traditional theory that Lindqvist's field study investigates."
            ],
            correctIndex: 3,
            hint: "Notice the contrast between 'Classical economic models assume...' and 'yet those equations seldom factor in...'.",
            explanation: "The opening sentence highlights what classical models omit (paperwork friction), setting up Lindqvist's workplace study to test that exact variable.",
            trap: "The first choice misses the pivot word 'yet', which signals a critique rather than praise of classical models."
          }
        ]
      },
      {
        id: "i-d8",
        dayNumber: 8,
        title: "Historical Archive Mystery",
        theme: "History & Documentary Research",
        verbs: [
          {
            id: "i36",
            verb: "piece together",
            meaning: "To reconstruct a complete account, timeline, or explanation from scattered fragments of evidence.",
            satEquivalent: "reconstruct; assemble",
            separable: true,
            example: "From shipping manifests and workshop receipts, the archivist pieced together the lens's journey.",
            tip: "Separable ('piece it together'); implies patient detective work across incomplete sources."
          },
          {
            id: "i37",
            verb: "track down",
            meaning: "To locate someone or something after a thorough, persistent search.",
            satEquivalent: "locate; trace",
            separable: true,
            example: "After months of inquiries, she tracked down the missing blueprint in a retired clerk's estate.",
            tip: "Separable ('track them down'); always implies deliberate effort—contrast with 'turn up' (found unexpectedly)."
          },
          {
            id: "i38",
            verb: "turn up",
            meaning: "To appear or be discovered unexpectedly, especially after having been lost or forgotten.",
            satEquivalent: "emerge; resurface",
            separable: false,
            example: "A water-stained correspondence ledger turned up behind a filing cabinet during library renovations.",
            tip: "In this 'appear unexpectedly' sense, 'turn up' is intransitive and inseparable (unlike transitive 'turn up the volume')."
          },
          {
            id: "i39",
            verb: "narrow down",
            meaning: "To reduce a broad set of possibilities, candidates, or dates to a smaller number.",
            satEquivalent: "winnow; refine",
            separable: true,
            example: "Watermark analysis allowed historians to narrow down the manuscript's creation to a three-year window.",
            tip: "Separable ('narrow it down'); describes moving from many hypotheses toward a shortlist."
          },
          {
            id: "i40",
            verb: "settle on",
            meaning: "To make a final decision or reach agreement on one option after weighing alternatives.",
            satEquivalent: "decide upon; adopt",
            separable: false,
            example: "After comparing three optical diagrams, the committee settled on a lighter brass-framed prism.",
            tip: "Inseparable; signals the end of deliberation—often follows 'narrow down'."
          }
        ],
        story: {
          title: "The Unsigned Lighthouse Lens",
          genre: "History · Archival Investigation",
          paragraphs: [
            "For over a century, maritime plaques credited chief engineer Thomas Hale with inventing the rotating prism assembly installed at Cape Aldrin Lighthouse in 1884. Doubts surfaced only when an unlabeled mahogany crate {{i38|turned up}} during a basement flood inspection at the Portland Maritime Museum, revealing glass-grinding notebooks written in an unfamiliar cramped script.",
            "Historian Miriam Cho set out to {{i37|track down}} payroll records from the foundry that had cast the lighthouse's brass mountings. Cross-referencing foundry wages against port customs receipts allowed her to {{i39|narrow down}} the mystery author to two immigrant opticians hired as temporary contractors in 1882. By comparing ink formulas and margin sketches across seven surviving letters, Cho gradually {{i36|pieced together}} the workshop's actual division of labor.",
            "The documents showed that optician Clara Lindner—not Hale—had drafted the curved-mirror tolerances after earlier prototypes cracked under winter cold. Before the lighthouse board finally {{i40|settled on}} Lindner's design, Hale had merely signed the municipal procurement voucher as department head, an administrative formality that accidentally erased Lindner from maritime history for generations."
          ]
        },
        questions: [
          {
            id: "i-d8-q1",
            skill: "words-in-context",
            prompt: "As used in the first paragraph, 'turned up' most nearly means:",
            choices: [
              "was intentionally hidden",
              "increased in volume",
              "was formally rejected",
              "appeared unexpectedly"
            ],
            correctIndex: 3,
            hint: "Consider how the mahogany crate was discovered during a routine flood inspection.",
            explanation: "The unlabeled crate was discovered by chance during a basement flood inspection, so 'turned up' means 'appeared unexpectedly'.",
            trap: "'Increased in volume' tests the unrelated transitive meaning of 'turn up' (as in turning up a radio)."
          },
          {
            id: "i-d8-q2",
            skill: "comprehension",
            prompt: "According to the passage, why was Thomas Hale long credited with inventing the prism assembly?",
            choices: [
              "He stole Clara Lindner's notebooks and hid them in a museum basement.",
              "His signature appeared on the official purchasing voucher as department head.",
              "He was the only optician employed at the Portland foundry in 1884.",
              "The lighthouse board voted to keep Lindner's identity confidential."
            ],
            correctIndex: 1,
            hint: "Check the final sentence of the third paragraph.",
            explanation: "Hale signed the municipal procurement voucher as department head, an administrative formality that led later plaques to credit him instead of Lindner.",
            trap: "The first choice invents malicious theft, whereas the passage explicitly calls the misattribution an accidental consequence of administrative formality."
          },
          {
            id: "i-d8-q3",
            skill: "inference",
            prompt: "What can be inferred about the historical records available before the basement flood inspection?",
            choices: [
              "Publicly known records emphasized official signatories rather than workshop contributors.",
              "Historians already knew Clara Lindner had designed the Cape Aldrin lens.",
              "All foundry payroll documents from 1882 had been destroyed in a fire.",
              "Cape Aldrin Lighthouse had never experienced cold-weather equipment failures."
            ],
            correctIndex: 0,
            hint: "Think about why Hale's name appeared on plaques for over a century while Lindner's remained unknown.",
            explanation: "Because Hale's signature on the procurement voucher stood in for the design work, existing public records reflected official administrative signatories rather than the contractor who actually solved the engineering problem.",
            trap: "The third choice contradicts paragraph 2, where Cho successfully locates the foundry payroll records."
          },
          {
            id: "i-d8-q4",
            skill: "rhetoric",
            prompt: "How does the second paragraph illustrate the nature of Miriam Cho's research?",
            choices: [
              "By showing that she relied exclusively on oral histories from descendants",
              "By criticizing the Portland Maritime Museum for losing its catalog",
              "By tracing a step-by-step synthesis of multiple independent archival sources",
              "By demonstrating that ink analysis is unreliable for nineteenth-century letters"
            ],
            correctIndex: 2,
            hint: "List the distinct document types Cho combines in paragraph 2.",
            explanation: "Paragraph 2 walks sequentially through payroll records, customs receipts, ink formulas, and surviving letters to show how Cho narrowed candidates and reconstructed the workshop's labor.",
            trap: "The first choice mentions oral histories, which never appear anywhere in the passage."
          }
        ]
      },
      {
        id: "i-d9",
        dayNumber: 9,
        title: "Orchestra & Acoustics Study",
        theme: "Acoustics, Music & Material Science",
        verbs: [
          {
            id: "i41",
            verb: "blend in",
            meaning: "To harmonize, merge smoothly, or integrate with surrounding elements without standing out sharply.",
            satEquivalent: "harmonize; integrate",
            separable: false,
            example: "Curved birch diffusers helped the brass section blend in smoothly with the strings.",
            tip: "Intransitive; direct antonym of 'stand out' (Day 6). Often positive in ensemble acoustics or ecology."
          },
          {
            id: "i42",
            verb: "catch on",
            meaning: "To become widely popular, accepted, or adopted as a practice or trend.",
            satEquivalent: "gain traction; become widespread",
            separable: false,
            example: "The adjustable canopy system quickly caught on among European chamber halls.",
            tip: "Can also mean 'understand' in casual speech, but in SAT academic/journalistic texts it almost always means 'gain popularity/adoption'."
          },
          {
            id: "i43",
            verb: "give rise to",
            meaning: "To produce, cause, or bring into existence a particular phenomenon, debate, or consequence.",
            satEquivalent: "engender; generate",
            separable: false,
            example: "Parallel plaster walls can give rise to harsh flutter echoes in the upper balcony.",
            tip: "Formal three-word phrase; points forward from cause to effect (the exact mirror image of 'stem from')."
          },
          {
            id: "i44",
            verb: "hold back",
            meaning: "To restrain, impede, or prevent something from developing or expressing its full potential.",
            satEquivalent: "restrain; impede",
            separable: true,
            example: "Heavy velvet drapery held back upper-register brilliance during solo violin passages.",
            tip: "Separable ('hold it back'); watch whether it refers to intentional restraint or an unintended obstacle."
          },
          {
            id: "i45",
            verb: "spark off",
            meaning: "To trigger or initiate a sudden reaction, chain of events, or lively controversy.",
            satEquivalent: "provoke; trigger",
            separable: true,
            example: "The conductor's proposal to remove the velvet curtains sparked off a heated debate among subscribers.",
            tip: "Separable ('spark it off'); conveys an immediate catalyst setting off a wider response."
          }
        ],
        story: {
          title: "Tuning the Wooden Hall",
          genre: "Acoustics & Music · Science Essay",
          paragraphs: [
            "When Symphony Hall in Bergen underwent acoustic testing in 2019, musicians complained of a paradoxical flaw: the hall sounded both muddy and harsh. Laser-mapping measurements quickly revealed that flat concrete side walls were {{i43|giving rise to}} rapid slap-back echoes, while heavy wool tapestries hung to soften the glare inadvertently {{i44|held back}} the sparkling overtones of violins and flutes.",
            "Acoustician Henrik Solberg proposed replacing the tapestries with sculpted spruce panels milled at subtly varied depths. His renovation blueprint immediately {{i45|sparked off}} concern among traditionalist board members, who feared that altering the 1960s interior would strip the auditorium of its familiar visual warmth and turn the stage overly bright.",
            "Trial concerts with removable mockups eased those worries. Instead of deadening high frequencies, the fluted spruce scattered sound waves evenly across the stalls, allowing brass swells to {{i41|blend in}} with woodwinds without losing crisp articulation. Within two years, Bergen's modular timber-diffuser method began to {{i42|catch on}} with renovation teams across Scandinavia, offering an evidence-based alternative to fabric acoustic dampening."
          ]
        },
        questions: [
          {
            id: "i-d9-q1",
            skill: "words-in-context",
            prompt: "As used in the third paragraph, 'catch on' most nearly means:",
            choices: [
              "become physically attached",
              "gain widespread adoption",
              "suddenly comprehend",
              "provoke public opposition"
            ],
            correctIndex: 1,
            hint: "Look at how renovation teams across Scandinavia responded to Bergen's timber-diffuser method.",
            explanation: "Renovation teams across Scandinavia began adopting the modular timber-diffuser method, so 'catch on' means 'gain widespread adoption'.",
            trap: "'Suddenly comprehend' is another valid meaning of 'catch on' in everyday speech, but it does not fit an architectural method spreading across countries."
          },
          {
            id: "i-d9-q2",
            skill: "comprehension",
            prompt: "According to the passage, why did the original wool tapestries fail to solve Symphony Hall's acoustic issues?",
            choices: [
              "They created rapid slap-back echoes off the flat concrete walls.",
              "They were too expensive to clean and maintain after 2019.",
              "They violated Scandinavian fire codes for historic concert halls.",
              "They muted the high overtones of violins and flutes while trying to reduce glare."
            ],
            correctIndex: 3,
            hint: "Re-read the second sentence of the first paragraph carefully.",
            explanation: "The tapestries were hung to soften the harsh glare of the concrete echoes, but they inadvertently held back the bright overtones of violins and flutes.",
            trap: "The first choice confuses the cause of the echoes (flat concrete walls) with the effect of the wool tapestries."
          },
          {
            id: "i-d9-q3",
            skill: "inference",
            prompt: "What does the passage imply about why traditionalist board members changed their minds regarding Solberg's proposal?",
            choices: [
              "They were legally required to follow Scandinavian renovation guidelines.",
              "They realized spruce panels were cheaper than replacing wool tapestries.",
              "Hearing live performances with temporary panels demonstrated the acoustic gains firsthand.",
              "Musicians threatened to cancel the 2019 season unless the concrete walls were demolished."
            ],
            correctIndex: 2,
            hint: "Look at the opening sentence of the third paragraph: 'Trial concerts with removable mockups eased those worries.'",
            explanation: "Live trial concerts using removable panels let skeptics hear balanced, articulate sound before committing permanently to the renovation.",
            trap: "The second choice introduces cost comparisons that are never discussed in the essay."
          },
          {
            id: "i-d9-q4",
            skill: "rhetoric",
            prompt: "Why does the author describe the musicians' complaint in paragraph 1 as a 'paradoxical flaw'?",
            choices: [
              "Because sounding 'muddy' and 'harsh' seem contradictory until explained by two distinct wall features",
              "Because acousticians disagreed with musicians about whether any problem existed",
              "Because violins and brass instruments rarely perform together in Bergen",
              "Because the hall sounded better before the 1960s interior was constructed"
            ],
            correctIndex: 0,
            hint: "Connect the two adjectives ('muddy and harsh') to the two causes (wool tapestries and flat concrete walls).",
            explanation: "Muddy (damped highs) and harsh (sharp echoes) normally feel like opposite acoustic problems; calling it paradoxical sets up the explanation that concrete walls and wool tapestries were simultaneously producing both.",
            trap: "The second choice fabricates a disagreement between acousticians and musicians that is absent from the text."
          }
        ]
      },
      {
        id: "i-d10",
        dayNumber: 10,
        title: "Global Supply Chain Shift",
        theme: "Global Economics & Trade Strategy",
        verbs: [
          {
            id: "i46",
            verb: "branch out",
            meaning: "To expand operations, activities, or interests into new markets, regions, or product lines.",
            satEquivalent: "diversify; expand",
            separable: false,
            example: "To reduce single-port bottlenecks, several medical-device makers branched out into plants in Guadalajara.",
            tip: "Intransitive (often followed by 'into'); signals strategic diversification beyond a company's original base."
          },
          {
            id: "i47",
            verb: "cash in on",
            meaning: "To take advantage of a favorable trend, opportunity, or situation for financial gain.",
            satEquivalent: "capitalize on; profit from",
            separable: false,
            example: "Regional freight rail operators moved swiftly to cash in on the surge in cross-border assembly.",
            tip: "Three-word phrasal verb; can be neutral ('capitalize on') or mildly critical ('exploit')—always check the passage's tone."
          },
          {
            id: "i48",
            verb: "level off",
            meaning: "To stop rising or falling and remain at a steady, stable rate or plateau.",
            satEquivalent: "stabilize; plateau",
            separable: false,
            example: "After doubling over two winters, trans-Pacific container rates finally leveled off in mid-2023.",
            tip: "Intransitive; means flattening out—do NOT confuse with 'drop sharply' or 'collapse'."
          },
          {
            id: "i49",
            verb: "step up",
            meaning: "To increase the intensity, pace, or scale of an effort, output, or commitment.",
            satEquivalent: "intensify; bolster",
            separable: true,
            example: "Semiconductor suppliers stepped up training programs to staff newly opened fabrication lines.",
            tip: "Separable ('step it up'); emphasizes deliberate managerial or institutional action."
          },
          {
            id: "i50",
            verb: "wind down",
            meaning: "To bring a business operation, project, or activity gradually to a close.",
            satEquivalent: "gradually conclude; taper off",
            separable: true,
            example: "Rather than closing overnight, the firm opted to wind down its legacy assembly hub over eighteen months.",
            tip: "Similar in gradualness to 'phase out', but 'wind down' usually applies to operations, divisions, or campaigns rather than specific products or materials."
          }
        ],
        story: {
          title: "Redrawing the Component Map",
          genre: "Global Economics · Business Analysis",
          paragraphs: [
            "For twenty years, consumer-electronics manufacturers pursued lean 'just-in-time' logistics, concentrating circuit-board assembly inside a handful of mega-hubs to trim unit costs. When port closures and canal droughts rattled shipping schedules in the early 2020s, however, executives began to {{i46|branch out}} into secondary corridors across Vietnam, Malaysia, and northern Mexico rather than leaving entire product lines exposed to a single disruption.",
            "Industrial park developers in those emerging hubs moved swiftly to {{i47|cash in on}} the migration, leasing pre-built factories near deepwater terminals and border highways. At the same time, host governments had to {{i49|step up}} investments in power substations and technical colleges so local suppliers could meet tight precision-engineering tolerances.",
            "Even as ocean freight rates {{i48|leveled off}} over the past eighteen months, few boardrooms returned to the old single-hub playbook. Rather than abruptly abandoning established Asian plants, most multinationals chose to {{i50|wind down}} redundant lines slowly while keeping dual sourcing intact—accepting slightly higher warehouse costs in exchange for resilience when the next shock arrives."
          ]
        },
        questions: [
          {
            id: "i-d10-q1",
            skill: "words-in-context",
            prompt: "As used in the third paragraph, 'leveled off' most nearly means:",
            choices: [
              "collapsed to historic lows",
              "became completely unpredictable",
              "stabilized at a steady rate",
              "rose faster than expected"
            ],
            correctIndex: 2,
            hint: "Think about what happens to a steep upward graph line when it 'levels off'.",
            explanation: "Ocean freight rates stopped climbing wildly and reached a steady plateau, so 'leveled off' means 'stabilized at a steady rate'.",
            trap: "'Collapsed to historic lows' confuses flattening out with plunging downward."
          },
          {
            id: "i-d10-q2",
            skill: "comprehension",
            prompt: "According to the passage, what role did host governments play in supporting the supply chain shift?",
            choices: [
              "They expanded funding for electrical infrastructure and technical training.",
              "They subsidized trans-Pacific container shipping for electronics firms.",
              "They prohibited multinationals from operating plants in older mega-hubs.",
              "They built private warehouses to replace just-in-time logistics."
            ],
            correctIndex: 0,
            hint: "Check the second sentence of the second paragraph.",
            explanation: "Host governments stepped up investments in power substations and technical colleges so local suppliers could meet strict engineering tolerances.",
            trap: "The second choice invents a shipping subsidy that never appears in the passage."
          },
          {
            id: "i-d10-q3",
            skill: "inference",
            prompt: "Which statement about contemporary electronics manufacturers is best supported by the third paragraph?",
            choices: [
              "They have completely shut down all factories in their original Asian hubs.",
              "They now prioritize unit-cost reduction above all other logistical factors.",
              "They expect ocean freight rates to double again within eighteen months.",
              "They are willing to absorb modest added expenses to reduce vulnerability to future disruptions."
            ],
            correctIndex: 3,
            hint: "Focus on the closing clause of the passage: 'accepting slightly higher warehouse costs in exchange for resilience...'.",
            explanation: "Maintaining dual sourcing and paying slightly higher warehouse costs shows companies are trading a small amount of cost efficiency for resilience against future shocks.",
            trap: "The first choice contradicts 'Rather than abruptly abandoning established Asian plants... keeping dual sourcing intact'."
          },
          {
            id: "i-d10-q4",
            skill: "rhetoric",
            prompt: "Why does the author mention that ocean freight rates stabilized at the beginning of paragraph 3?",
            choices: [
              "To argue that the shift to Mexico and Southeast Asia was financially unnecessary",
              "To emphasize that the move toward diversified sourcing reflects a lasting strategic change",
              "To explain why industrial park developers struggled to lease new factories",
              "To show that canal droughts no longer affect global maritime trade"
            ],
            correctIndex: 1,
            hint: "Notice the concessive opener 'Even as ocean freight rates leveled off..., few boardrooms returned to the old single-hub playbook.'",
            explanation: "Showing that companies kept dual sourcing even after shipping rates stabilized proves the shift is a durable strategic reorientation, not a temporary crisis panic.",
            trap: "The first choice misreads the author's analytical tone as a criticism of diversification."
          }
        ]
      }
    ]
  };
})();
