(function () {
  window.PV_LEVEL_BASIC = {
    id: "basic",
    name: "Basic",
    short: "Basic",
    tagline: "Core Everyday & Foundational SAT Phrasal Verbs",
    color: "#059669",
    pillClass: "pill-basic",
    days: [
      {
        id: "b-d1",
        dayNumber: 1,
        title: "Campus Science Fair",
        theme: "Experimental Inquiry & Discovery",
        verbs: [
          {
            id: "b01",
            verb: "carry out",
            meaning: "to perform, execute, or complete a planned task, study, or experiment",
            satEquivalent: "conduct; execute",
            separable: true,
            example: "The biology students carried out three controlled trials before plotting their results.",
            tip: "On the SAT Writing section, formal single-word verbs like 'conduct' or 'execute' are often preferred over 'carry out' in academic prose."
          },
          {
            id: "b02",
            verb: "figure out",
            meaning: "to solve a problem or come to understand something through reasoning",
            satEquivalent: "determine; deduce",
            separable: true,
            example: "After checking the wiring diagram twice, Maya figured out why the sensor had stalled.",
            tip: "Separable with short objects ('figure it out'), though keep the verb and particle together before a long clause ('figure out how the circuit works')."
          },
          {
            id: "b03",
            verb: "set up",
            meaning: "to assemble, arrange, or establish equipment, a system, or an event",
            satEquivalent: "establish; assemble",
            separable: true,
            example: "Volunteers arrived at dawn to set up the display tables across the gymnasium.",
            tip: "Watch the spelling distinction: 'set up' (two words) is the verb, whereas 'setup' (one word) is a noun."
          },
          {
            id: "b04",
            verb: "find out",
            meaning: "to discover or learn a fact, answer, or piece of information",
            satEquivalent: "ascertain; discover",
            separable: true,
            example: "We checked the municipal water report to find out whether nitrate levels had changed.",
            tip: "Use 'find out' for learning information or facts, not for physically locating a lost object (which uses 'find')."
          },
          {
            id: "b05",
            verb: "point out",
            meaning: "to call attention to a specific fact, detail, or error",
            satEquivalent: "indicate; highlight",
            separable: true,
            example: "The chemistry teacher pointed out a subtle rounding error in the team's final table.",
            tip: "Commonly introduces a 'that' clause ('pointed out that...'). In SAT rhetorical questions, it signals an author introducing evidence or a critique."
          }
        ],
        story: {
          title: "The Solar Still Surprise",
          genre: "Realistic Narrative",
          paragraphs: [
            "Two hours before judging began at the Westfield Campus Science Fair, Priya and Jordan hurried to {{b03|set up}} their tabletop solar water distiller beside the gymnasium windows. For six weeks, they had {{b01|carried out}} daily desalination trials using recycled glass panes, dark slate tiles, and brackish creek water collected near the bay. Their poster looked sharp, yet the live demonstration unit was barely dripping.",
            "Kneeling beside the basin, Priya tried to {{b02|figure out}} why condensation had slowed to a crawl. She measured the lid angle and checked the silicone seal, expecting to {{b04|find out}} that warm vapor was leaking from a corner seam. Instead, the seals held tight, and the thermometer inside read ten degrees cooler than in their backyard tests.",
            "Jordan glanced up at the tinted skylights overhead and {{b05|pointed out}} that the gym's UV-filtering glass was blocking the exact wavelengths their dark slate needed to absorb heat. Laughing in relief, they rolled the cart beside an open courtyard doorway, where direct sunlight restored steady droplets five minutes before the judges arrived."
          ]
        },
        questions: [
          {
            id: "b-d1-q1",
            skill: "words-in-context",
            prompt: "As used in paragraph 1, the phrase \"carried out\" most nearly means",
            choices: [
              "transported outdoors",
              "conducted",
              "abandoned",
              "postponed"
            ],
            correctIndex: 1,
            hint: "Look at the noun that follows 'carried out'—what do researchers do with 'daily desalination trials'?",
            explanation: "In context, Priya and Jordan performed or 'conducted' daily desalination trials for six weeks. 'Conducted' is the precise academic equivalent of 'carried out' in experimental settings.",
            trap: "Choice A ('transported outdoors') is a literal reading of 'carry' + 'out' that ignores the idiomatic meaning paired with 'trials'."
          },
          {
            id: "b-d1-q2",
            skill: "comprehension",
            prompt: "Why was the live demonstration unit producing very little water inside the gymnasium?",
            choices: [
              "A corner silicone seam was leaking warm vapor.",
              "The creek water contained too much salt to evaporate.",
              "The display table had been tilted at the wrong angle.",
              "Tinted skylights were filtering out sunlight needed to heat the slate."
            ],
            correctIndex: 3,
            hint: "Distinguish between what Priya suspected in paragraph 2 and what Jordan actually noticed in paragraph 3.",
            explanation: "Paragraph 3 explains that the gym's UV-filtering skylights blocked the wavelengths the dark slate needed to absorb heat, lowering the internal temperature by ten degrees.",
            trap: "Choice A describes Priya's initial hypothesis ('expecting to find out that warm vapor was leaking'), which the text immediately disproves ('Instead, the seals held tight')."
          },
          {
            id: "b-d1-q3",
            skill: "inference",
            prompt: "Based on the passage, what can most reasonably be inferred about Priya and Jordan's earlier backyard trials?",
            choices: [
              "They took place under unfiltered sunlight that heated the distiller more effectively.",
              "They used a different glass lid that lacked silicone seals.",
              "They produced less condensed water than the gymnasium demonstration.",
              "They were supervised directly by the science fair judges."
            ],
            correctIndex: 0,
            hint: "Compare the indoor thermometer reading and light conditions with the backyard tests mentioned in paragraph 2.",
            explanation: "The passage notes that the unit was ten degrees cooler indoors than in the backyard tests and that moving it into direct sunlight restored steady droplets, supporting the inference that the backyard trials benefited from unfiltered sunlight.",
            trap: "Choice C reverses the comparison in the text—the indoor unit was the one barely dripping until moved to direct sunlight."
          },
          {
            id: "b-d1-q4",
            skill: "rhetoric",
            prompt: "A student revising paragraph 2 for a formal lab report wants to replace \"figure out\" with the most concise and academically appropriate word. Which choice best accomplishes this goal?",
            choices: [
              "guess randomly about",
              "talk over",
              "determine",
              "wonder loudly"
            ],
            correctIndex: 2,
            hint: "Choose a formal single-word verb that preserves the meaning of solving a cause through investigation.",
            explanation: "'Determine' accurately and concisely conveys discovering a cause through systematic inspection, matching the formal tone expected on Digital SAT Writing items.",
            trap: "Choice A distorts the meaning by implying guesswork rather than Priya's methodical checks of the lid angle, seals, and thermometer."
          }
        ]
      },
      {
        id: "b-d2",
        dayNumber: 2,
        title: "Community Library Renovation",
        theme: "Civic Planning & Negotiation",
        verbs: [
          {
            id: "b06",
            verb: "bring up",
            meaning: "to introduce a topic, question, or concern into a discussion",
            satEquivalent: "raise; introduce",
            separable: true,
            example: "During the town hall, several parents brought up the need for quiet study rooms.",
            tip: "Separable ('bring the budget up' / 'bring it up'). Don't confuse this meaning with 'bring up a child' (raise)."
          },
          {
            id: "b07",
            verb: "look into",
            meaning: "to investigate, examine, or research a matter thoroughly",
            satEquivalent: "investigate; examine",
            separable: false,
            example: "The city architect promised to look into alternative lighting options that save energy.",
            tip: "Inseparable: always place the object after 'into' ('look into the proposal,' never 'look the proposal into')."
          },
          {
            id: "b08",
            verb: "put off",
            meaning: "to delay or postpone an event, decision, or task to a later time",
            satEquivalent: "postpone; defer",
            separable: true,
            example: "Because the roof inspection took longer than expected, the board put off the ribbon-cutting.",
            tip: "When followed by another verb, 'put off' requires a gerund (-ing): 'put off voting,' not 'put off to vote.'"
          },
          {
            id: "b09",
            verb: "turn down",
            meaning: "to reject or decline an offer, request, or proposal",
            satEquivalent: "reject; decline",
            separable: true,
            example: "The committee turned down two expensive bids before selecting a local contractor.",
            tip: "Context determines meaning: 'turn down a proposal' means reject, while 'turn down the volume' means lower."
          },
          {
            id: "b10",
            verb: "work out",
            meaning: "to resolve a problem or devise a practical plan or compromise",
            satEquivalent: "resolve; devise",
            separable: true,
            example: "Librarians and contractors worked out a phased schedule so the children's wing stayed open.",
            tip: "Separable when transitive ('work out a schedule' / 'work it out'). Intransitive when meaning 'succeed' ('The plan worked out')."
          }
        ],
        story: {
          title: "Saving the Oakwood Reading Room",
          genre: "Civic Feature",
          paragraphs: [
            "When the Oakwood Public Library announced a major renovation, attendance at the Tuesday council meeting doubled overnight. Early in the session, retired historian Elena Cho {{b06|brought up}} a worry shared by dozens of residents: the initial blueprint replaced the century-old reading room's oak tables with open-plan media pods. Although modernizers argued for wider aisles, council members agreed to {{b07|look into}} preservation grants before approving any demolition.",
            "Rather than rushing to a final vote, the board chose to {{b08|put off}} its decision for three weeks so engineers could inspect the original woodwork. During that interval, a commercial developer offered to fund the entire remodel if the library installed branded digital kiosks near the entrance. After a brisk debate, the trustees politely {{b09|turned down}} the offer, concluding that commercial signage conflicted with the library's civic mission.",
            "By the next meeting, the design team and resident representatives had {{b10|worked out}} a balanced floor plan. The historic oak tables would remain under the arched windows, while soundproof media booths would occupy an underused storage annex downstairs."
          ]
        },
        questions: [
          {
            id: "b-d2-q1",
            skill: "words-in-context",
            prompt: "In paragraph 2, the phrase \"put off\" most nearly means",
            choices: [
              "criticized harshly",
              "cancelled permanently",
              "postponed",
              "extinguished"
            ],
            correctIndex: 2,
            hint: "Notice the time phrase immediately following 'its decision'—'for three weeks.'",
            explanation: "The board delayed its final vote 'for three weeks so engineers could inspect the original woodwork,' which directly matches 'postponed.'",
            trap: "Choice B ('cancelled permanently') overstates the delay; the passage shows the board reconvened 'by the next meeting.'"
          },
          {
            id: "b-d2-q2",
            skill: "comprehension",
            prompt: "Why did the library trustees decline the commercial developer's funding offer?",
            choices: [
              "They judged that branded digital kiosks were incompatible with the library's public purpose.",
              "They discovered that the developer lacked sufficient funds to renovate the annex.",
              "They had already accepted a larger preservation grant from the state.",
              "They believed the kiosks would physically block the arched windows."
            ],
            correctIndex: 0,
            hint: "Check the second half of the sentence containing 'turned down' in paragraph 2.",
            explanation: "Paragraph 2 explicitly states that the trustees turned down the offer after 'concluding that commercial signage conflicted with the library's civic mission.'",
            trap: "Choice C invents a detail—council members agreed to look into preservation grants, but the passage never states they received a larger grant."
          },
          {
            id: "b-d2-q3",
            skill: "inference",
            prompt: "What does the final compromise in paragraph 3 most strongly suggest about the council's decision-making process?",
            choices: [
              "The council ignored the modernizers in order to please retired residents.",
              "The renovation budget had to be doubled to build a new basement.",
              "Elena Cho was appointed to replace the original lead architect.",
              "Delaying the vote enabled a solution that accommodated both preservation and modernization."
            ],
            correctIndex: 3,
            hint: "Compare what each group wanted in paragraph 1 with what both groups received in paragraph 3.",
            explanation: "Keeping the historic oak tables satisfied preservationists while placing soundproof media booths in the storage annex satisfied modernizers—an outcome made possible by postponing the initial vote.",
            trap: "Choice A claims the modernizers were ignored, contradicting the addition of 'soundproof media booths' downstairs."
          },
          {
            id: "b-d2-q4",
            skill: "rhetoric",
            prompt: "Which sentence best revises the underlined portion of \"the trustees politely turned down the offer\" to match the formal register of an official municipal record?",
            choices: [
              "the trustees brushed aside the offer",
              "the trustees formally declined the proposal",
              "the trustees said no way to the deal",
              "the trustees threw out the offer"
            ],
            correctIndex: 1,
            hint: "Preserve both the respectful tone ('politely') and the formal civic register.",
            explanation: "'Formally declined the proposal' maintains the courteous tone of 'politely turned down' while elevating the diction to fit an official municipal record.",
            trap: "Choices A and D ('brushed aside,' 'threw out') introduce an inappropriately dismissive tone that contradicts 'politely.'"
          }
        ]
      },
      {
        id: "b-d3",
        dayNumber: 3,
        title: "First Robotics Tournament",
        theme: "Perseverance Under Pressure",
        verbs: [
          {
            id: "b11",
            verb: "break down",
            meaning: "to stop functioning properly due to mechanical or technical failure",
            satEquivalent: "malfunction; fail",
            separable: false,
            example: "The rover's intake motor broke down midway through the qualifying round.",
            tip: "Intransitive (inseparable) when meaning 'malfunction.' Note that a different transitive sense—'break down data' (analyze)—is separable."
          },
          {
            id: "b12",
            verb: "give up",
            meaning: "to stop trying or surrender in the face of difficulty",
            satEquivalent: "relinquish; capitulate",
            separable: true,
            example: "Even after losing two early matches, the rookie squad refused to give up.",
            tip: "Used without an object when meaning 'quit,' or separably with an object ('give up hope' / 'give it up')."
          },
          {
            id: "b13",
            verb: "keep up",
            meaning: "to maintain the same pace, level, or standard as others",
            satEquivalent: "keep pace; sustain",
            separable: false,
            example: "Lightweight aluminum framing helped the compact robot keep up with faster veteran machines.",
            tip: "Add 'with' before a comparison target ('keep up with the leaders'). Separable only in the distinct sense 'keep it up' (continue doing well)."
          },
          {
            id: "b14",
            verb: "catch up",
            meaning: "to reach the same point, score, or standard after falling behind",
            satEquivalent: "close the gap; overtake",
            separable: false,
            example: "With three flawless autonomous runs, the team caught up to the top eight finalists.",
            tip: "Inseparable and intransitive; pair with 'to' or 'with' when naming the rival or benchmark ('catch up with the leader')."
          },
          {
            id: "b15",
            verb: "end up",
            meaning: "to ultimately arrive at a particular situation, state, or outcome",
            satEquivalent: "ultimately become; conclude by",
            separable: false,
            example: "Although they entered as underdogs, the students ended up winning the engineering award.",
            tip: "Often followed by a gerund ('ended up finishing third') or a prepositional phrase ('ended up in the finals')."
          }
        ],
        story: {
          title: "Pit Lane Comeback",
          genre: "Competition Narrative",
          paragraphs: [
            "Halfway through the regional robotics qualifier, Northside High's compact bot seemed destined for early elimination. During match two, its drive gearbox suddenly {{b11|broke down}}, leaving the machine stranded beside the scoring ramp while rival bots zipped past. Back in the crowded pit lane, two freshmen stared gloomily at the stripped nylon gears, tempted to {{b12|give up}} before the afternoon rounds.",
            "Team captain Devon steadied them with a spare steel pinion borrowed from a neighboring school. Because the veteran squads ran heavier, high-torque drivetrains, Northside knew its smaller bot could barely {{b13|keep up}} in a pure pushing contest. Instead, the programmers recalibrated the optical sensor to score rapidly from the perimeter while Devon and the builders rebuilt the gearbox in twenty-two minutes.",
            "Returning to the arena with a tighter strategy, Northside won four consecutive matches to {{b14|catch up}} in the standings. They did not claim the overall championship trophy, yet their rapid mid-tournament redesign impressed the judges so deeply that the rookies {{b15|ended up}} earning the Judges' Resilience Award."
          ]
        },
        questions: [
          {
            id: "b-d3-q1",
            skill: "words-in-context",
            prompt: "As used in paragraph 1, the phrase \"broke down\" most nearly means",
            choices: [
              "malfunctioned",
              "separated into categories",
              "wept uncontrollably",
              "demolished a barrier"
            ],
            correctIndex: 0,
            hint: "Check the subject ('its drive gearbox') and the immediate consequence ('leaving the machine stranded').",
            explanation: "A mechanical component like a drive gearbox that strands a robot has 'malfunctioned.'",
            trap: "Choices B and C represent other valid meanings of 'break down' (analyzing data or losing emotional composure) that do not fit a gearbox."
          },
          {
            id: "b-d3-q2",
            skill: "comprehension",
            prompt: "How did Northside High compensate for having a smaller robot than the veteran squads?",
            choices: [
              "They installed a heavier frame to win pushing contests.",
              "They borrowed a backup robot from a neighboring school.",
              "They reprogrammed the optical sensor to score quickly from the perimeter.",
              "They requested extra repair time from the tournament judges."
            ],
            correctIndex: 2,
            hint: "Read the sentence beginning with 'Instead' in paragraph 2.",
            explanation: "Recognizing they could not out-push heavier bots, the programmers recalibrated the optical sensor to score rapidly from the perimeter while rebuilding the gearbox.",
            trap: "Choice B misreads the borrowing detail—Devon borrowed only a 'spare steel pinion,' not an entire robot."
          },
          {
            id: "b-d3-q3",
            skill: "inference",
            prompt: "Which statement is best supported by the passage's description of the neighboring school's spare steel pinion?",
            choices: [
              "Tournament rules required veteran teams to share software code.",
              "Collaborative sportsmanship existed among competing teams in the pit lane.",
              "Northside's original nylon gears had been sabotaged during match two.",
              "The neighboring school had already been disqualified from the qualifier."
            ],
            correctIndex: 1,
            hint: "Ask why a rival school at a competition would lend a crucial replacement part to another team.",
            explanation: "A neighboring school lending a spare steel pinion to help a rival repair its robot indicates a culture of cooperative sportsmanship in the pit lane.",
            trap: "Choices C and D speculate far beyond the text; there is no mention of sabotage or disqualification."
          },
          {
            id: "b-d3-q4",
            skill: "rhetoric",
            prompt: "In paragraph 3, what is the primary rhetorical function of the clause \"They did not claim the overall championship trophy\"?",
            choices: [
              "To argue that the judges scored the final round unfairly",
              "To explain why the programmers regretted altering the optical sensor",
              "To suggest that rookie teams should avoid regional qualifiers",
              "To concede a limitation before highlighting the team's unexpected honor"
            ],
            correctIndex: 3,
            hint: "Notice the contrast word 'yet' that immediately follows the clause.",
            explanation: "By conceding that the team did not win the overall trophy and pivoting with 'yet,' the author emphasizes the significance of their Resilience Award.",
            trap: "Choice A misinterprets a realistic concession as a complaint about unfair judging."
          }
        ]
      },
      {
        id: "b-d4",
        dayNumber: 4,
        title: "Neighborhood Urban Garden",
        theme: "Stewardship & Community Roots",
        verbs: [
          {
            id: "b16",
            verb: "come across",
            meaning: "to encounter or discover someone or something by chance",
            satEquivalent: "encounter; discover unexpectedly",
            separable: false,
            example: "While clearing the corner lot, volunteers came across an old brick pathway buried under clover.",
            tip: "Always inseparable ('came across an old map,' never 'came an old map across')."
          },
          {
            id: "b17",
            verb: "cut down",
            meaning: "to fell plants or trees, or to reduce the amount of something",
            satEquivalent: "fell; reduce",
            separable: true,
            example: "Before building the raised beds, the crew cut down the overgrown thistles along the fence.",
            tip: "Separable when meaning 'fell' ('cut the brush down'). When meaning 'reduce consumption,' it often adds 'on' ('cut down on water waste'), which is inseparable."
          },
          {
            id: "b18",
            verb: "pick up",
            meaning: "to lift, collect, or gradually acquire a skill or habit through experience",
            satEquivalent: "acquire; gather",
            separable: true,
            example: "Over two summers at the greenhouse, Leo picked up practical composting techniques.",
            tip: "Context is key on the SAT: 'pick up' can mean physically collect ('pick up debris') or informally learn ('pick up soil science')."
          },
          {
            id: "b19",
            verb: "take care of",
            meaning: "to tend, maintain, or accept responsibility for someone or something",
            satEquivalent: "maintain; attend to",
            separable: false,
            example: "Rotating student pairs take care of watering the heirloom tomatoes every weekday morning.",
            tip: "Three-word phrasal verbs like 'take care of' are always inseparable—keep all three words together."
          },
          {
            id: "b20",
            verb: "grow up",
            meaning: "to mature from childhood into adulthood in a particular place or environment",
            satEquivalent: "mature; come of age",
            separable: false,
            example: "Having grown up in a high-rise apartment, Tessa had never harvested fresh basil before.",
            tip: "Intransitive and inseparable. Do not confuse 'grow up' (people maturing) with 'grow' (cultivating plants)."
          }
        ],
        story: {
          title: "Beneath the Vacant Lot",
          genre: "Community Profile",
          paragraphs: [
            "For nearly a decade, the corner lot on Elm Street sat tangled in waist-high weeds behind a sagging chain-link fence. When neighborhood teenagers launched a Saturday cleanup to build a community garden, they first {{b17|cut down}} the invasive brambles choking the sunlit center. Halfway through raking the loose gravel, fourteen-year-old Mateo {{b16|came across}} a weathered stone cistern hidden beneath creeping ivy—an old rainwater tank from a greenhouse that had stood there fifty years earlier.",
            "Instead of burying the discovery, the group invited a local mason to inspect the mortar. Once restored, the cistern held six hundred gallons of roof runoff, allowing volunteers to {{b19|take care of}} forty raised vegetable beds without drawing heavily on city mains. Along the way, students who had {{b20|grown up}} surrounded by concrete sidewalks {{b18|picked up}} practical skills in drip irrigation, soil testing, and companion planting.",
            "By August, crates of zucchini, peppers, and mint moved from Elm Street straight to the senior center two blocks away, turning a forgotten patch of rubble into a living classroom."
          ]
        },
        questions: [
          {
            id: "b-d4-q1",
            skill: "words-in-context",
            prompt: "As used in paragraph 2, the phrase \"picked up\" most nearly means",
            choices: [
              "lifted off the ground",
              "accelerated suddenly",
              "purchased at a store",
              "acquired through experience"
            ],
            correctIndex: 3,
            hint: "Look at the object of 'picked up': 'practical skills in drip irrigation, soil testing, and companion planting.'",
            explanation: "When paired with 'practical skills,' 'picked up' means gradually learned or 'acquired through experience.'",
            trap: "Choice A ('lifted off the ground') is the literal physical sense of 'pick up,' which makes no sense with abstract 'skills.'"
          },
          {
            id: "b-d4-q2",
            skill: "comprehension",
            prompt: "What practical benefit did restoring the stone cistern provide for the urban garden?",
            choices: [
              "It served as a shaded storage shed for rakes and hoses.",
              "It stored rainwater so volunteers could water the beds with less municipal water.",
              "It eliminated the need for soil testing in the raised beds.",
              "It supported a new glass greenhouse built on the original foundation."
            ],
            correctIndex: 1,
            hint: "Check paragraph 2 for what the restored cistern held and how it affected 'city mains.'",
            explanation: "The restored cistern stored six hundred gallons of roof runoff, letting volunteers irrigate forty beds without relying heavily on city water mains.",
            trap: "Choice D confuses the historical greenhouse that 'had stood there fifty years earlier' with what the volunteers actually built."
          },
          {
            id: "b-d4-q3",
            skill: "inference",
            prompt: "Why does the author mention that the students had \"grown up surrounded by concrete sidewalks\"?",
            choices: [
              "To explain why the students struggled to repair the stone mortar themselves",
              "To criticize the city government for neglecting Elm Street for a decade",
              "To emphasize how novel and transformative the hands-on gardening skills were for them",
              "To show that the senior center lacked space for its own vegetable beds"
            ],
            correctIndex: 2,
            hint: "Consider the contrast between 'concrete sidewalks' and the skills listed right after it.",
            explanation: "Contrasting the students' concrete urban upbringing with their newly acquired gardening expertise highlights how meaningful the 'living classroom' was for them.",
            trap: "Choice B introduces a tone of political criticism not supported by the upbeat, descriptive focus of the passage."
          },
          {
            id: "b-d4-q4",
            skill: "rhetoric",
            prompt: "Which choice most concisely replaces \"came across\" in paragraph 1 while preserving the meaning of accidental discovery?",
            choices: [
              "unearthed by chance",
              "deliberately searched for",
              "walked straight over",
              "carefully constructed"
            ],
            correctIndex: 0,
            hint: "Remember that 'come across' specifically conveys encountering something unexpectedly.",
            explanation: "'Unearthed by chance' preserves both the physical context (hidden beneath ivy and gravel) and the essential nuance of accidental discovery.",
            trap: "Choice B ('deliberately searched for') contradicts the element of surprise central to 'come across.'"
          }
        ]
      },
      {
        id: "b-d5",
        dayNumber: 5,
        title: "High School Debate Finals",
        theme: "Evidence, Voice & Synthesis",
        verbs: [
          {
            id: "b21",
            verb: "back up",
            meaning: "to support a claim or argument with evidence, data, or testimony",
            satEquivalent: "substantiate; corroborate",
            separable: true,
            example: "Always back up a policy claim with peer-reviewed statistics rather than anecdotes alone.",
            tip: "Separable ('back the claim up' / 'back it up'). In SAT Reading, 'corroborate' and 'substantiate' are top academic equivalents."
          },
          {
            id: "b22",
            verb: "bring back",
            meaning: "to reintroduce, restore, or return something from the past",
            satEquivalent: "reinstate; restore",
            separable: true,
            example: "Several panelists argued that cities should bring back dedicated night buses for shift workers.",
            tip: "Separable ('bring the policy back' / 'bring it back'). Avoid confusing with 'bring up' (mention)."
          },
          {
            id: "b23",
            verb: "hold on",
            meaning: "to pause briefly, wait, or persist firmly during a challenge",
            satEquivalent: "pause; persevere",
            separable: false,
            example: "When the microphone crackled, the moderator asked the speaker to hold on for ten seconds.",
            tip: "Intransitive and inseparable. Add 'to' when meaning 'keep possession of' ('hold on to your notes')."
          },
          {
            id: "b24",
            verb: "speak up",
            meaning: "to speak more loudly or voice an opinion openly and assertively",
            satEquivalent: "articulate boldly; voice objections",
            separable: false,
            example: "Even though she was the youngest finalist, Nadia spoke up whenever an opponent misquoted a study.",
            tip: "Inseparable. Context clarifies whether it means physical volume or civic/rhetorical courage."
          },
          {
            id: "b25",
            verb: "sum up",
            meaning: "to summarize the main points of an argument, text, or discussion concisely",
            satEquivalent: "summarize; encapsulate",
            separable: true,
            example: "With thirty seconds left on the clock, Carlos summed up the team's economic case in three sentences.",
            tip: "Separable ('sum the argument up' / 'sum it up'). Frequently appears in SAT questions about concluding paragraphs."
          }
        ],
        story: {
          title: "The Final Rebuttal",
          genre: "Academic Drama",
          paragraphs: [
            "Under the bright auditorium lights of the state debate finals, Claire adjusted her index cards as the affirmative team finished its proposal to {{b22|bring back}} mandatory civic-service credits for high school graduation. Their opening speech sounded polished, yet Claire noticed a gap: they had cited a 2012 pilot survey without any current dropout data to {{b21|back up}} their claim that mandatory hours boosted college readiness.",
            "As Claire stepped to the lectern, the timer buzzer accidentally chimed early. The head judge raised a hand, signaling her to {{b23|hold on}} while a technician reset the console. Rather than letting the interruption rattle her, Claire used the ten-second pause to underline two fresh municipal studies showing that voluntary internships achieved higher long-term civic participation.",
            "When the green light returned, Claire {{b24|spoke up}} with calm precision, dismantling the outdated survey before presenting the newer figures. In her closing half-minute, she {{b25|summed up}} her rebuttal neatly: lasting civic habits grow from meaningful choice, not bureaucratic checklists."
          ]
        },
        questions: [
          {
            id: "b-d5-q1",
            skill: "words-in-context",
            prompt: "As used in paragraph 1, the phrase \"back up\" most nearly means",
            choices: [
              "move in reverse",
              "substantiate",
              "store digitally",
              "congest"
            ],
            correctIndex: 1,
            hint: "Notice what is missing—'current dropout data' needed to support 'their claim.'",
            explanation: "In an argumentative context, 'back up a claim' means to support it with evidence, which is precisely expressed by 'substantiate.'",
            trap: "Choices A and C are common meanings of 'back up' (vehicles reversing, copying computer files) that do not apply to debate claims."
          },
          {
            id: "b-d5-q2",
            skill: "comprehension",
            prompt: "What weakness did Claire identify in the affirmative team's opening speech?",
            choices: [
              "It relied on an older survey and lacked recent data supporting its college-readiness claim.",
              "It exceeded the allotted time limit before the technician reset the console.",
              "It opposed mandatory civic-service credits without offering an alternative.",
              "It misstated the cost of voluntary municipal internships."
            ],
            correctIndex: 0,
            hint: "Re-read the final sentence of paragraph 1 carefully.",
            explanation: "Claire noticed that the affirmative team cited a 2012 pilot survey without current dropout data to substantiate their claim about college readiness.",
            trap: "Choice B conflates the accidental early buzzer during Claire's turn with the affirmative team's speech."
          },
          {
            id: "b-d5-q3",
            skill: "inference",
            prompt: "How did Claire respond to the technical interruption in paragraph 2?",
            choices: [
              "She asked the head judge to penalize the affirmative team for the delay.",
              "She abandoned her prepared index cards and improvised an emotional appeal.",
              "She hurried through her statistics to avoid another buzzer malfunction.",
              "She stayed composed and turned the brief delay into strategic preparation time."
            ],
            correctIndex: 3,
            hint: "Look at what Claire actually did during the ten-second pause.",
            explanation: "Instead of becoming rattled, Claire used the pause to underline two fresh municipal studies, demonstrating composure and tactical focus.",
            trap: "Choice B contradicts the text—she relied on underlined municipal studies and spoke with 'calm precision,' not an improvised emotional appeal."
          },
          {
            id: "b-d5-q4",
            skill: "rhetoric",
            prompt: "Which choice best describes the structure of Claire's final sentence: \"lasting civic habits grow from meaningful choice, not bureaucratic checklists\"?",
            choices: [
              "A chronological timeline of how civic-service credits were originally passed",
              "A technical definition of statistical sampling bias",
              "An antithetical contrast that encapsulates her central thesis",
              "A concession acknowledging that mandatory requirements improve attendance"
            ],
            correctIndex: 2,
            hint: "Notice the parallel pairing of 'meaningful choice' against 'bureaucratic checklists' right after 'summed up.'",
            explanation: "The sentence pairs two sharply contrasting ideas ('meaningful choice' vs. 'bureaucratic checklists') to concisely encapsulate Claire's thesis.",
            trap: "Choice D misreads the sentence's stance; Claire argues against mandatory checklists rather than conceding their value."
          }
        ]
      },
      {
        id: "b-d6",
        dayNumber: 6,
        title: "Summer Museum Internship",
        theme: "Archival Research & Responsibility",
        verbs: [
          {
            id: "b26",
            verb: "look up",
            meaning: "to search for a specific fact, name, or reference in a source or database",
            satEquivalent: "consult; verify in a reference",
            separable: true,
            example: "The archivist asked Sam to look up the original donor's shipping manifest in the ledger.",
            tip: "Separable ('look the date up' / 'look it up'). Always involves searching a reference tool—not casually observing."
          },
          {
            id: "b27",
            verb: "look forward to",
            meaning: "to anticipate a future event with pleasure or eagerness",
            satEquivalent: "anticipate eagerly",
            separable: false,
            example: "Every intern looked forward to helping the curator install the autumn maritime exhibit.",
            tip: "Because 'to' is a preposition here, follow it with a noun or gerund ('look forward to curating,' never 'look forward to curate')."
          },
          {
            id: "b28",
            verb: "take over",
            meaning: "to assume control, leadership, or responsibility for a role or task",
            satEquivalent: "assume responsibility for; succeed",
            separable: true,
            example: "When the lead registrar went on medical leave, her deputy took over cataloguing new arrivals.",
            tip: "Can be transitive and separable ('take the project over') or intransitive ('She took over in July')."
          },
          {
            id: "b29",
            verb: "hand in",
            meaning: "to submit completed work, forms, or reports to an authority",
            satEquivalent: "submit",
            separable: true,
            example: "Interns must hand in their condition reports before the gallery closes on Friday.",
            tip: "Separable ('hand the report in' / 'hand it in'). On SAT Writing, 'submit' is the standard formal replacement."
          },
          {
            id: "b30",
            verb: "go over",
            meaning: "to review, inspect, or check something carefully from start to finish",
            satEquivalent: "review; scrutinize",
            separable: false,
            example: "Before printing the exhibit labels, the editor went over every date and spelling twice.",
            tip: "Inseparable: always 'go over the draft' or 'go over it,' never 'go the draft over.'"
          }
        ],
        story: {
          title: "The Unlabeled Compass",
          genre: "Workplace Narrative",
          paragraphs: [
            "All spring, Jonah had {{b27|looked forward to}} his summer internship at the Harbor Maritime Museum, imagining quiet afternoons polishing brass sextants. On his second Monday, however, the assistant curator fell ill with the flu, and head archivist Dr. Alvarez asked Jonah to {{b28|take over}} the preliminary inventory for an upcoming trade-routes exhibit. Suddenly responsible for thirty wooden crates, Jonah opened the ledger with cautious excitement.",
            "Inside crate twelve lay an unmarked pocket compass etched with tiny Portuguese numerals. Determined to trace its provenance, Jonah spent the afternoon in the microfilm room to {{b26|look up}} nineteenth-century customs records from Lisbon and Boston. By four o'clock, he matched the engraver's hallmark to an 1848 merchant brig that had wintered in the harbor.",
            "Before Jonah {{b29|handed in}} his provenance memo on Friday, Dr. Alvarez sat beside him to {{b30|go over}} every citation and archival call number. Finding zero errors, she smiled and approved the compass as the centerpiece of the exhibit's opening case."
          ]
        },
        questions: [
          {
            id: "b-d6-q1",
            skill: "words-in-context",
            prompt: "As used in paragraph 3, the phrase \"go over\" most nearly means",
            choices: [
              "cross physically",
              "surpass in height",
              "review carefully",
              "repeat out loud"
            ],
            correctIndex: 2,
            hint: "Look at what Dr. Alvarez examined ('every citation and archival call number') and what she verified ('Finding zero errors').",
            explanation: "Dr. Alvarez checked Jonah's memo line by line for accuracy, so 'go over' means to 'review carefully.'",
            trap: "Choice A uses the literal directional meaning of 'go' + 'over,' ignoring the editorial context of checking citations."
          },
          {
            id: "b-d6-q2",
            skill: "comprehension",
            prompt: "How was Jonah able to identify the historical origin of the unmarked pocket compass?",
            choices: [
              "He interviewed a descendant of the ship's captain at the museum.",
              "He found a printed label taped beneath the wooden crate.",
              "He translated an entry from Dr. Alvarez's personal notebook.",
              "He matched its engraver's hallmark against nineteenth-century customs records."
            ],
            correctIndex: 3,
            hint: "Check paragraph 2 for the specific evidence Jonah used in the microfilm room.",
            explanation: "Jonah looked up nineteenth-century customs records from Lisbon and Boston on microfilm and matched the engraver's hallmark to an 1848 merchant brig.",
            trap: "Choice B contradicts the passage, which calls the compass 'unmarked' and 'unlabeled.'"
          },
          {
            id: "b-d6-q3",
            skill: "inference",
            prompt: "What can most reasonably be inferred about Jonah's internship experience compared with his initial expectations?",
            choices: [
              "He took on more substantive scholarly research than the routine tasks he had anticipated.",
              "He regretted accepting the internship once the assistant curator fell ill.",
              "He spent the entire summer polishing brass instruments in the basement.",
              "He preferred working alone without feedback from Dr. Alvarez."
            ],
            correctIndex: 0,
            hint: "Contrast what Jonah imagined in sentence 1 ('polishing brass sextants') with what he actually accomplished.",
            explanation: "Jonah had imagined routine polishing, but stepping in to inventory crates and trace an 1848 artifact's provenance via microfilm gave him far more substantive curatorial research.",
            trap: "Choice B misreads 'cautious excitement' as regret—Jonah was enthusiastic and thorough throughout."
          },
          {
            id: "b-d6-q4",
            skill: "rhetoric",
            prompt: "Which transition word best replaces \"however\" in paragraph 1 if the writer wants to preserve the contrast between Jonah's expectation and reality?",
            choices: [
              "similarly",
              "nonetheless",
              "therefore",
              "consequently"
            ],
            correctIndex: 1,
            hint: "Identify a transition that signals contrast rather than similarity or cause-and-effect.",
            explanation: "'Nonetheless' (like 'however') signals a shift or contrast between what Jonah expected and the unexpected responsibility he received.",
            trap: "Choices C and D ('therefore,' 'consequently') incorrectly imply that Jonah's daydreams caused the assistant curator to catch the flu."
          }
        ]
      },
      {
        id: "b-d7",
        dayNumber: 7,
        title: "Trail Rescue & Weather Shift",
        theme: "Quick Judgment in Nature",
        verbs: [
          {
            id: "b31",
            verb: "run into",
            meaning: "to encounter a person unexpectedly or hit an unforeseen obstacle",
            satEquivalent: "encounter; confront",
            separable: false,
            example: "Near the ridge overlook, the rangers ran into a sudden wall of freezing fog.",
            tip: "Inseparable: always 'run into trouble' or 'run into them,' never 'run trouble into.'"
          },
          {
            id: "b32",
            verb: "run out of",
            meaning: "to exhaust the entire supply of a needed resource",
            satEquivalent: "deplete; exhaust",
            separable: false,
            example: "Hikers on exposed summer trails can quickly run out of drinking water if they skip the spring.",
            tip: "Three-word phrasal verb, always inseparable. In formal SAT prose, 'deplete' or 'exhaust' replaces 'run out of.'"
          },
          {
            id: "b33",
            verb: "turn back",
            meaning: "to reverse direction and return to the starting point, especially due to danger",
            satEquivalent: "retreat; reverse course",
            separable: false,
            example: "Seeing lightning flicker above the summit, the guide wisely decided to turn back.",
            tip: "Intransitive (inseparable) when the subject reverses course ('We turned back'). Transitive only when forcing someone else to return."
          },
          {
            id: "b34",
            verb: "watch out",
            meaning: "to remain alert and cautious against an immediate hazard",
            satEquivalent: "remain vigilant; beware",
            separable: false,
            example: "Trail markers warned cyclists to watch out for loose shale along the switchbacks.",
            tip: "Inseparable; add 'for' before naming the specific hazard ('watch out for slick roots')."
          },
          {
            id: "b35",
            verb: "calm down",
            meaning: "to become less anxious or agitated, or to soothe someone who is panicked",
            satEquivalent: "compose oneself; pacify",
            separable: true,
            example: "Speaking in a steady voice, the medic helped the startled hiker calm down.",
            tip: "Can be intransitive ('He calmed down') or transitive and separable ('calm the group down' / 'calm them down')."
          }
        ],
        story: {
          title: "Clouds on Cedar Ridge",
          genre: "Outdoor Adventure",
          paragraphs: [
            "At nine in the morning, Cedar Ridge lay bathed in crisp autumn sunshine, so junior trail stewards Hannah and Owen expected a routine maintenance loop. By noon, however, dark anvil clouds spilled across the valley, dropping the temperature fifteen degrees in minutes. Recognizing the early signs of an electrical squall, Hannah advised Owen that they should {{b33|turn back}} before reaching the treeless summit.",
            "Half a mile down the switchbacks, they {{b31|ran into}} two day-hikers huddled beside a boulder. One hiker had twisted an ankle, and both had {{b32|run out of}} water after underestimating the steep climb. The injured hiker began breathing rapidly as distant thunder rolled through the canyon, so Hannah shared her thermos and spoke evenly to {{b35|calm down}} the shaken pair.",
            "Reminding everyone to {{b34|watch out}} for wet pine needles coating the granite steps, Hannah and Owen distributed lightweight rain shells and guided the hikers steadily down to the ranger station just as the first heavy hailstones struck."
          ]
        },
        questions: [
          {
            id: "b-d7-q1",
            skill: "words-in-context",
            prompt: "As used in paragraph 2, the phrase \"run out of\" most nearly means",
            choices: [
              "depleted their supply of",
              "sprinted away from",
              "spilled deliberately",
              "discovered a fresh source of"
            ],
            correctIndex: 0,
            hint: "Connect the phrase to 'after underestimating the steep climb' and Hannah sharing her thermos.",
            explanation: "Because the hikers underestimated the climb, they had completely exhausted or 'depleted their supply of' water.",
            trap: "Choice B interprets 'run' literally as sprinting, which does not match the context of carrying drinking water."
          },
          {
            id: "b-d7-q2",
            skill: "comprehension",
            prompt: "What prompted Hannah to decide against continuing to the summit?",
            choices: [
              "She noticed that Owen had twisted his ankle on the switchbacks.",
              "Rapidly advancing storm clouds and a sharp temperature drop signaled an incoming squall.",
              "A park ranger radioed them to assist two lost hikers.",
              "Heavy hailstones had already made the granite steps impassable."
            ],
            correctIndex: 1,
            hint: "Check the exact sequence of events in paragraph 1.",
            explanation: "Paragraph 1 states that dark anvil clouds and a fifteen-degree drop signaled an electrical squall, prompting Hannah to recommend turning back before the treeless summit.",
            trap: "Choices A and D confuse later events (another hiker's ankle in paragraph 2, hailstones arriving at the end of paragraph 3) with the initial decision."
          },
          {
            id: "b-d7-q3",
            skill: "inference",
            prompt: "Which quality of Hannah and Owen is best supported by their actions in paragraphs 2 and 3?",
            choices: [
              "They were unfamiliar with the lower switchbacks of Cedar Ridge.",
              "They valued reaching the summit more than monitoring weather shifts.",
              "They came well prepared with emergency supplies and stayed composed under pressure.",
              "They relied on the day-hikers' map to locate the ranger station."
            ],
            correctIndex: 2,
            hint: "Notice what items Hannah and Owen had on hand and how they managed the tense situation.",
            explanation: "Carrying a shared thermos and extra rain shells, reading storm signs early, and calming an anxious hiker all show preparation and composure under pressure.",
            trap: "Choice B directly contradicts paragraph 1, where Hannah prioritized safety over reaching the summit."
          },
          {
            id: "b-d7-q4",
            skill: "rhetoric",
            prompt: "In paragraph 1, why does the author begin by describing \"crisp autumn sunshine\" before introducing the \"dark anvil clouds\"?",
            choices: [
              "To argue that hikers should avoid Cedar Ridge during autumn",
              "To show that the day-hikers had checked an inaccurate weather app",
              "To explain why wet pine needles collect on granite steps",
              "To heighten the contrast of how abruptly mountain weather can turn hazardous"
            ],
            correctIndex: 3,
            hint: "Look at the contrast created by 'By noon, however' between the first two sentences.",
            explanation: "Opening with calm morning sunshine sets up a sharp contrast with the sudden noon squall, emphasizing how rapidly mountain conditions can shift.",
            trap: "Choice B invents a detail about a weather app that never appears in the passage."
          }
        ]
      },
      {
        id: "b-d8",
        dayNumber: 8,
        title: "Student Newspaper Scoop",
        theme: "Journalistic Verification & Ethics",
        verbs: [
          {
            id: "b36",
            verb: "check out",
            meaning: "to inspect, verify, or investigate a lead, claim, or place",
            satEquivalent: "verify; inspect",
            separable: true,
            example: "Before publishing the tip, the campus editor checked out the rumor with the transportation office.",
            tip: "Separable ('check the lead out' / 'check it out'). In formal academic writing, prefer 'verify' or 'examine.'"
          },
          {
            id: "b37",
            verb: "come up with",
            meaning: "to invent, devise, or produce an idea, plan, or solution",
            satEquivalent: "devise; formulate",
            separable: false,
            example: "The layout editors came up with an interactive map to visualize bus route delays.",
            tip: "Three-word phrasal verb, always inseparable. 'Formulate' and 'devise' are classic SAT formal equivalents."
          },
          {
            id: "b38",
            verb: "make up",
            meaning: "to fabricate or invent a story or excuse that is untrue",
            satEquivalent: "fabricate; invent",
            separable: true,
            example: "Ethical journalists never make up quotes to make an article sound more dramatic.",
            tip: "Multi-meaning verb! Here it means 'fabricate' (separable: 'make it up'). Other meanings include 'constitute' ('make up 40%') and 'reconcile.'"
          },
          {
            id: "b39",
            verb: "pass on",
            meaning: "to relay or transmit information, news, or an item to someone else",
            satEquivalent: "relay; transmit",
            separable: true,
            example: "A cafeteria worker passed on the updated delivery schedule to the student reporter.",
            tip: "Separable ('pass the tip on' / 'pass it on'). Note a different inseparable sense: 'pass on an offer' (decline)."
          },
          {
            id: "b40",
            verb: "show up",
            meaning: "to arrive or appear at an expected place or event",
            satEquivalent: "appear; arrive",
            separable: false,
            example: "Although the school board meeting started early, three student journalists showed up with notebooks ready.",
            tip: "Intransitive and inseparable when meaning 'arrive.' In formal SAT writing, 'arrive' or 'attend' is preferred."
          }
        ],
        story: {
          title: "Verify Before You Print",
          genre: "Newsroom Narrative",
          paragraphs: [
            "On Wednesday afternoon, a rumor raced across Linwood High's messaging groups claiming the district planned to eliminate late activity buses next month. An anonymous sophomore {{b39|passed on}} a cropped screenshot to the student newspaper, urging editor-in-chief Marcus to run a front-page alert immediately. Remembering his advisor's rule against chasing clicks, Marcus refused to publish until his staff could {{b36|check out}} the document at the source.",
            "Marcus and sophomore reporter Leila {{b40|showed up}} at the district transportation office twenty minutes before closing. Comparing the screenshot with the official budget packet, the dispatcher revealed that someone had {{b38|made up}} the headline by editing an old draft from three years earlier; in reality, the district was adding a fourth late route to serve the east side.",
            "Rather than simply killing the story, the newsroom {{b37|came up with}} a clear front-page explainer comparing the viral rumor side by side with the verified bus timetable—earning praise from both students and administrators."
          ]
        },
        questions: [
          {
            id: "b-d8-q1",
            skill: "words-in-context",
            prompt: "As used in paragraph 2, the phrase \"made up\" most nearly means",
            choices: [
              "compensated for",
              "constituted",
              "reconciled after an argument",
              "fabricated"
            ],
            correctIndex: 3,
            hint: "Look at the explanation right after: 'by editing an old draft from three years earlier; in reality...'",
            explanation: "Because someone altered an outdated draft to create a false headline, 'made up' here means 'fabricated.'",
            trap: "Choices A, B, and C are all real definitions of 'make up' in other contexts, making this a classic SAT multiple-meaning trap."
          },
          {
            id: "b-d8-q2",
            skill: "comprehension",
            prompt: "What did Marcus and Leila discover when they visited the district transportation office?",
            choices: [
              "The district was reducing late activity buses to save fuel costs.",
              "The dispatcher had accidentally leaked an unapproved budget packet.",
              "The viral screenshot was altered from an old draft, and the district was actually expanding late bus service.",
              "The anonymous sophomore worked part-time for the transportation office."
            ],
            correctIndex: 2,
            hint: "Compare the cropped screenshot against what the dispatcher revealed in paragraph 2.",
            explanation: "The dispatcher showed that the headline was fabricated from a three-year-old draft and that the district was in fact adding a fourth late route.",
            trap: "Choice A repeats the viral rumor from paragraph 1 rather than the verified fact from paragraph 2."
          },
          {
            id: "b-d8-q3",
            skill: "inference",
            prompt: "Why did the newsroom choose to publish a side-by-side explainer instead of simply dropping the story?",
            choices: [
              "They needed to fill empty space on the front page before deadline.",
              "Addressing the widespread rumor directly with verified facts better served the student community.",
              "The district superintendent ordered them to print the new bus timetable.",
              "Marcus wanted to publicly reveal the identity of the anonymous sophomore."
            ],
            correctIndex: 1,
            hint: "Consider why the rumor had already 'raced across Linwood High's messaging groups' and why both students and administrators praised the article.",
            explanation: "Because the false rumor was already circulating widely, publishing a verified side-by-side explainer actively corrected misinformation and informed readers.",
            trap: "Choice C invents administrative pressure, whereas paragraph 3 shows the decision came from the newsroom itself."
          },
          {
            id: "b-d8-q4",
            skill: "rhetoric",
            prompt: "A student wants to replace \"came up with\" in paragraph 3 with a single formal verb that fits a journalism case study. Which choice is best?",
            choices: [
              "devised",
              "stumbled",
              "borrowed",
              "abandoned"
            ],
            correctIndex: 0,
            hint: "Choose a formal verb meaning to thoughtfully create or plan an approach.",
            explanation: "'Devised' concisely and formally conveys that the newsroom thoughtfully created the side-by-side explainer format.",
            trap: "Choice C ('borrowed') suggests copying an existing piece rather than originating their own editorial format."
          }
        ]
      },
      {
        id: "b-d9",
        dayNumber: 9,
        title: "Family Bakery Reinvention",
        theme: "Adaptation & Entrepreneurship",
        verbs: [
          {
            id: "b41",
            verb: "get along",
            meaning: "to have a harmonious, cooperative relationship with someone",
            satEquivalent: "cooperate harmoniously; maintain rapport",
            separable: false,
            example: "Although the siblings disagreed on pastry flavors, they got along well during the morning rush.",
            tip: "Intransitive and inseparable; add 'with' before naming the other person ('get along with coworkers')."
          },
          {
            id: "b42",
            verb: "get over",
            meaning: "to recover from a setback, disappointment, illness, or emotional shock",
            satEquivalent: "overcome; recover from",
            separable: false,
            example: "It took the small business months to get over the street construction that blocked foot traffic.",
            tip: "Inseparable: always 'get over a setback' or 'get over it,' never 'get a setback over.'"
          },
          {
            id: "b43",
            verb: "open up",
            meaning: "to speak more candidly, or to create new opportunities and access",
            satEquivalent: "confide; create access to",
            separable: true,
            example: "Partnering with neighborhood cafés opened up a steady wholesale market for the bakery.",
            tip: "Separable when transitive ('open new markets up'), and intransitive when meaning 'become candid' ('She opened up about her worries')."
          },
          {
            id: "b44",
            verb: "pay off",
            meaning: "to yield a worthwhile reward or succeed after sustained effort",
            satEquivalent: "yield dividends; prove worthwhile",
            separable: false,
            example: "Months of testing gluten-free sourdough recipes finally paid off during the holiday market.",
            tip: "Intransitive (inseparable) when meaning 'succeed/yield results.' Note: 'pay off a loan' (repay in full) is transitive and separable."
          },
          {
            id: "b45",
            verb: "take off",
            meaning: "to surge rapidly in popularity, sales, or success",
            satEquivalent: "surge; gain rapid momentum",
            separable: false,
            example: "Once local food bloggers featured the cardamom buns, weekend orders took off.",
            tip: "Intransitive when meaning 'become rapidly successful' or 'depart by air.' Transitive and separable only when meaning 'remove clothing.'"
          }
        ],
        story: {
          title: "Sourdough and Second Winds",
          genre: "Business Profile",
          paragraphs: [
            "For twenty years, Solis Family Bakery relied on commuters strolling past its Main Street window. When a six-month streetcar renovation fenced off the sidewalk, daily walk-in sales plunged by half, and the shop struggled to {{b42|get over}} the sudden drop in revenue. Even worse, owner Rosa and her son Mateo barely {{b41|got along}} during the first stressful weeks: Rosa defended traditional recipes, while Mateo pushed to redesign the entire menu.",
            "One quiet Sunday after closing, they sat over two cups of cinnamon coffee and finally {{b43|opened up}} about their real fears—Rosa worried about losing longtime neighbors, and Mateo feared watching his mother's life's work close. Listening instead of arguing changed everything. They kept Rosa's classic loaves intact while launching pre-ordered breakfast boxes delivered by cargo bike to nearby offices and clinics.",
            "Their patient outreach to local office managers soon {{b44|paid off}}. Within two months, recurring weekday subscriptions {{b45|took off}}, generating steady income that carried the bakery smoothly past the construction and into a thriving new chapter."
          ]
        },
        questions: [
          {
            id: "b-d9-q1",
            skill: "words-in-context",
            prompt: "As used in paragraph 3, the phrase \"took off\" most nearly means",
            choices: [
              "departed from an airport",
              "surged rapidly in demand",
              "removed an outer layer",
              "stopped operating temporarily"
            ],
            correctIndex: 1,
            hint: "Look at the result right after the comma: 'generating steady income that carried the bakery smoothly...'",
            explanation: "In a business context, subscriptions that generate steady, thriving income have 'surged rapidly in demand.'",
            trap: "Choices A and C are literal definitions of 'take off' (airplanes, clothing) that do not fit business subscriptions."
          },
          {
            id: "b-d9-q2",
            skill: "comprehension",
            prompt: "What was the turning point that helped Rosa and Mateo resolve their disagreement?",
            choices: [
              "The city shortened the streetcar renovation from six months to two.",
              "Mateo agreed to drop the idea of office deliveries entirely.",
              "A neighborhood café bought out half of the bakery's recipes.",
              "They spoke candidly about their underlying fears and combined both of their priorities."
            ],
            correctIndex: 3,
            hint: "Re-read the opening two sentences of paragraph 2.",
            explanation: "When Rosa and Mateo opened up over coffee about their real fears, they stopped arguing and created a hybrid strategy that preserved traditional loaves while adding bike-delivered office breakfast boxes.",
            trap: "Choice B falsely claims Mateo dropped his delivery idea; in fact, those deliveries became the core of the recovery."
          },
          {
            id: "b-d9-q3",
            skill: "inference",
            prompt: "Which conclusion about the bakery's new subscription model is best supported by the passage?",
            choices: [
              "It reduced the shop's vulnerability to disruptions in sidewalk foot traffic.",
              "It forced Rosa to discontinue all of her traditional recipes.",
              "It earned less profit than pre-construction walk-in sales.",
              "It ended automatically once the streetcar renovation finished."
            ],
            correctIndex: 0,
            hint: "Consider what caused the crisis in paragraph 1 ('fenced off the sidewalk') and how cargo-bike subscriptions worked in paragraphs 2–3.",
            explanation: "Because pre-ordered bike deliveries brought products directly to offices and clinics, the bakery no longer depended solely on walk-in sidewalk commuters.",
            trap: "Choice B directly contradicts paragraph 2 ('They kept Rosa's classic loaves intact')."
          },
          {
            id: "b-d9-q4",
            skill: "rhetoric",
            prompt: "Which choice most effectively replaces \"paid off\" in paragraph 3 to maintain a concise, formal business-analysis tone?",
            choices: [
              "handed back cash",
              "made everyone super happy",
              "yielded strong returns",
              "ended up costing less"
            ],
            correctIndex: 2,
            hint: "Look for a formal idiomatic business phrase meaning 'proved worthwhile / produced valuable results.'",
            explanation: "'Yielded strong returns' fits formal business writing and accurately captures how their outreach generated recurring weekday revenue.",
            trap: "Choice A misreads 'pay off' literally as refunding money, while Choice B is too informal for SAT Writing."
          }
        ]
      },
      {
        id: "b-d10",
        dayNumber: 10,
        title: "City Recycling Initiative",
        theme: "Sustainability & Civic Systems",
        verbs: [
          {
            id: "b46",
            verb: "clean up",
            meaning: "to remove litter, pollution, or clutter to restore order and cleanliness",
            satEquivalent: "remediate; clear",
            separable: true,
            example: "Over three hundred residents gathered along the riverfront to clean up plastic debris.",
            tip: "Separable ('clean the park up' / 'clean it up'). Note: 'cleanup' (one word) is a noun, while 'clean up' (two words) is the verb."
          },
          {
            id: "b47",
            verb: "cut back",
            meaning: "to reduce the amount, frequency, or expenditure of something",
            satEquivalent: "curtail; scale back",
            separable: true,
            example: "School cafeterias cut back single-use foam trays by switching to washable plates.",
            tip: "Often paired with 'on' ('cut back on packaging'), in which case the three-word phrase is inseparable."
          },
          {
            id: "b48",
            verb: "sort out",
            meaning: "to separate items into categories or resolve a confusing logistical problem",
            satEquivalent: "classify; resolve",
            separable: true,
            example: "Color-coded icons helped commuters sort out compostable cups from coated paperboard.",
            tip: "Separable ('sort the bins out' / 'sort them out'). Covers both physical categorization and solving confusion."
          },
          {
            id: "b49",
            verb: "throw away",
            meaning: "to discard something as trash or waste an opportunity",
            satEquivalent: "discard; squander",
            separable: true,
            example: "Clearer labeling prevented diners from throwing away recyclable aluminum foil.",
            tip: "Separable ('throw the wrapper away' / 'throw it away'). On SAT Writing, 'discard' is the concise formal equivalent."
          },
          {
            id: "b50",
            verb: "use up",
            meaning: "to consume the entire supply of a material, resource, or capacity",
            satEquivalent: "exhaust; consume completely",
            separable: true,
            example: "Without municipal composting, cities use up local landfill capacity years ahead of schedule.",
            tip: "Separable ('use the supply up' / 'use it up'). Emphasizes total consumption—stronger than plain 'use.'"
          }
        ],
        story: {
          title: "Redesigning the Bin",
          genre: "Environmental Report",
          paragraphs: [
            "Every spring, volunteers in Riverton mobilized to {{b46|clean up}} creeks and park trails, yet municipal waste audits revealed a stubborn problem: nearly forty percent of downtown recycling bins were contaminated with food scraps and greasy cartons. When a single load failed inspection, haulers had to {{b49|throw away}} the entire batch at the county landfill—threatening to {{b50|use up}} the facility's remaining space five years ahead of schedule.",
            "Rather than blaming careless residents, Riverton's sustainability office studied how pedestrians actually behaved at busy crosswalks. Observers noticed that identical green lids forced hurried walkers to guess where each wrapper belonged. To help the public {{b48|sort out}} materials in two seconds flat, the city installed paired bins with shaped slots—narrow slits for paper, round holes for bottles—accompanied by bold visual icons.",
            "Simultaneously, downtown cafés pledged to {{b47|cut back}} on mixed-plastic lids that recycling plants could not process. Six months after the redesign, contamination fell by more than half, proving that thoughtful infrastructure often outperforms lectures."
          ]
        },
        questions: [
          {
            id: "b-d10-q1",
            skill: "words-in-context",
            prompt: "As used in paragraph 1, the phrase \"use up\" most nearly means",
            choices: [
              "renovate gradually",
              "protect permanently",
              "exhaust completely",
              "measure inaccurately"
            ],
            correctIndex: 2,
            hint: "Think about what happens to 'remaining space' in a landfill when too much contaminated trash is dumped there.",
            explanation: "Dumping contaminated loads threatened to fill or 'exhaust completely' the landfill's remaining capacity five years early.",
            trap: "Choice D confuses 'waste audits' earlier in the paragraph with the landfill's physical space."
          },
          {
            id: "b-d10-q2",
            skill: "comprehension",
            prompt: "According to the passage, why were downtown recycling bins frequently contaminated before the redesign?",
            choices: [
              "Identical lids left hurried pedestrians guessing which bin matched each item.",
              "Downtown cafés refused to provide indoor trash cans for customers.",
              "Volunteers failed to remove litter from creeks and park trails.",
              "Haulers mixed recycling loads with compost on purpose."
            ],
            correctIndex: 0,
            hint: "Check what observers discovered in paragraph 2 when watching pedestrians at crosswalks.",
            explanation: "Paragraph 2 explains that 'identical green lids forced hurried walkers to guess where each wrapper belonged,' leading to widespread contamination.",
            trap: "Choice C misstates paragraph 1—volunteers did clean up creeks and trails, yet downtown bin contamination persisted."
          },
          {
            id: "b-d10-q3",
            skill: "inference",
            prompt: "What broader principle does the final sentence's remark—\"thoughtful infrastructure often outperforms lectures\"—imply about public policy?",
            choices: [
              "Cities should replace volunteer trail cleanups with paid contractors.",
              "Public education campaigns are illegal in downtown commercial districts.",
              "Recycling plants can process any plastic if residents rinse it first.",
              "Designing systems that make the right action intuitive is often more effective than scolding citizens."
            ],
            correctIndex: 3,
            hint: "Connect the shaped slots and visual icons in paragraph 2 with 'Rather than blaming careless residents.'",
            explanation: "By lowering contamination by over half through intuitive bin shapes and café packaging changes instead of blame, Riverton showed that smart design drives better compliance than lectures.",
            trap: "Choice C contradicts paragraph 3, which notes that recycling plants could not process mixed-plastic lids."
          },
          {
            id: "b-d10-q4",
            skill: "rhetoric",
            prompt: "Which revision most concisely replaces \"cut back on\" in paragraph 3 for a formal environmental policy brief?",
            choices: [
              "slice apart",
              "curtail",
              "think twice about",
              "put away"
            ],
            correctIndex: 1,
            hint: "Choose a single formal academic verb meaning 'reduce in quantity or extent.'",
            explanation: "'Curtail' is the precise, formal single-word SAT equivalent of 'cut back on' (reduce).",
            trap: "Choice A ('slice apart') mistakenly reads 'cut' in its literal physical sense."
          }
        ]
      }
    ]
  };
})();
