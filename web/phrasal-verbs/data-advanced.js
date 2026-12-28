(function () {
  window.PV_LEVEL_ADVANCED = {
    id: "advanced",
    name: "Advanced",
    short: "Advanced",
    tagline: "Nuanced Idiomatic & Upper-Tier SAT Mastery Verbs",
    color: "#7c3aed",
    pillClass: "pill-advanced",
    days: [
      {
        id: "a-d1",
        dayNumber: 1,
        title: "Constitutional Law & Precedent",
        theme: "Constitutional Law & Precedent",
        verbs: [
          {
            id: "a01",
            verb: "abide by",
            meaning: "To accept, obey, or act in strict accordance with a rule, decision, or legal principle.",
            satEquivalent: "adhere to",
            separable: false,
            example: "Lower federal courts must abide by the Supreme Court's controlling precedent even when individual judges harbor reservations.",
            tip: "Always inseparable ('abide by the charter'). Do not confuse with archaic 'abide' meaning 'tolerate' ('cannot abide delays')."
          },
          {
            id: "a02",
            verb: "allude to",
            meaning: "To refer to something indirectly or implicitly without naming or elaborating on it explicitly.",
            satEquivalent: "intimate",
            separable: false,
            example: "In her concurring opinion, Justice Alvarez alluded to earlier commerce rulings without formally reopening their holdings.",
            tip: "Distinguish 'allude to' (indirect reference) from 'elude' (escape) and 'refer to' (which can be direct)."
          },
          {
            id: "a03",
            verb: "gloss over",
            meaning: "To treat a complex, flawed, or inconvenient issue superficially in order to conceal or minimize its significance.",
            satEquivalent: "obfuscate",
            separable: false,
            example: "Critics argued that the majority opinion glossed over glaring textual inconsistencies in the 1934 statute.",
            tip: "Carries a mildly critical tone on the SAT—signals that a writer or speaker is deliberately downplaying a difficulty."
          },
          {
            id: "a04",
            verb: "square with",
            meaning: "To be consistent with, align logically with, or reconcile with another fact, rule, or belief.",
            satEquivalent: "corroborate",
            separable: false,
            example: "Constitutional scholars questioned whether an expansive executive privilege could square with the framers' structural checks.",
            tip: "Often appears in negative or questioning frames ('fails to square with'), signaling a logical contradiction."
          },
          {
            id: "a05",
            verb: "stand by",
            meaning: "To uphold, defend, or remain committed to an earlier statement, ruling, or principle despite criticism.",
            satEquivalent: "affirm",
            separable: false,
            example: "Despite intense legislative pushback, the appellate panel chose to stand by its narrow reading of the privacy clause.",
            tip: "Context matters: 'stand by a decision' means defend/uphold it, whereas 'stand by idly' means watch without intervening."
          }
        ],
        story: {
          title: "The Weight of Stare Decisis",
          genre: "Legal Commentary",
          paragraphs: [
            "When an appellate tribunal confronts a disputed constitutional clause, its legitimacy rests heavily on stare decisis—the doctrine that courts should {{a01|abide by}} established precedent rather than rewrite doctrine with every shift in personnel. Yet legal historian Miriam Osei notes that judicial fidelity is rarely mechanical. In a landmark 1987 administrative-law dissent, Justice Harlan Vance subtly {{a02|alluded to}} nineteenth-century property cases to suggest that modern regulatory agencies had drifted beyond their original mandate, all while avoiding a direct call to overturn decades of jurisprudence.",
            "Supporters of the 1987 majority countered that Vance's historical sketch {{a03|glossed over}} the practical realities of an industrialized economy that the founding generation could scarcely have imagined. In their view, rigid originalism did not {{a04|square with}} a constitutional text deliberately drafted in broad principles rather than exhaustive rules, leaving later courts responsible for translating enduring guarantees into contemporary contexts.",
            "Even when subsequent courts narrowed parts of the 1987 ruling, most jurists continued to {{a05|stand by}} its core premise: legal stability requires explaining why an old rule still governs—or offering extraordinary justification before discarding it."
          ]
        },
        questions: [
          {
            id: "a-d1-q1",
            skill: "words-in-context",
            prompt: "As used in the second paragraph, the phrase \"glossed over\" most nearly means",
            choices: [
              "methodically cataloged",
              "superficially dismissed",
              "eloquently defended",
              "erroneously fabricated"
            ],
            correctIndex: 1,
            hint: "Check who is criticizing whom: supporters of the majority are pointing out what Vance's historical sketch left out.",
            explanation: "Supporters argued that Vance's account brushed past ('superficially dismissed') the complex realities of an industrialized economy to make his historical argument appear cleaner than it was.",
            trap: "Choice D ('erroneously fabricated') goes too far—'gloss over' implies minimizing or skipping inconvenient facts, not inventing fake ones."
          },
          {
            id: "a-d1-q2",
            skill: "comprehension",
            prompt: "According to the passage, why did Justice Harlan Vance cite nineteenth-century property cases in his 1987 dissent?",
            choices: [
              "To demand the immediate abolition of all modern regulatory agencies",
              "To demonstrate that appellate courts should abandon stare decisis altogether",
              "To prove that the founding generation foresaw an industrialized economy",
              "To imply that contemporary regulatory bodies had exceeded their initial authority"
            ],
            correctIndex: 3,
            hint: "Re-read the final sentence of the first paragraph carefully for Vance's exact purpose and restraint.",
            explanation: "The passage states that Vance subtly alluded to those cases 'to suggest that modern regulatory agencies had drifted beyond their original mandate, all while avoiding a direct call to overturn decades of jurisprudence.'",
            trap: "Choice A uses extreme language ('immediate abolition') that directly contradicts Vance's cautious, indirect approach."
          },
          {
            id: "a-d1-q3",
            skill: "inference",
            prompt: "Based on the passage, which statement would supporters of the 1987 majority most likely endorse?",
            choices: [
              "Constitutional provisions phrased in general terms were meant to accommodate evolving social conditions.",
              "Historical evidence from the nineteenth century is legally inadmissible in appellate review.",
              "Judges should discard precedent whenever legislative majorities express dissatisfaction.",
              "Detailed statutory rules provide weaker legal stability than broad constitutional principles."
            ],
            correctIndex: 0,
            hint: "Look at why the majority's supporters said rigid originalism failed to 'square with' the constitutional text.",
            explanation: "Because they argued the Constitution was 'deliberately drafted in broad principles rather than exhaustive rules' and noted modern industrial realities, they would agree broad clauses are meant to apply to changing conditions.",
            trap: "Choice B overstates their critique; they objected to rigid originalism ignoring modern realities, not to the admissibility of historical evidence."
          },
          {
            id: "a-d1-q4",
            skill: "rhetoric",
            prompt: "Which choice best describes the function of the final sentence in the passage as a whole?",
            choices: [
              "It refutes Miriam Osei's claim that judicial fidelity involves interpretation.",
              "It introduces a new legal case that completely overturned the 1987 ruling.",
              "It synthesizes the tension between precedent and change by highlighting the enduring standard of reasoned continuity.",
              "It concedes that rigid originalism eventually replaced stare decisis in appellate courts."
            ],
            correctIndex: 2,
            hint: "Notice how the final sentence connects back to the opening theme of stare decisis even after showing later narrowing of the ruling.",
            explanation: "The closing sentence resolves the debate by showing that even as courts refined the 1987 decision, they upheld ('stood by') its underlying requirement for reasoned justification before breaking with precedent.",
            trap: "Choice B misreads 'narrowed parts of the 1987 ruling' as a complete reversal."
          }
        ]
      },
      {
        id: "a-d2",
        dayNumber: 2,
        title: "Investigative Data Journalism",
        theme: "Investigative Data Journalism",
        verbs: [
          {
            id: "a06",
            verb: "ferret out",
            meaning: "To uncover hidden, obscure, or closely guarded information through persistent, methodical investigation.",
            satEquivalent: "unearth",
            separable: true,
            example: "Using municipal bond filings, the reporting team managed to ferret out shell companies linked to city contractors.",
            tip: "Named after ferrets hunting in narrow burrows—always implies tenacious digging, never accidental discovery."
          },
          {
            id: "a07",
            verb: "chalk up to",
            meaning: "To attribute an outcome, error, or anomaly to a particular cause, often casually or prematurely.",
            satEquivalent: "ascribe to",
            separable: true,
            example: "Auditors initially chalked the missing inventory up to software glitches before uncovering deliberate falsification.",
            tip: "In active voice, the object sits between 'chalk' and 'up to' ('chalk it up to chance'). Often signals a dismissive or provisional explanation."
          },
          {
            id: "a08",
            verb: "winnow down",
            meaning: "To narrow a large collection of candidates, leads, or data points to the most relevant or credible subset.",
            satEquivalent: "pare down",
            separable: true,
            example: "Automated scripts helped journalists winnow down forty thousand lobbying disclosures to sixty high-priority leads.",
            tip: "Comes from separating grain from chaff—implies deliberate refinement toward higher quality."
          },
          {
            id: "a09",
            verb: "sift through",
            meaning: "To examine a large mass of documents, records, or evidence carefully in search of specific patterns.",
            satEquivalent: "scrutinize",
            separable: false,
            example: "Data editors spent six weeks sifting through unindexed court transcripts to verify sentencing disparities.",
            tip: "Inseparable ('sift through the files'). Focuses on the laborious process of examination rather than the final shortlist."
          },
          {
            id: "a10",
            verb: "weed out",
            meaning: "To identify and remove unwanted, flawed, or irrelevant elements from a larger group or dataset.",
            satEquivalent: "excise",
            separable: true,
            example: "Before modeling regional pollution levels, analysts must weed out malfunctioning sensor readings that skew averages.",
            tip: "Contrast with 'winnow down': 'weed out' emphasizes removing the bad items, while 'winnow down' emphasizes narrowing to the best."
          }
        ],
        story: {
          title: "Signal Beneath the Paperwork",
          genre: "Media Studies Essay",
          paragraphs: [
            "Modern investigative newsrooms rarely rely on a single dramatic whistleblower; more often, they {{a06|ferret out}} systemic misconduct by treating public bureaucracy as a vast statistical archive. When reporters at the Midwest Civic Desk obtained twelve years of municipal water-testing logs, utility officials initially insisted that scattered lead spikes could be {{a07|chalked up to}} seasonal pipe flushing and clerical typos. Rather than accept that assurance at face value, the journalists built a relational database to {{a09|sift through}} more than 180,000 individual laboratory submissions.",
            "Raw government spreadsheets, however, are notoriously messy, filled with inconsistent county codes and unstandardized entry formats. Before drawing any conclusions, data editor Tomas Herrera wrote validation routines to {{a10|weed out}} duplicate sample IDs and misformatted timestamps that would otherwise distort regional averages. Once the archive was clean, cross-referencing addresses against census tracts allowed the team to {{a08|winnow down}} hundreds of erratic readings to nine neglected neighborhoods where sampling protocols had been quietly altered.",
            "Equipped with precise block-level anomalies, beat reporters interviewed retired technicians and residents who confirmed those irregularities. The resulting series proved that computational rigor does not replace traditional reporting—it tells reporters exactly which doors to knock on."
          ]
        },
        questions: [
          {
            id: "a-d2-q1",
            skill: "words-in-context",
            prompt: "As used in the first paragraph, \"chalked up to\" most nearly means",
            choices: [
              "recorded permanently alongside",
              "verified independently against",
              "explained away as",
              "exaggerated because of"
            ],
            correctIndex: 2,
            hint: "Consider the officials' tone and the reporters' skepticism in the next sentence ('Rather than accept that assurance...').",
            explanation: "Utility officials tried to attribute the lead spikes casually to harmless causes—in context, 'explained away as' captures both the attribution and the dismissive framing.",
            trap: "Choice A reflects a literal association with writing on a chalkboard rather than the idiomatic meaning of attributing a cause."
          },
          {
            id: "a-d2-q2",
            skill: "comprehension",
            prompt: "According to the passage, why did Tomas Herrera write validation routines before analyzing the water-testing archive?",
            choices: [
              "To eliminate redundant entries and formatting errors capable of skewing statistical results",
              "To replace field interviews with automated census modeling",
              "To prove that municipal laboratories had forged all 180,000 submissions",
              "To conceal the identities of whistleblowers inside the utility agency"
            ],
            correctIndex: 0,
            hint: "Look at the second sentence of the second paragraph, right around the phrase 'weed out.'",
            explanation: "Herrera wrote validation routines specifically to remove ('weed out') duplicate sample IDs and misformatted timestamps that would distort regional averages.",
            trap: "Choice B directly contradicts the final sentence, which states that computational rigor complements rather than replaces traditional reporting."
          },
          {
            id: "a-d2-q3",
            skill: "inference",
            prompt: "What can most reasonably be inferred about the water-testing irregularities in the nine neighborhoods?",
            choices: [
              "They were caused entirely by natural seasonal pipe flushing.",
              "They were immediately visible without cleaning the municipal spreadsheets.",
              "They affected every census tract in the city at identical rates.",
              "They reflected deliberate or systematic procedural changes rather than random clerical mistakes."
            ],
            correctIndex: 3,
            hint: "Compare the officials' initial claim ('clerical typos') with what the cross-referenced data ultimately revealed.",
            explanation: "Finding nine neglected neighborhoods 'where sampling protocols had been quietly altered' supports the inference that the pattern was systematic rather than mere random clerical errors.",
            trap: "Choice A repeats the utility officials' claim that the journalists' investigation undermined."
          },
          {
            id: "a-d2-q4",
            skill: "rhetoric",
            prompt: "What role does the final sentence play in the passage's overall argument?",
            choices: [
              "It warns that automated databases frequently mislead investigative editors.",
              "It frames data analysis as a complement that focuses, rather than supplants, human fieldwork.",
              "It shifts the essay's focus from public utilities to census methodology.",
              "It concedes that traditional whistleblowers remain more reliable than archival data."
            ],
            correctIndex: 1,
            hint: "Pay attention to the metaphor at the end: 'tells reporters exactly which doors to knock on.'",
            explanation: "The sentence generalizes from the water-testing case study to argue that computational data work directs and sharpens traditional on-the-ground journalism rather than replacing it.",
            trap: "Choice D introduces a comparison not argued in the passage; the opening sentence simply notes whistleblowers are rarer than archival investigations."
          }
        ]
      },
      {
        id: "a-d3",
        dayNumber: 3,
        title: "Industrial Revolution & Automation",
        theme: "Industrial Revolution & Automation",
        verbs: [
          {
            id: "a11",
            verb: "usher in",
            meaning: "To mark the beginning of or bring about a major new era, trend, or structural transformation.",
            satEquivalent: "inaugurate",
            separable: true,
            example: "The proliferation of interchangeable machine parts helped usher in high-volume factory assembly across nineteenth-century workshops.",
            tip: "Elevated, formal tone—very common in SAT history passages introducing transformative technologies or reforms."
          },
          {
            id: "a12",
            verb: "double down on",
            meaning: "To intensify one's commitment to a strategy or course of action, especially in the face of risk or opposition.",
            satEquivalent: "redouble",
            separable: false,
            example: "Rather than diversify into steam shipping, several canal syndicates doubled down on toll discounts to retain freight clients.",
            tip: "Inseparable 3-word verb originating from blackjack. Often carries a nuance of stubbornness or high-stakes commitment."
          },
          {
            id: "a13",
            verb: "pare back",
            meaning: "To reduce or trim spending, staffing, or scale gradually and selectively.",
            satEquivalent: "curtail",
            separable: true,
            example: "When textile exports slowed, Lancashire mill owners pared back night shifts before shutting down entire spinning rooms.",
            tip: "Think of paring fruit with a knife—implies controlled trimming, not sudden total elimination."
          },
          {
            id: "a14",
            verb: "phase in",
            meaning: "To introduce a new policy, machine, or workflow gradually in planned stages rather than all at once.",
            satEquivalent: "implement incrementally",
            separable: true,
            example: "Railroad managers chose to phase in pneumatic brakes over five years so mechanics could retrain without halting service.",
            tip: "Opposite of 'phase out.' On the SAT, signals deliberate pacing to manage disruption or cost."
          },
          {
            id: "a15",
            verb: "give way to",
            meaning: "To be replaced or superseded by something newer, stronger, or more dominant.",
            satEquivalent: "yield to",
            separable: false,
            example: "Over two generations, dispersed cottage weaving gave way to centralized steam-powered mills along northern rivers.",
            tip: "Inseparable 3-word verb. Can describe structural succession ('handcraft gave way to mass production') or physical collapse."
          }
        ],
        story: {
          title: "The Pace of Mechanization",
          genre: "Economic History",
          paragraphs: [
            "Popular accounts of the Industrial Revolution often depict the power loom as a sudden lightning bolt that instantaneously {{a11|ushered in}} the modern factory age. Economic historian Clara Lindqvist argues that this compressed narrative obscures decades of uneasy coexistence. In early nineteenth-century Yorkshire, handloom workshops did not vanish overnight; instead, merchant-manufacturers cautiously {{a14|phased in}} mechanized weaving alongside skilled artisanal labor, wary of both heavy capital outlays and frequent mechanical breakdowns.",
            "When initial steam looms produced coarser cloth than master weavers could achieve by hand, several traditional firms {{a12|doubled down on}} specialty worsted fabrics, betting that luxury buyers across London and continental Europe would pay a premium for bespoke texture and tight weave. Only after precision metalworking lowered maintenance costs, stabilized shuttles, and improved thread tension did those firms begin to {{a13|pare back}} their handloom contracts.",
            "By the 1840s, decentralized domestic production had largely {{a15|given way to}} integrated mill towns—not because resistance was absent, nor because the first machines were flawless, but because incremental engineering steadily eroded the economic margin of handcraft."
          ]
        },
        questions: [
          {
            id: "a-d3-q1",
            skill: "words-in-context",
            prompt: "As used in the second paragraph, \"pare back\" most nearly means",
            choices: [
              "gradually reduce",
              "secretly renegotiate",
              "abruptly invalidate",
              "aggressively expand"
            ],
            correctIndex: 0,
            hint: "Notice the passage's overarching emphasis on gradual, incremental economic transitions.",
            explanation: "After mechanical improvements lowered costs, firms started to trim or 'gradually reduce' their handloom contracts rather than canceling them overnight.",
            trap: "Choice C ('abruptly invalidate') contradicts Lindqvist's central thesis that mechanization occurred incrementally, not suddenly."
          },
          {
            id: "a-d3-q2",
            skill: "comprehension",
            prompt: "According to the passage, why did some traditional Yorkshire firms focus more heavily on specialty worsted fabrics during the early adoption of steam looms?",
            choices: [
              "Government tariffs barred steam-powered mills from selling domestic textiles.",
              "Master weavers refused to work inside centralized northern mill towns.",
              "Early mechanized looms initially yielded lower-quality cloth than skilled handcraft.",
              "Precision metalworking made bespoke worsted cloth cheaper to produce than factory cloth."
            ],
            correctIndex: 2,
            hint: "Check the opening clause of the second paragraph.",
            explanation: "The passage explains that 'initial steam looms produced coarser cloth than master weavers could achieve by hand,' prompting traditional firms to double down on luxury specialty fabrics.",
            trap: "Choice D reverses the role of precision metalworking, which actually improved steam looms and undercut handcraft."
          },
          {
            id: "a-d3-q3",
            skill: "inference",
            prompt: "It can most reasonably be inferred from Lindqvist's analysis that technological transitions in industry",
            choices: [
              "succeed only when older craftsmen abandon their trade without resistance.",
              "often depend on secondary engineering refinements after an invention's initial debut.",
              "occur most rapidly when manufacturers ignore capital and maintenance expenses.",
              "always result in a permanent decline in the quality of consumer goods."
            ],
            correctIndex: 1,
            hint: "Look at what finally tipped the economic balance by the 1840s in the last two sentences.",
            explanation: "Lindqvist highlights that the shift accelerated only after 'precision metalworking lowered maintenance costs and improved thread tension'—showing that follow-on engineering refinements were decisive.",
            trap: "Choice A is directly contradicted by the phrase 'not because resistance was absent.'"
          },
          {
            id: "a-d3-q4",
            skill: "rhetoric",
            prompt: "The author uses the phrase \"a sudden lightning bolt\" in the first sentence primarily to",
            choices: [
              "emphasize the electrical hazards present in early nineteenth-century factories.",
              "praise the unprecedented speed with which Yorkshire merchants adopted steam power.",
              "illustrate how rapidly precision metalworking transformed artisanal workshops.",
              "characterize an oversimplified popular view that Lindqvist subsequently challenges."
            ],
            correctIndex: 3,
            hint: "Look at the contrast set up between the first sentence ('Popular accounts... often depict') and the second ('Clara Lindqvist argues...').",
            explanation: "The metaphor dramatizes the conventional misconception of instant mechanization so that Lindqvist's more nuanced, gradualist account stands out in contrast.",
            trap: "Choice A misinterprets a figurative expression ('lightning bolt') literally."
          }
        ]
      },
      {
        id: "a-d4",
        dayNumber: 4,
        title: "Public Health & Epidemiology",
        theme: "Public Health & Epidemiology",
        verbs: [
          {
            id: "a16",
            verb: "stave off",
            meaning: "To fend off, delay, or prevent an undesirable event, crisis, or threat from occurring.",
            satEquivalent: "avert",
            separable: true,
            example: "Rapid ring vaccination enabled regional clinics to stave off a wider metropolitan outbreak.",
            tip: "Literally derived from fending off a beast with a staff—implies active, urgent defensive effort."
          },
          {
            id: "a17",
            verb: "clamp down on",
            meaning: "To enforce strict controls or impose severe restrictions to stop an undesirable activity or trend.",
            satEquivalent: "suppress",
            separable: false,
            example: "Municipal inspectors clamped down on unlicensed poultry markets after wastewater surveillance detected avian flu.",
            tip: "Inseparable 3-word verb. Signals decisive, authoritative intervention—stronger than merely 'discourage.'"
          },
          {
            id: "a18",
            verb: "taper off",
            meaning: "To diminish, decline, or become less frequent gradually over time.",
            satEquivalent: "subside",
            separable: false,
            example: "Hospital admissions began to taper off three weeks after the booster campaign reached elderly care facilities.",
            tip: "In epidemiology and data passages, usually intransitive ('cases tapered off')—signals a gradual slope, not a sudden drop to zero."
          },
          {
            id: "a19",
            verb: "flare up",
            meaning: "To erupt suddenly or intensify again after a period of calm or dormancy.",
            satEquivalent: "resurge",
            separable: false,
            example: "Measles clusters can flare up within months whenever childhood immunization rates slip below herd-immunity thresholds.",
            tip: "Intransitive ('outbreaks flare up'). Notice the noun form 'flare-up' also appears in SAT science passages."
          },
          {
            id: "a20",
            verb: "bear down on",
            meaning: "To move rapidly and threateningly toward something, or to exert intense, concentrated pressure on a problem.",
            satEquivalent: "converge upon",
            separable: false,
            example: "As monsoon flooding bore down on coastal districts, epidemiologists pre-positioned oral rehydration supplies.",
            tip: "Inseparable 3-word verb. Check context: weather/crises 'bear down on' a region (threaten), while teams 'bear down on' a task (focus intensely)."
          }
        ],
        story: {
          title: "The Long Tail of Containment",
          genre: "Epidemiological Analysis",
          paragraphs: [
            "Public health campaigns are frequently judged by their opening weeks, when emergency measures are mobilized to {{a16|stave off}} hospital collapse. Yet field epidemiologist Dr. Nadia Benali contends that the most perilous phase of an epidemic arrives months later, just as daily case counts begin to {{a18|taper off}} and media attention migrates elsewhere. During the 2019 dengue response in three port provinces, authorities initially {{a17|clamped down on}} stagnant construction sites and distributed larvicide door to door, cutting acute hospital admissions by nearly sixty percent.",
            "That early success, however, quietly bred budgetary fatigue across municipal agencies. Seeing fewer emergency alerts, provincial councils redirected inspection crews to unrelated infrastructure projects just as unseasonably warm rains {{a20|bore down on}} densely populated lowlands. Within six weeks, localized transmission {{a19|flared up}} across peri-urban neighborhoods that health bulletins had recently declared low-risk. Benali's retrospective audit highlights an enduring paradox of preventive medicine: because successful containment renders a hazard invisible, maintaining vigilance during quiet intervals is often harder than rallying resources during an acute crisis."
          ]
        },
        questions: [
          {
            id: "a-d4-q1",
            skill: "words-in-context",
            prompt: "As used in the first paragraph, \"taper off\" most nearly means",
            choices: [
              "plateau indefinitely",
              "fluctuate erratically",
              "vanish instantaneously",
              "gradually decline"
            ],
            correctIndex: 3,
            hint: "Look at the contrast between the acute opening weeks and the later period when emergency alerts grew rarer.",
            explanation: "In epidemiological contexts, case counts 'taper off' when they 'gradually decline' over time, signaling easing—but not yet eliminated—transmission.",
            trap: "Choice C ('vanish instantaneously') misses the gradual nuance of 'taper' and contradicts the fact that transmission soon resurged."
          },
          {
            id: "a-d4-q2",
            skill: "comprehension",
            prompt: "According to the passage, what triggered the resurgence of dengue across peri-urban neighborhoods?",
            choices: [
              "Resistance of mosquito larvae to the door-to-door larvicide program",
              "The reassignment of inspection teams shortly before warm seasonal rains arrived",
              "A failure of initial containment efforts to reduce acute hospital admissions",
              "Opposition from construction firms to municipal inspections"
            ],
            correctIndex: 1,
            hint: "Trace the exact sequence of events in the first three sentences of the second paragraph.",
            explanation: "Provincial councils redirected inspection crews elsewhere due to budgetary fatigue just before unseasonably warm rains hit the lowlands, allowing transmission to flare up.",
            trap: "Choice A introduces a plausible real-world biological cause (larvicide resistance) that is never mentioned in the passage."
          },
          {
            id: "a-d4-q3",
            skill: "inference",
            prompt: "Which policy recommendation would Dr. Nadia Benali most likely support based on her retrospective audit?",
            choices: [
              "Suspending public health funding as soon as hospital admissions drop by half",
              "Relying exclusively on emergency hospital expansion rather than vector control",
              "Structuring multi-season surveillance budgets that remain protected even when case numbers fall",
              "Declaring low-risk neighborhoods permanently exempt from municipal inspections"
            ],
            correctIndex: 2,
            hint: "Connect Benali's diagnosis of the 'paradox of preventive medicine' to how funding should be structured.",
            explanation: "Because Benali identifies premature resource diversion during quiet intervals as the primary vulnerability, she would support funding mechanisms that sustain surveillance even when metrics improve.",
            trap: "Choice A describes the exact mistake ('budgetary fatigue') that led to the resurgence."
          },
          {
            id: "a-d4-q4",
            skill: "rhetoric",
            prompt: "How does the second paragraph function in relation to the claim introduced in the first paragraph?",
            choices: [
              "It supplies a concrete case study that illustrates why declining infection rates can paradoxically invite renewed danger.",
              "It undermines Dr. Benali's argument by showing that weather alone determines outbreak severity.",
              "It shifts blame from provincial councils to hospital administrators during the 2019 response.",
              "It compares dengue containment strategies favorably with those used for respiratory epidemics."
            ],
            correctIndex: 0,
            hint: "Read the second sentence of paragraph 1 ('the most perilous phase...') alongside the concluding paradox of paragraph 2.",
            explanation: "Paragraph 1 presents Benali's thesis that the tapering phase is uniquely perilous; paragraph 2 completes the 2019 dengue example to show how early success triggered complacency and resurgence.",
            trap: "Choice B overstates the role of weather; the passage presents warm rains as interacting with the premature withdrawal of inspectors, not refuting Benali."
          }
        ]
      },
      {
        id: "a-d5",
        dayNumber: 5,
        title: "Literary Criticism & Modernism",
        theme: "Literary Criticism & Modernism",
        verbs: [
          {
            id: "a21",
            verb: "conjure up",
            meaning: "To evoke a vivid image, memory, emotion, or atmosphere in the mind of a reader or listener.",
            satEquivalent: "evoke",
            separable: true,
            example: "With a single detail of rain-streaked tram glass, the novelist conjures up the quiet alienation of postwar Vienna.",
            tip: "Common in SAT humanities passages discussing imagery, sensory detail, or nostalgic association."
          },
          {
            id: "a22",
            verb: "dwell on",
            meaning: "To linger over, emphasize, or think and speak about a subject at considerable length.",
            satEquivalent: "belabor",
            separable: false,
            example: "Unlike Victorian moralists who dwelled on overt social scandals, modernist writers often hid emotional fractures in mundane dialogue.",
            tip: "Inseparable ('dwell on the past'). Can be neutral (linger attentively) or mildly critical (fixate excessively)."
          },
          {
            id: "a23",
            verb: "flesh out",
            meaning: "To develop an outline, character, or argument by adding concrete details, nuance, and substance.",
            satEquivalent: "elaborate",
            separable: true,
            example: "Marginal notes in the manuscript reveal how Woolf fleshed out minor characters across three successive drafts.",
            tip: "Do not confuse with 'flush out' (drive into the open). 'Flesh out' always means adding substance to a skeleton or draft."
          },
          {
            id: "a24",
            verb: "tease out",
            meaning: "To carefully extract subtle meanings, distinctions, or implications from complex or tangled material.",
            satEquivalent: "extricate",
            separable: true,
            example: "Close textual analysis allowed the critic to tease out ironic undertones masked by the narrator's polite diction.",
            tip: "Picture untangling fine threads—always implies patience, delicacy, and analytical precision."
          },
          {
            id: "a25",
            verb: "wrestle with",
            meaning: "To struggle earnestly and intellectually with a difficult question, contradiction, or artistic challenge.",
            satEquivalent: "grapple with",
            separable: false,
            example: "Early twentieth-century poets wrestled with how to capture fragmented urban consciousness without sacrificing formal rhythm.",
            tip: "Inseparable ('wrestle with ambiguity'). Signals serious, sustained engagement rather than casual doubt."
          }
        ],
        story: {
          title: "The Architecture of Silence",
          genre: "Literary Criticism",
          paragraphs: [
            "Readers approaching early modernist short fiction for the first time often mistake brevity for simplicity. In a ten-page story by Katherine Mansfield or Anton Chekhov, sparse domestic objects—a half-peeled orange, an unanswered telegram—can {{a21|conjure up}} decades of unspoken resentment and quiet disappointment. Rather than {{a22|dwell on}} melodramatic plot twists or explicit moral commentary, these authors trusted strategic omission to carry psychological weight, asking the audience to supply the unspoken connective tissue.",
            "Literary scholar David K. Okafor observes that this celebrated restraint emerged from strenuous revision rather than spontaneous minimalism. Early notebook drafts preserved in university archives show modernist writers carefully {{a23|fleshing out}} biographical backstories and family disputes only to excise them in final proofs, retaining just enough cadence and conversational pause for attentive readers to {{a24|tease out}} a character's hidden motives.",
            "Beneath the cool, understated surfaces of these narratives, authors continuously {{a25|wrestled with}} a distinctly modern dilemma: how language, itself inherently linear and orderly, could faithfully render the fractured, contradictory texture of inner thought."
          ]
        },
        questions: [
          {
            id: "a-d5-q1",
            skill: "words-in-context",
            prompt: "As used in the second paragraph, \"tease out\" most nearly means",
            choices: [
              "mock playfully",
              "carefully discern",
              "arbitrarily invent",
              "abruptly discard"
            ],
            correctIndex: 1,
            hint: "Think about what attentive readers do when an author leaves subtle clues ('just enough cadence') to hidden motives.",
            explanation: "Here, 'tease out' means to 'carefully discern' or extract subtle psychological motives from restrained textual cues.",
            trap: "Choice A falls for the literal everyday meaning of 'tease' (to make fun of), which clashes with the analytical context."
          },
          {
            id: "a-d5-q2",
            skill: "comprehension",
            prompt: "According to David K. Okafor, what do early notebook drafts of modernist stories demonstrate?",
            choices: [
              "Modernist brevity was often achieved by developing detailed backstories and later cutting them.",
              "Writers like Mansfield and Chekhov drafted their stories in a single unedited sitting.",
              "Editors forced modernist authors to remove melodramatic plot twists against their will.",
              "Modernist writers abandoned character psychology in favor of cataloging domestic objects."
            ],
            correctIndex: 0,
            hint: "Look closely at the first two sentences of the second paragraph.",
            explanation: "Okafor notes that minimalist restraint came from 'strenuous revision': authors first fleshed out biographical backstories in notebooks and then excised them in final proofs.",
            trap: "Choice B directly contradicts the passage's statement that restraint emerged 'rather than spontaneous minimalism.'"
          },
          {
            id: "a-d5-q3",
            skill: "inference",
            prompt: "Based on the passage, why might a modernist writer view linear language as a challenge?",
            choices: [
              "Readers in the early twentieth century preferred lengthy Victorian plot summaries.",
              "Domestic objects rarely hold consistent symbolic meanings across cultures.",
              "Structured, sequential prose stands in tension with the fragmented nature of human consciousness.",
              "Revising notebook drafts typically obscures a narrator's intended moral lesson."
            ],
            correctIndex: 2,
            hint: "Examine the final clause after the colon at the very end of the passage.",
            explanation: "The passage explicitly defines the dilemma as how language—'itself inherently linear and orderly'—can faithfully represent 'the fractured, contradictory texture of inner thought.'",
            trap: "Choice D misinterprets modernist fiction as aiming to deliver an 'intended moral lesson,' which paragraph 1 says these writers avoided."
          },
          {
            id: "a-d5-q4",
            skill: "rhetoric",
            prompt: "Why does the author mention \"a half-peeled orange, an unanswered telegram\" in the first paragraph?",
            choices: [
              "To argue that modernist stories lacked coherent settings or realistic dialogue",
              "To show that Mansfield and Chekhov borrowed identical symbols from one another",
              "To criticize modernist authors for overexplaining trivial household routines",
              "To exemplify how understated concrete details can evoke deep emotional history"
            ],
            correctIndex: 3,
            hint: "Look at what those two examples immediately illustrate in the sentence where they appear.",
            explanation: "The two sparse objects serve as concrete examples of how minimalist details can 'conjure up decades of unspoken resentment' without overt exposition.",
            trap: "Choice B wrongly assumes both authors literally used those exact two objects as shared motifs rather than illustrative examples."
          }
        ]
      },
      {
        id: "a-d6",
        dayNumber: 6,
        title: "Monetary Policy & Inflation",
        theme: "Monetary Policy & Inflation",
        verbs: [
          {
            id: "a26",
            verb: "siphon off",
            meaning: "To draw away or divert funds, demand, or resources gradually from one system or sector into another.",
            satEquivalent: "divert",
            separable: true,
            example: "Higher yields on government treasuries began to siphon off deposits from smaller regional banks.",
            tip: "Picture liquid flowing through a tube from one tank to another—implies steady drainage, sometimes unwanted."
          },
          {
            id: "a27",
            verb: "prop up",
            meaning: "To artificially support or sustain a failing institution, price, or system to prevent collapse.",
            satEquivalent: "bolster",
            separable: true,
            example: "Central bank bond purchases helped prop up credit markets during the liquidity freeze, though critics warned of dependency.",
            tip: "Often carries a subtle implication of fragility—something being 'propped up' might falter once external support ends."
          },
          {
            id: "a28",
            verb: "rein in",
            meaning: "To restrain, curb, or bring an accelerating force (such as inflation or spending) back under control.",
            satEquivalent: "curb",
            separable: true,
            example: "Policymakers raised benchmark interest rates three times in six months to rein in surging consumer prices.",
            tip: "Spelling alert: 'rein in' (like horse reins), NEVER 'reign in' (a monarch's rule). Frequently tested in SAT writing contexts."
          },
          {
            id: "a29",
            verb: "pan out",
            meaning: "To turn out successfully or unfold as projected over time.",
            satEquivalent: "materialize",
            separable: false,
            example: "Optimistic forecasts of an immediate supply-chain rebound did not pan out, forcing factories to revise production schedules.",
            tip: "Intransitive ('the strategy panned out'). Derived from panning for gold—very frequently used in the negative ('failed to pan out')."
          },
          {
            id: "a30",
            verb: "reckon with",
            meaning: "To confront, account for, or deal seriously with a formidable problem or unavoidable consequence.",
            satEquivalent: "contend with",
            separable: false,
            example: "Even after inflation cools, heavily indebted municipalities must reckon with higher refinancing costs for years.",
            tip: "Inseparable ('reckon with the fallout'). Stronger than 'consider'—implies the obstacle cannot simply be ignored."
          }
        ],
        story: {
          title: "The Lag of Tight Money",
          genre: "Macroeconomic Review",
          paragraphs: [
            "When central banks raise interest rates to {{a28|rein in}} persistent inflation, their policy tools act with frustrating imprecision and unpredictable delays. Higher borrowing costs are meant to cool overheated consumer demand without tipping the wider economy into recession—a delicate outcome economists dub a 'soft landing.' Yet as macroeconomist Priya Subramanian explains, tighter monetary policy rarely distributes its pressure evenly across industries. Steeply rising yields on sovereign bonds can {{a26|siphon off}} liquidity from regional lenders, tightening working credit for small manufacturers long before service-sector prices meaningfully slow.",
            "During the inflation surge of the early 1980s, several European governments tried to shield vulnerable industrial corridors through targeted credit subsidies designed to {{a27|prop up}} domestic employment. Those dual-track remedies rarely {{a29|panned out}} as planned: fiscal support partially offset the central bank's restraint, prolonging price pressures and forcing benchmark rates to stay elevated even longer. Ultimately, policymakers had to {{a30|reckon with}} an unavoidable trade-off—monetary tightening can restore price stability, but attempts to insulate every sector simultaneously often extend the very adjustment they hope to soften."
          ]
        },
        questions: [
          {
            id: "a-d6-q1",
            skill: "words-in-context",
            prompt: "As used in the first paragraph, \"siphon off\" most nearly means",
            choices: [
              "guarantee permanently for",
              "audit independently within",
              "gradually drain away from",
              "distribute equitably across"
            ],
            correctIndex: 2,
            hint: "Follow the causal chain: higher yields on sovereign bonds reduce the liquidity left inside regional lenders.",
            explanation: "Investors moving money into higher-yielding sovereign bonds 'gradually drain away' liquidity from regional banks, leaving less credit for small manufacturers.",
            trap: "Choice D ('distribute equitably') contradicts the preceding sentence, which says tight policy 'rarely distributes its pressure evenly.'"
          },
          {
            id: "a-d6-q2",
            skill: "comprehension",
            prompt: "According to the passage, why did the targeted credit subsidies used by several European governments in the early 1980s undermine their broader goal?",
            choices: [
              "They immediately eliminated regional lenders across Europe.",
              "They caused sovereign bond yields to fall below zero.",
              "They prevented service-sector firms from hiring domestic workers.",
              "They counteracted monetary restraint and kept inflation—and interest rates—elevated longer."
            ],
            correctIndex: 3,
            hint: "Read the clause after the colon in the second sentence of the second paragraph.",
            explanation: "The passage states that 'fiscal support partially offset the central bank's restraint, prolonging price pressures and forcing rates to stay elevated even longer.'",
            trap: "Choice A exaggerates a general mechanism described in paragraph 1 into a specific historical outcome never claimed for 1980s Europe."
          },
          {
            id: "a-d6-q3",
            skill: "inference",
            prompt: "Which conclusion about central bank rate hikes is best supported by Priya Subramanian's observation?",
            choices: [
              "Credit-dependent small producers may experience economic strain before headline inflation indicators fully respond.",
              "Service-sector prices are completely immune to changes in benchmark interest rates.",
              "A soft landing is impossible unless governments simultaneously expand credit subsidies.",
              "Regional lenders benefit more from rising sovereign bond yields than national treasuries do."
            ],
            correctIndex: 0,
            hint: "Look closely at the timing contrast in the final sentence of paragraph 1 ('long before service-sector prices meaningfully slow').",
            explanation: "Subramanian notes that higher yields tighten credit for small manufacturers 'long before service-sector prices meaningfully slow,' supporting the inference that small producers feel the squeeze earlier.",
            trap: "Choice B uses absolute language ('completely immune') where the passage only says service prices slow later."
          },
          {
            id: "a-d6-q4",
            skill: "rhetoric",
            prompt: "How does the second paragraph contribute to the passage's central discussion?",
            choices: [
              "It refutes Subramanian's claim that monetary policy affects sectors unevenly.",
              "It uses a historical episode to show why trying to neutralize the uneven side effects of tightening can backfire.",
              "It proposes a new fiscal formula for achieving an effortless soft landing.",
              "It shifts from analyzing inflation to arguing against all forms of government employment."
            ],
            correctIndex: 1,
            hint: "Connect the uneven pain introduced in paragraph 1 with the 1980s governments' attempt to shield vulnerable sectors in paragraph 2.",
            explanation: "After paragraph 1 explains why tightening hits sectors unevenly, paragraph 2 offers the 1980s European experience to illustrate the trade-off: shielding sectors with subsidies blunts monetary restraint and prolongs adjustment.",
            trap: "Choice A misreads paragraph 2 as contradicting Subramanian, when it actually extends her insight into policy trade-offs."
          }
        ]
      },
      {
        id: "a-d7",
        dayNumber: 7,
        title: "Diplomatic Treaty Negotiations",
        theme: "Diplomatic Treaty Negotiations",
        verbs: [
          {
            id: "a31",
            verb: "hash out",
            meaning: "To discuss a complex or contentious issue thoroughly until details and disagreements are clarified.",
            satEquivalent: "deliberate",
            separable: true,
            example: "Technical envoys spent four days in Geneva hashing out verification protocols before ministers joined the plenary session.",
            tip: "Emphasizes frank, sometimes messy back-and-forth discussion needed to sort out competing positions."
          },
          {
            id: "a32",
            verb: "hammer out",
            meaning: "To forge a formal agreement, compromise, or plan through strenuous, persistent negotiation.",
            satEquivalent: "forge",
            separable: true,
            example: "After marathon midnight sessions, coastal states finally hammered out a binding treaty on deep-sea mineral rights.",
            tip: "Subtle distinction from 'hash out': you 'hash out' disagreements or details, and 'hammer out' a finished deal or accord."
          },
          {
            id: "a33",
            verb: "mete out",
            meaning: "To dispense or administer punishment, justice, or penalties in measured, official proportion.",
            satEquivalent: "dispense",
            separable: true,
            example: "The trade tribunal was empowered to mete out graduated tariffs against signatories that breached export quotas.",
            tip: "Formal and literary—almost always paired with penalties, sanctions, or justice, never casual gifts."
          },
          {
            id: "a34",
            verb: "smooth over",
            meaning: "To ease tensions, calm a dispute, or make an awkward disagreement appear less serious.",
            satEquivalent: "mollify",
            separable: true,
            example: "A carefully worded joint communiqué helped smooth over diplomatic friction caused by the leaked briefing memo.",
            tip: "Can be genuinely conciliatory or slightly superficial (calming the surface without fully resolving the root cause)."
          },
          {
            id: "a35",
            verb: "walk back",
            meaning: "To retract, soften, or qualify an earlier public claim, commitment, or policy stance.",
            satEquivalent: "retract",
            separable: true,
            example: "Facing sharp domestic criticism, the foreign ministry swiftly walked back its ambassador's remarks on border concessions.",
            tip: "Very common in contemporary political and journalistic prose—implies careful retreat from an overcommitted statement."
          }
        ],
        story: {
          title: "The Fragile Grammar of Accords",
          genre: "Diplomatic History",
          paragraphs: [
            "International treaties rarely emerge from sudden moments of goodwill; they are assembled clause by clause in windowless conference rooms where technical language carries immense political weight. During the 1994 River Basin Summit, delegations from five riparian nations spent eleven months {{a31|hashing out}} conflicting hydrological measurements before they could even begin to {{a32|hammer out}} a binding water-sharing accord. Upstream states insisted on sovereign control over hydroelectric reservoirs, while downstream provinces demanded an independent commission authorized to {{a33|mete out}} binding financial penalties for unannounced seasonal diversions.",
            "When a senior upstream envoy publicly dismissed international arbitration as 'an infringement on national dignity,' the talks nearly collapsed overnight. Neutral mediators spent forty-eight hours working behind closed doors to {{a34|smooth over}} the diplomatic rupture, crafting a face-saving clarification that allowed the envoy's capital to {{a35|walk back}} the remark without conceding defeat. Diplomatic historian Elena Kovács notes that such carefully choreographed retreats are not signs of weakness; rather, strategic ambiguity is often the indispensable scaffolding that lets rival governments sign a durable treaty while preserving domestic credibility."
          ]
        },
        questions: [
          {
            id: "a-d7-q1",
            skill: "words-in-context",
            prompt: "As used in the first paragraph, \"mete out\" most nearly means",
            choices: [
              "officially impose",
              "secretly negotiate",
              "indefinitely postpone",
              "voluntarily waive"
            ],
            correctIndex: 0,
            hint: "Look at the direct object of the verb: 'binding financial penalties for unannounced diversions.'",
            explanation: "Downstream provinces wanted an independent commission with the authority to 'officially impose' (administer or dispense) financial penalties.",
            trap: "Choice B conflates 'mete out' with the negotiation verbs ('hash out' / 'hammer out') earlier in the paragraph."
          },
          {
            id: "a-d7-q2",
            skill: "comprehension",
            prompt: "According to the passage, what issue divided upstream states and downstream provinces during the 1994 River Basin Summit?",
            choices: [
              "Whether neutral mediators should be allowed to attend plenary sessions",
              "Whether reservoir management should remain under national sovereignty or face enforceable independent oversight",
              "Whether hydrological measurements from 1994 were scientifically superior to earlier surveys",
              "Whether hydroelectric dams should be dismantled to restore river ecosystems"
            ],
            correctIndex: 1,
            hint: "Re-read the final sentence of the first paragraph to compare the two sides' demands.",
            explanation: "Upstream states insisted on sovereign control over reservoirs, whereas downstream provinces demanded an independent commission empowered to impose binding financial penalties.",
            trap: "Choice D introduces environmental dam removal, which is never mentioned in the text."
          },
          {
            id: "a-d7-q3",
            skill: "inference",
            prompt: "Based on Elena Kovács's observation, why did the mediators' face-saving clarification help keep the treaty talks alive?",
            choices: [
              "It compelled the upstream government to publicly admit its envoy had lied.",
              "It eliminated all disagreements over hydroelectric reservoirs.",
              "It enabled a government to retreat from an inflammatory stance without losing political standing at home.",
              "It shifted legal enforcement from financial penalties to voluntary goodwill."
            ],
            correctIndex: 2,
            hint: "Connect the 'face-saving clarification' in the second sentence of paragraph 2 with Kovács's point about 'domestic credibility.'",
            explanation: "Kovács emphasizes that choreographed retreats and strategic ambiguity allow governments to step back from rigid rhetoric while preserving credibility with domestic audiences.",
            trap: "Choice A directly contradicts the passage's description of the move as 'face-saving' and done 'without conceding defeat.'"
          },
          {
            id: "a-d7-q4",
            skill: "rhetoric",
            prompt: "Which choice best describes the overall structure of the passage?",
            choices: [
              "It contrasts two failed treaties to argue that international arbitration is ineffective.",
              "It summarizes a scientific debate over hydrological data before proposing a legal reform.",
              "It defends a controversial envoy by proving his remarks were mistranslated by mediators.",
              "It traces a specific diplomatic crisis within treaty negotiations and draws a broader principle about diplomatic language."
            ],
            correctIndex: 3,
            hint: "Notice how the passage moves from the 1994 summit's structural tensions and crisis to Kovács's general conclusion.",
            explanation: "The passage opens with the arduous process of the 1994 summit, recounts the crisis triggered by the envoy's remark and its mediated resolution, and closes with Kovács's broader insight on strategic ambiguity.",
            trap: "Choice A falsely describes the 1994 summit as a failure when the passage shows how mediators prevented collapse."
          }
        ]
      },
      {
        id: "a-d8",
        dayNumber: 8,
        title: "Astrophysics & Exoplanets",
        theme: "Astrophysics & Exoplanets",
        verbs: [
          {
            id: "a36",
            verb: "home in on",
            meaning: "To narrow one's focus and converge precisely on a specific target, signal, or explanation.",
            satEquivalent: "pinpoint",
            separable: false,
            example: "Using infrared spectroscopy, astronomers homed in on atmospheric carbon dioxide signatures around a distant gas giant.",
            tip: "Standard usage is 'home in on' (like a homing pigeon), not 'hone in on' ('hone' means sharpen)."
          },
          {
            id: "a37",
            verb: "crop up",
            meaning: "To appear or arise unexpectedly, often repeatedly across different contexts or datasets.",
            satEquivalent: "emerge",
            separable: false,
            example: "Unexplained brightness dips kept cropping up in the Kepler telemetry long after obvious instrument glitches were removed.",
            tip: "Intransitive ('anomalies crop up'). Signals an unpredicted occurrence that demands attention."
          },
          {
            id: "a38",
            verb: "hold up",
            meaning: "To withstand rigorous scrutiny, testing, or competing evidence without collapsing.",
            satEquivalent: "endure",
            separable: false,
            example: "Initial claims of phosphine in Venus's upper clouds failed to hold up once independent teams reprocessed the calibration data.",
            tip: "Polysemous verb! In SAT science passages, 'hold up' almost always means 'remain valid under scrutiny' (not 'delay' or 'rob')."
          },
          {
            id: "a39",
            verb: "latch onto",
            meaning: "To seize eagerly upon an idea, clue, or hypothesis—sometimes with enthusiasm that outpaces the evidence.",
            satEquivalent: "fixate upon",
            separable: false,
            example: "Enthusiastic commentators quickly latched onto the faint oxygen reading as proof of extraterrestrial life before abiotic explanations were ruled out.",
            tip: "Inseparable ('latch onto a theory'). Frequently carries a cautious or mildly critical note in scientific writing."
          },
          {
            id: "a40",
            verb: "shake up",
            meaning: "To disrupt established assumptions, hierarchies, or consensus models in a dramatic way.",
            satEquivalent: "upend",
            separable: true,
            example: "The discovery of Jupiter-sized planets orbiting scorching close to their stars shook up classical theories of planetary formation.",
            tip: "Separable ('shake the paradigm up'). Signals a major reassessment rather than a minor tweak."
          }
        ],
        story: {
          title: "Worlds Out of Place",
          genre: "Astrophysics Feature",
          paragraphs: [
            "For centuries, astronomers assumed that our own solar system—small rocky planets hugging the Sun, massive gas giants orbiting far beyond the frost line—represented a universal blueprint for planetary formation. That tidy model was abruptly {{a40|shaken up}} in 1995 with the discovery of 51 Pegasi b, a Jupiter-mass world whipping around its host star every four days. As dedicated space telescopes surveyed thousands more nearby stars, similar orbital misfits kept {{a37|cropping up}}, alongside a puzzling class of intermediate 'sub-Neptunes' completely absent from our celestial neighborhood.",
            "To explain how giant planets could endure so close to intense stellar radiation, theorists initially {{a39|latched onto}} a single orderly mechanism: slow inward migration through a protoplanetary gas disk. Yet as high-resolution ground spectrographs {{a36|homed in on}} the sharply tilted, eccentric orbits of dozens of 'hot Jupiters,' that tidy single-track explanation struggled to {{a38|hold up}}. Planet formation now looks less like a rigid assembly line than a chaotic billiard table, where gravitational scattering and disk migration both sculpt planetary architectures in ways our calm solar system barely hints at."
          ]
        },
        questions: [
          {
            id: "a-d8-q1",
            skill: "words-in-context",
            prompt: "As used in the second paragraph, \"hold up\" most nearly means",
            choices: [
              "delay observation",
              "elevate visibly",
              "support financially",
              "remain valid under scrutiny"
            ],
            correctIndex: 3,
            hint: "Look at the contrast between the initial 'single-track explanation' and the new spectrograph evidence showing tilted, eccentric orbits.",
            explanation: "When new observations revealed tilted, eccentric orbits, the single-mechanism migration hypothesis could no longer 'remain valid under scrutiny.'",
            trap: "Choice A ('delay observation') reflects a different everyday sense of 'hold up' ('traffic held us up') that does not fit evaluating a theory."
          },
          {
            id: "a-d8-q2",
            skill: "comprehension",
            prompt: "According to the passage, what did high-resolution spectrographs reveal that challenged the early explanation for 'hot Jupiters'?",
            choices: [
              "Most hot Jupiters are actually small rocky planets misclassified by earlier telescopes.",
              "51 Pegasi b orbits much farther from its host star than astronomers originally calculated.",
              "Many hot Jupiters follow tilted, non-circular paths inconsistent with smooth disk migration alone.",
              "Protoplanetary gas disks disappear too quickly to form sub-Neptunes."
            ],
            correctIndex: 2,
            hint: "Re-read the second sentence of the second paragraph carefully.",
            explanation: "High-resolution spectrographs homed in on 'the tilted, eccentric orbits of dozens of hot Jupiters,' which undermined the assumption that slow inward disk migration alone explained them.",
            trap: "Choice D invents a claim about protoplanetary disk lifetimes that never appears in the passage."
          },
          {
            id: "a-d8-q3",
            skill: "inference",
            prompt: "What does the passage imply about using Earth's solar system as a model for understanding planetary systems across the galaxy?",
            choices: [
              "It provides accurate predictions for the orbital tilt of every gas giant.",
              "It reflects only one relatively orderly outcome among far more diverse formation pathways.",
              "It proves that gravitational scattering never occurred in our solar system's early history.",
              "It was abandoned solely because our solar system lacks a frost line."
            ],
            correctIndex: 1,
            hint: "Look at how the first sentence ('universal blueprint') contrasts with the final clause ('in ways our calm solar system barely hints at').",
            explanation: "The passage shows that our solar system lacks common planet types like sub-Neptunes and hot Jupiters, implying it is a relatively calm subset of a much broader, more chaotic range of possibilities.",
            trap: "Choice C uses extreme language ('never occurred') that goes beyond the passage's characterization of our solar system as 'calm.'"
          },
          {
            id: "a-d8-q4",
            skill: "rhetoric",
            prompt: "The author contrasts \"a rigid assembly line\" with \"a chaotic billiard table\" in the final sentence primarily to",
            choices: [
              "illustrate a conceptual shift from deterministic, uniform planet formation to dynamic, multi-mechanism interactions.",
              "argue that planetary astronomy relies too heavily on imprecise everyday analogies.",
              "dismiss disk migration as completely irrelevant to modern astrophysics.",
              "suggest that exoplanet orbits cannot be measured reliably with current spectrographs."
            ],
            correctIndex: 0,
            hint: "Notice how the closing metaphor summarizes the shift from a single-track model to both gravitational scattering and disk migration.",
            explanation: "The vivid contrast captures the field's evolution away from a single predictable template ('assembly line') toward dynamic collisions and multiple interacting forces ('billiard table').",
            trap: "Choice C misreads the sentence, which explicitly states that 'gravitational scattering and disk migration both sculpt planetary architectures.'"
          }
        ]
      },
      {
        id: "a-d9",
        dayNumber: 9,
        title: "Environmental Policy & Commons",
        theme: "Environmental Policy & Commons",
        verbs: [
          {
            id: "a41",
            verb: "chafe at",
            meaning: "To feel irritated, impatient, or resentful under a restriction, rule, or supervisory constraint.",
            satEquivalent: "bristle at",
            separable: false,
            example: "Commercial fleets initially chafed at satellite tracking mandates before realizing the data curbed illegal poaching.",
            tip: "Inseparable ('chafe at regulations'). Derived from skin rubbing against a tight collar—captures friction and resentment."
          },
          {
            id: "a42",
            verb: "push back on",
            meaning: "To resist, challenge, or object actively to a proposal, demand, or narrative.",
            satEquivalent: "contest",
            separable: false,
            example: "Coastal cooperatives pushed back on blanket fishing bans, proposing seasonal spawning closures instead.",
            tip: "Inseparable 3-word verb. Often pairs with 'against' or 'on'—implies active counterargument, not passive grumbling."
          },
          {
            id: "a43",
            verb: "crack down on",
            meaning: "To take harsh, decisive enforcement action against illegal or unauthorized practices.",
            satEquivalent: "penalize rigorously",
            separable: false,
            example: "Forestry wardens cracked down on unlicensed logging roads after aerial imagery exposed widespread encroachment.",
            tip: "Inseparable 3-word verb. Similar to 'clamp down on,' especially associated with policing rule-breakers."
          },
          {
            id: "a44",
            verb: "run counter to",
            meaning: "To oppose, contradict, or work directly against a prevailing belief, incentive, or expectation.",
            satEquivalent: "contradict",
            separable: false,
            example: "The cooperative's long-term catch stability ran counter to classic economic predictions of inevitable overharvesting.",
            tip: "Inseparable 3-word phrase—a gold-standard SAT transition phrase signaling a surprising contrast or paradox."
          },
          {
            id: "a45",
            verb: "bank on",
            meaning: "To rely confidently on or count on a particular outcome, often as the foundation of a plan.",
            satEquivalent: "rely upon",
            separable: false,
            example: "Environmental regulators warned that cities cannot bank on voluntary water conservation alone during multi-year droughts.",
            tip: "Inseparable ('bank on compliance'). Frequently appears in cautionary contexts showing a risky assumption."
          }
        ],
        story: {
          title: "Governing the Shared Aquifer",
          genre: "Environmental Policy Brief",
          paragraphs: [
            "For decades, resource economists warned that shared groundwater basins were doomed to gradual exhaustion unless central ministries either privatized pumping rights or {{a43|cracked down on}} farmers through strict top-down quotas. Yet longitudinal field studies by political economist Elinor Ostrom and her successors have documented community-managed aquifers whose resilience {{a44|runs counter to}} that stark binary. In Spain's Eastern La Mancha basin, irrigators initially {{a41|chafed at}} external metering rules imposed from Madrid, viewing distant inspectors as indifferent to local soil conditions and seasonal crop realities.",
            "Rather than simply comply or covertly evade the rules, local water boards {{a42|pushed back on}} rigid state schedules and negotiated a co-management charter combining satellite remote-sensing audits with peer-elected oversight panels. Crucially, the charter did not {{a45|bank on}} abstract altruism: growers who exceeded seasonal allocations faced graduated fines and temporary pump shutoffs enforced by neighbors who depended on the same water table. The basin's stabilization suggests that durable conservation succeeds best when local legitimacy reinforces, rather than replaces, verifiable enforcement."
          ]
        },
        questions: [
          {
            id: "a-d9-q1",
            skill: "words-in-context",
            prompt: "As used in the first paragraph, \"chafed at\" most nearly means",
            choices: [
              "enthusiastically endorsed",
              "resented and felt constrained by",
              "legally drafted",
              "quietly profited from"
            ],
            correctIndex: 1,
            hint: "Check the reason given right after the verb: 'viewing distant inspectors as indifferent to seasonal crop realities.'",
            explanation: "Irrigators resented the top-down metering rules from Madrid—'resented and felt constrained by' accurately captures the irritation and friction of 'chafed at.'",
            trap: "Choice D invents an economic benefit that contradicts the irrigators' hostility toward distant oversight."
          },
          {
            id: "a-d9-q2",
            skill: "comprehension",
            prompt: "According to the passage, how did the Eastern La Mancha co-management charter ensure compliance with water allocations?",
            choices: [
              "By abolishing remote-sensing audits in favor of private water markets",
              "By transferring all inspection duties permanently back to Madrid ministries",
              "By relying solely on voluntary pledges of altruism among neighboring farmers",
              "By pairing objective remote monitoring with peer-enforced fines and pump shutoffs"
            ],
            correctIndex: 3,
            hint: "Read the first two sentences of the second paragraph together.",
            explanation: "The charter combined remote-sensing audits and peer-elected oversight panels with graduated fines and temporary pump shutoffs for violators.",
            trap: "Choice C directly contradicts the explicit statement that the charter 'did not bank on abstract altruism.'"
          },
          {
            id: "a-d9-q3",
            skill: "inference",
            prompt: "Based on the passage, what flaw in traditional resource-economics theory do the studies by Ostrom and her successors expose?",
            choices: [
              "Traditional theory underestimated the ability of remote-sensing satellites to measure irrigation.",
              "Traditional theory mistakenly assumed farmers have no interest in crop yields.",
              "Traditional theory overlooked viable self-governing institutions that fall outside pure privatization or centralized state command.",
              "Traditional theory failed to recognize that groundwater basins naturally replenish faster than farmers can pump."
            ],
            correctIndex: 2,
            hint: "Look at the 'stark binary' set up in the opening sentence and what runs counter to it.",
            explanation: "Traditional economists presented only two options—privatization or top-down central quotas—whereas Ostrom's studies show durable community co-management works outside that binary.",
            trap: "Choice D introduces a hydrological claim about natural replenishment rates that is completely absent from the text."
          },
          {
            id: "a-d9-q4",
            skill: "rhetoric",
            prompt: "What is the primary purpose of the sentence beginning \"Crucially, the charter did not bank on abstract altruism\" in the second paragraph?",
            choices: [
              "To preempt the objection that community-led conservation succeeds merely because participants are unusually selfless",
              "To argue that peer-elected panels are harsher and less fair than central ministries",
              "To show that irrigators in Eastern La Mancha ultimately abandoned their co-management agreement",
              "To contrast Spanish agricultural customs with those of other European countries"
            ],
            correctIndex: 0,
            hint: "Think about what a skeptical reader might assume about 'community-managed' conservation, and how that sentence answers it.",
            explanation: "By clarifying that concrete penalties and monitoring back up peer oversight, the sentence anticipates and counters the assumption that local governance relies naively on goodwill alone.",
            trap: "Choice B misreads graduated fines as evidence of unfairness rather than as necessary verifiable enforcement."
          }
        ]
      },
      {
        id: "a-d10",
        dayNumber: 10,
        title: "Cognitive Science & Memory",
        theme: "Cognitive Science & Memory",
        verbs: [
          {
            id: "a46",
            verb: "drum up",
            meaning: "To generate, rally, or solicit support, interest, or funding through active promotional effort.",
            satEquivalent: "garner",
            separable: true,
            example: "Neuroscientists sought to drum up institutional backing for a decade-long replication study of eyewitness recall.",
            tip: "Separable ('drum enthusiasm up'). Implies proactive persuasion—sometimes neutral, sometimes hinting at hype."
          },
          {
            id: "a47",
            verb: "paper over",
            meaning: "To disguise or superficially conceal serious flaws, disagreements, or contradictions without resolving them.",
            satEquivalent: "mask",
            separable: false,
            example: "Polished summary charts cannot paper over fundamental methodological gaps in a small clinical trial.",
            tip: "Think of wallpapering over cracks in plaster—strongly implies the underlying defect remains intact."
          },
          {
            id: "a48",
            verb: "root out",
            meaning: "To identify and eliminate a deeply embedded error, bias, or systemic problem at its source.",
            satEquivalent: "eradicate",
            separable: true,
            example: "Double-blind lineups were introduced to root out unconscious investigator cues that contaminate witness memory.",
            tip: "Separable ('root bias out'). Much more thorough than 'paper over'—aims at complete removal from the roots."
          },
          {
            id: "a49",
            verb: "play down",
            meaning: "To minimize the apparent importance, severity, or implications of a finding or problem.",
            satEquivalent: "minimize",
            separable: true,
            example: "Early textbooks tended to play down the fragility of flashbulb memories, treating vividness as a proxy for accuracy.",
            tip: "Separable ('play the risk down'). Synonymous with 'downplay'—very frequent in SAT critique passages."
          },
          {
            id: "a50",
            verb: "water down",
            meaning: "To weaken the rigor, force, or precision of a standard, claim, or policy by making excessive compromises.",
            satEquivalent: "dilute",
            separable: true,
            example: "Methodologists warned that relaxing statistical thresholds would water down peer-review safeguards across behavioral journals.",
            tip: "Separable ('water the criteria down'). Carries a clear negative evaluation of lost rigor or strength."
          }
        ],
        story: {
          title: "The Illusion of the Replay",
          genre: "Cognitive Psychology Essay",
          paragraphs: [
            "For much of the twentieth century, popular metaphors likened human memory to a video recorder—an archive that might fade slightly over time yet faithfully preserved whatever sights and sounds it captured. Cognitive psychologist Dr. Marcus Halvorsen argues that this comforting analogy helped {{a47|paper over}} an unsettling reality: each act of recollection subtly reconstructs the past in light of present expectations and emotional framing. When commercial brain-training startups sought to {{a46|drum up}} investor enthusiasm in the 2000s, their promotional claims routinely {{a49|played down}} this reconstructive plasticity, promising users 'photographic recall' through ten-minute mobile drills.",
            "Inside academic laboratories, however, sweeping replication audits forced a far more sober reckoning. Rather than {{a50|water down}} experimental controls to preserve flashy headline findings, memory researchers redesigned courtroom lineup studies and longitudinal recall trials to {{a48|root out}} subtle leading prompts and confirmation bias. Far from diminishing the wonder of cognition, Halvorsen contends, recognizing memory's malleability clarifies its true evolutionary purpose: a brain built not to archive static footage, but to recombine prior experience into flexible forecasts for an uncertain future."
          ]
        },
        questions: [
          {
            id: "a-d10-q1",
            skill: "words-in-context",
            prompt: "As used in the first paragraph, \"paper over\" most nearly means",
            choices: [
              "publish extensively about",
              "permanently resolve",
              "superficially conceal",
              "scientifically corroborate"
            ],
            correctIndex: 2,
            hint: "Think about what the 'comforting analogy' of a video recorder did to the 'unsettling reality' of reconstructive memory.",
            explanation: "Treating memory like a video recorder 'superficially concealed' (masked without solving) the deeper truth that recollection continually reconstructs the past.",
            trap: "Choice A is a literal-word trap triggered by 'paper' in an academic context."
          },
          {
            id: "a-d10-q2",
            skill: "comprehension",
            prompt: "According to the passage, how did academic memory researchers respond to replication audits?",
            choices: [
              "They strengthened study designs to eliminate leading prompts and confirmation bias.",
              "They relaxed experimental controls to match commercial brain-training claims.",
              "They concluded that human memory serves no useful evolutionary purpose.",
              "They abandoned courtroom lineup studies in favor of ten-minute mobile drills."
            ],
            correctIndex: 0,
            hint: "Check the second sentence of the second paragraph carefully.",
            explanation: "Rather than weakening controls, researchers redesigned lineup and longitudinal studies to 'root out subtle leading prompts and confirmation bias.'",
            trap: "Choice B reverses the text, which explicitly says 'Rather than water down experimental controls...'"
          },
          {
            id: "a-d10-q3",
            skill: "inference",
            prompt: "Based on Dr. Marcus Halvorsen's view, why is the 'video recorder' metaphor scientifically misleading?",
            choices: [
              "Because human memory never fades once an event is encoded.",
              "Because mobile drills are the only proven method for improving photographic recall.",
              "Because courtroom witnesses cannot remember any details of past events accurately.",
              "Because recollection actively reshapes stored experiences rather than playing back unaltered records."
            ],
            correctIndex: 3,
            hint: "Compare how a video recorder works with Halvorsen's explanation of recollection in both paragraphs.",
            explanation: "Halvorsen explains that recollection 'subtly reconstructs the past in light of present expectations' and recombines prior experience for future forecasting—unlike a static playback device.",
            trap: "Choice C overgeneralizes malleability into total inaccuracy, which Halvorsen never claims."
          },
          {
            id: "a-d10-q4",
            skill: "rhetoric",
            prompt: "Which choice best describes the function of the final sentence in the passage?",
            choices: [
              "It concedes that replication audits failed to improve cognitive psychology.",
              "It reframes memory's imperfection as an adaptive strength aligned with predicting the future.",
              "It urges investors to fund evolutionary biology instead of neuroscience.",
              "It contradicts the first paragraph by arguing that memory rarely changes over time."
            ],
            correctIndex: 1,
            hint: "Notice the pivot 'Far from diminishing the wonder of cognition...' and how Halvorsen reinterprets 'malleability.'",
            explanation: "The closing sentence shifts from critiquing flawed metaphors to offering a constructive reinterpretation: memory's flexibility is an evolutionary adaptation for future forecasting rather than a defect.",
            trap: "Choice D misreads Halvorsen's positive framing of malleability as a reversal of his earlier claim."
          }
        ]
      }
    ]
  };
})();
