(function () {
  window.IDIOM_LEVEL_BASIC = {
    "id": "basic",
    "name": "Basic",
    "short": "Basic",
    "tagline": "Everyday & Foundational SAT Idioms",
    "color": "#d97706",
    "pillClass": "pill-basic",
    "days": [
      {
        "id": "ib-d1",
        "dayNumber": 1,
        "title": "First Day at Robotics Camp",
        "idioms": [
          {
            "id": "ib01",
            "idiom": "break the ice",
            "category": "Communication",
            "meaning": "To ease initial awkwardness or social tension so people feel comfortable talking.",
            "satEquivalent": "alleviate initial social tension",
            "origin": "Derived from icebreaker ships clearing frozen passages so other vessels could follow smoothly.",
            "example": "The camp mentor told a funny story about her first broken robot to break the ice.",
            "tip": "On the Digital SAT, replace casual phrases like 'break the ice' with formal expressions such as 'establish rapport' or 'ease social tension' in academic passages."
          },
          {
            "id": "ib02",
            "idiom": "on the same page",
            "category": "Teamwork",
            "meaning": "Having a shared understanding or agreement about plans, goals, or expectations.",
            "satEquivalent": "in mutual alignment",
            "origin": "Evokes choir members or students following the exact same page of a score or textbook together.",
            "example": "Before wiring the sensors, the partners reviewed the blueprint to make sure they were on the same page.",
            "tip": "SAT Rhetoric questions often prefer 'aligned in their objectives' or 'in consensus' over conversational workplace idioms."
          },
          {
            "id": "ib03",
            "idiom": "piece of cake",
            "category": "Effort",
            "meaning": "Something that is very easy to accomplish with minimal difficulty.",
            "satEquivalent": "effortless to execute",
            "origin": "Popularized in the 1930s from earlier traditions where cakes were awarded as lighthearted prizes.",
            "example": "After practicing Python all spring, coding the basic motor loop felt like a piece of cake.",
            "tip": "Watch for register mismatches: 'piece of cake' belongs in dialogue or personal narratives, whereas formal SAT prose favors 'straightforward' or 'uncomplicated'."
          },
          {
            "id": "ib04",
            "idiom": "hit the nail on the head",
            "category": "Precision",
            "meaning": "To identify the exact cause of a problem or express a point with complete accuracy.",
            "satEquivalent": "pinpoint with precision",
            "origin": "Comes from carpentry, where striking the center of a nail drives it straight on the first try.",
            "example": "When Leo suggested the loose battery wire caused the reboot, he hit the nail on the head.",
            "tip": "In Words-in-Context items, recognize that this idiom signals diagnostic accuracy, not literal force or physical impact."
          },
          {
            "id": "ib05",
            "idiom": "call it a day",
            "category": "Decision",
            "meaning": "To decide to stop working on an activity until a later time.",
            "satEquivalent": "conclude work for the session",
            "origin": "Originated in the 1800s as 'call it half a day' among workers ending their shift early.",
            "example": "Once the rover crossed the finish tape cleanly, the exhausted team decided to call it a day.",
            "tip": "Do not confuse 'call it a day' (pausing work for now) with 'throw in the towel' (quitting permanently in defeat)."
          }
        ],
        "story": {
          "title": "Wiring Day One",
          "genre": "STEM Fiction",
          "paragraphs": [
            "At nine o'clock, four strangers sat around a workbench cluttered with gears, microcontrollers, and zip ties. Nobody spoke until Maya slid a tray of color-coded bolts toward the center and joked that she had once glued a wheel to her own sleeve. That admission {{ib01|broke the ice}}, and laughter quickly replaced the stiff silence.",
            "Next, she sketched a simple flowchart on a whiteboard so everyone would be {{ib02|on the same page}} before touching a screwdriver. Devon tackled the drive code, declaring the steering commands a {{ib03|piece of cake}} compared with his physics homework. Yet when they powered on the chassis, the rover spun helplessly in tight circles.",
            "Maya squinted at the rear axle while Devon frantically scrolled through lines of code. Quietly, Priya pointed to a reversed motor lead plugged into the control board. \"You {{ib04|hit the nail on the head}},\" Devon laughed, swapping the two wires. On the next test, the rover glided straight across the floor. With their prototype rolling smoothly and dinner bells ringing outside, the new teammates happily chose to {{ib05|call it a day}}."
          ]
        },
        "questions": [
          {
            "id": "ib-d1-q1",
            "skill": "words-in-context",
            "prompt": "In paragraph 3, what does Devon most nearly mean when he tells Priya, \"You hit the nail on the head\"?",
            "choices": [
              "She repaired the axle using carpentry tools.",
              "She accurately diagnosed the exact source of the malfunction.",
              "She wrote the cleanest steering code on the team.",
              "She warned the team to stop testing before dinner."
            ],
            "correctIndex": 1,
            "hint": "Look at what Priya pointed out right before Devon spoke and what happened immediately after.",
            "explanation": "Priya spotted the reversed motor lead, and swapping those two wires immediately fixed the spinning rover—showing she identified the exact cause of the problem.",
            "trap": "Choice A is a literal-meaning trap based on the words 'nail' and 'head,' ignoring the figurative context."
          },
          {
            "id": "ib-d1-q2",
            "skill": "comprehension",
            "prompt": "Why did the rover initially spin in circles during its first powered test?",
            "choices": [
              "Maya had accidentally glued one of the wheels to the chassis.",
              "The teammates failed to agree on a design flowchart beforehand.",
              "A motor lead was connected backward on the control board.",
              "Devon's steering commands contained a severe syntax error."
            ],
            "correctIndex": 2,
            "hint": "Check paragraph 3 for the physical detail Priya notices on the control board.",
            "explanation": "Paragraph 3 states that Priya pointed to a reversed motor lead on the control board, and swapping the two wires made the rover glide straight.",
            "trap": "Choice D mirrors Devon's initial assumption while scrolling through code, not the actual cause confirmed by the test."
          },
          {
            "id": "ib-d1-q3",
            "skill": "inference",
            "prompt": "Based on the passage, what can most reasonably be inferred about Maya's role in the group?",
            "choices": [
              "She takes initiative to foster both social comfort and organized collaboration.",
              "She possesses more programming experience than the other three campers.",
              "She prefers working alone until technical errors are resolved.",
              "She is reluctant to stop working even after the prototype succeeds."
            ],
            "correctIndex": 0,
            "hint": "Combine Maya's actions in paragraph 1 and paragraph 2.",
            "explanation": "Maya tells a self-deprecating joke to ease awkwardness and then draws a flowchart so the group shares a plan, showing proactive social and organizational leadership.",
            "trap": "Choice B confuses leadership initiative with coding expertise; Devon—not Maya—is the one writing the drive code."
          },
          {
            "id": "ib-d1-q4",
            "skill": "rhetoric",
            "prompt": "A student summarizing this passage for a formal engineering report writes: \"Devon believed writing the steering algorithm would be a piece of cake.\" Which revision best maintains formal academic tone while preserving the meaning?",
            "choices": [
              "Devon believed writing the steering algorithm would be totally chill.",
              "Devon believed writing the steering algorithm would be a tiny dessert.",
              "Devon believed writing the steering algorithm would be impossible to verify.",
              "Devon believed writing the steering algorithm would be straightforward to implement."
            ],
            "correctIndex": 3,
            "hint": "Select the option that conveys 'very easy' using precise, formal academic vocabulary.",
            "explanation": "'Straightforward to implement' accurately captures the figurative meaning of 'piece of cake' in an objective, formal register appropriate for an engineering report.",
            "trap": "Choice A replaces one informal phrase with slang ('totally chill'), while Choice B misreads the idiom literally."
          }
        ]
      },
      {
        "id": "ib-d2",
        "dayNumber": 2,
        "title": "Midnight Study Marathon",
        "idioms": [
          {
            "id": "ib06",
            "idiom": "burn the midnight oil",
            "category": "Effort",
            "meaning": "To stay up very late at night studying or working hard.",
            "satEquivalent": "work industriously late into the night",
            "origin": "Refers to scholars in earlier centuries who read by the light of oil lamps past midnight.",
            "example": "Before the AP Biology exam, Sam burned the midnight oil reviewing cellular respiration diagrams.",
            "tip": "In SAT reading passages, this phrase signals intense late-night diligence, often paired with fatigue or deadline pressure."
          },
          {
            "id": "ib07",
            "idiom": "bite the bullet",
            "category": "Decision",
            "meaning": "To force oneself to face an unpleasant, difficult, or unavoidable task with courage.",
            "satEquivalent": "confront an unavoidable hardship",
            "origin": "Traced to nineteenth-century battlefield medicine, when wounded soldiers reportedly bit a lead bullet to endure pain.",
            "example": "Instead of procrastinating further, Elena bit the bullet and started tackling the hardest calculus proofs first.",
            "tip": "Distinguish 'bite the bullet' (accepting a tough task directly) from acting recklessly; it implies reluctant but decisive resolve."
          },
          {
            "id": "ib08",
            "idiom": "pull yourself together",
            "category": "Resilience",
            "meaning": "To regain emotional composure and focus after feeling overwhelmed or upset.",
            "satEquivalent": "regain composure",
            "origin": "Metaphorically pictures scattered thoughts and emotions being gathered back into a steady whole.",
            "example": "After panicking over the blank essay outline, Marcus took three slow breaths to pull himself together.",
            "tip": "On the SAT, formal alternatives like 'reassert self-control' or 'restore composure' fit analytical summaries much better."
          },
          {
            "id": "ib09",
            "idiom": "hang in there",
            "category": "Resilience",
            "meaning": "To persist patiently through a difficult or tiring situation without giving up.",
            "satEquivalent": "persevere through adversity",
            "origin": "Became famous in the 1970s through encouraging posters showing a kitten clinging stubbornly to a branch.",
            "example": "Her tutor texted a quick note telling her to hang in there during the final week of finals.",
            "tip": "Remember that 'hang in there' is an expression of encouragement in spoken dialogue and should be replaced with 'persevere' in formal essays."
          },
          {
            "id": "ib10",
            "idiom": "better late than never",
            "category": "Timing",
            "meaning": "It is preferable to do or finish something after the ideal time than not to do it at all.",
            "satEquivalent": "preferable to complete belatedly than omit entirely",
            "origin": "Appears as early as Geoffrey Chaucer's fourteenth-century 'Canterbury Tales' and Roman historian Livy's writings.",
            "example": "Jordan turned in his lab revisions two days after the priority check, joking that it was better late than never.",
            "tip": "Notice the nuanced tone: this proverb acknowledges a delay while validating that the eventual effort still holds value."
          }
        ],
        "story": {
          "title": "Lamp Light and Flashcards",
          "genre": "Campus Narrative",
          "paragraphs": [
            "By eleven-thirty on Thursday night, Nadia's desk had vanished beneath highlighters, chemistry charts, and three half-empty mugs of peppermint tea. She rarely liked to {{ib06|burn the midnight oil}}, yet postponing her organic chemistry review all week had left no gentle alternative. Staring at twenty pages of reaction mechanisms, she finally decided to {{ib07|bite the bullet}} and begin with the chapter she dreaded most.",
            "Half an hour later, two practice problems in a row produced baffling errors, and frustration stung her eyes. Nadia set down her pen, walked to the window for cool air, and told herself to {{ib08|pull herself together}}. Just then, her older brother sent a text from college: \"Saw your bedroom light on in Mom's photo. {{ib09|Hang in there}}—redraw the carbon rings slowly.\"",
            "Taking his advice, she sketched each bond step by step until the pattern clicked into place at one in the morning. The next afternoon, she earned an eighty-nine on the quiz and immediately ordered a planner to map out future exams earlier. Reviewing her study habits, Nadia smiled wryly: adopting a real schedule was {{ib10|better late than never}}."
          ]
        },
        "questions": [
          {
            "id": "ib-d2-q1",
            "skill": "words-in-context",
            "prompt": "In paragraph 1, Nadia's decision to \"bite the bullet\" indicates that she chose to",
            "choices": [
              "skip the most confusing sections to save time.",
              "memorize the formulas without checking her answers.",
              "directly confront the hardest material despite dreading it.",
              "stay awake by drinking several cups of caffeinated tea."
            ],
            "correctIndex": 2,
            "hint": "Read the end of the same sentence to see what Nadia immediately began doing.",
            "explanation": "Nadia stops delaying and starts with 'the chapter she dreaded most,' directly illustrating the meaning of confronting an unpleasant but necessary task.",
            "trap": "Choice A reverses the meaning of the idiom, describing avoidance rather than resolute confrontation."
          },
          {
            "id": "ib-d2-q2",
            "skill": "comprehension",
            "prompt": "What specific strategy helped Nadia finally understand the reaction mechanisms?",
            "choices": [
              "Drawing the carbon rings and bonds deliberately step by step",
              "Highlighting all twenty pages of notes before attempting questions",
              "Calling her brother to have him solve the practice problems",
              "Switching from chemistry to an easier subject until morning"
            ],
            "correctIndex": 0,
            "hint": "Look at her brother's suggestion in paragraph 2 and her action at the start of paragraph 3.",
            "explanation": "Following her brother's advice to 'redraw the carbon rings slowly,' Nadia 'sketched each bond step by step until the pattern clicked into place.'",
            "trap": "Choice C exaggerates her brother's involvement; he sent a brief encouraging tip by text rather than solving the problems."
          },
          {
            "id": "ib-d2-q3",
            "skill": "inference",
            "prompt": "What does Nadia's purchase of a planner after receiving an 89 on the quiz suggest about her?",
            "choices": [
              "She considers an 89 a failing grade that requires retaking the course.",
              "She believes late-night cramming is the most reliable method for success.",
              "She plans to rely on her brother's help for every upcoming exam.",
              "She wants to prevent last-minute stress by improving her preparation habits."
            ],
            "correctIndex": 3,
            "hint": "Connect her discomfort in paragraph 1 ('rarely liked to burn the midnight oil') with her action in paragraph 3.",
            "explanation": "Even though she scored well, Nadia hated the late-night panic caused by postponing her review, so buying a planner to 'map out future exams earlier' shows proactive self-improvement.",
            "trap": "Choice B contradicts her stated dislike of staying up late and her decision to schedule future studying earlier."
          },
          {
            "id": "ib-d2-q4",
            "skill": "rhetoric",
            "prompt": "A student wants to revise the sentence \"Nadia told herself to pull herself together before trying the chemistry problem again\" for a formal psychology essay on test anxiety. Which replacement for \"pull herself together\" is most appropriate?",
            "choices": [
              "chill out completely",
              "regain her composure",
              "get her act together",
              "keep her head on straight"
            ],
            "correctIndex": 1,
            "hint": "Eliminate conversational idioms and slang to find standard academic diction.",
            "explanation": "'Regain her composure' precisely matches the meaning of recovering emotional stability and focus while fitting the formal tone of a psychology essay.",
            "trap": "Choices A, C, and D are all informal colloquialisms that clash with an academic register."
          }
        ]
      },
      {
        "id": "ib-d3",
        "dayNumber": 3,
        "title": "School Play Backstage Mix-Up",
        "idioms": [
          {
            "id": "ib11",
            "idiom": "spill the beans",
            "category": "Secrets",
            "meaning": "To reveal secret or confidential information, often prematurely or indiscreetly.",
            "satEquivalent": "disclose confidential information prematurely",
            "origin": "Often linked to ancient Greek voting where dropping colored beans out of a jar exposed the tally early.",
            "example": "We planned a surprise curtain-call tribute for Ms. Alvarez, so nobody dared spill the beans.",
            "tip": "Compare 'spill the beans' with formal SAT verbs like 'divulge' or 'disclose' when editing tone."
          },
          {
            "id": "ib12",
            "idiom": "let the cat out of the bag",
            "category": "Secrets",
            "meaning": "To accidentally reveal a secret that was meant to remain hidden.",
            "satEquivalent": "inadvertently expose a secret",
            "origin": "Traces to old market scams where sellers hid a stray cat in a sack instead of a piglet; opening the bag revealed the trick.",
            "example": "While rehearsing near the doorway, Toby let the cat out of the bag about the surprise lighting effect.",
            "tip": "Although similar to 'spill the beans,' 'let the cat out of the bag' especially highlights unintentional slips."
          },
          {
            "id": "ib13",
            "idiom": "under the weather",
            "category": "Health",
            "meaning": "Feeling mildly ill, fatigued, or not in one's usual physical health.",
            "satEquivalent": "mildly indisposed",
            "origin": "Nautical in origin: seasick sailors were sent below deck, literally away from or 'under' the harsh weather.",
            "example": "Because the lead violinist felt under the weather, her stand partner stepped in for the solo.",
            "tip": "Never interpret this literally as meteorology on the SAT; it always refers to a person's physical state."
          },
          {
            "id": "ib14",
            "idiom": "break a leg",
            "category": "Encouragement",
            "meaning": "A traditional theatrical way of wishing a performer good luck.",
            "satEquivalent": "wish a successful performance",
            "origin": "Rooted in theater superstition that wishing 'good luck' directly brings misfortune, so actors say the opposite.",
            "example": "Just before the velvet curtain rose, the stage manager whispered 'break a leg' to every cast member.",
            "tip": "This classic ironic idiom tests whether you rely on context clues rather than literal word meanings."
          },
          {
            "id": "ib15",
            "idiom": "in hot water",
            "category": "Consequence",
            "meaning": "In serious trouble or facing criticism and disciplinary consequences.",
            "satEquivalent": "facing serious repercussions",
            "origin": "Draws on the obvious discomfort of falling into scalding water, used figuratively since the sixteenth century.",
            "example": "Forgetting to lock the prop room put the crew captain in hot water with the theater director.",
            "tip": "In SAT Rhetoric questions, replace 'in hot water' with precise phrasing such as 'subject to reprimand' or 'in jeopardy of penalty'."
          }
        ],
        "story": {
          "title": "Curtain Call Chaos",
          "genre": "Backstage Comedy",
          "paragraphs": [
            "Ten minutes before opening night of the spring play, chaos hummed behind the velvet wings. The cast had spent weeks arranging a secret retirement banner for Mr. Okafor, their drama director, and stagehand Tessa had warned everyone not to {{ib11|spill the beans}}. Unfortunately, while hunting for gaffer tape near the sound booth, freshman prop runner Eli asked aloud where to store the gold retirement balloons—right within earshot of Mr. Okafor's wife. Realizing he had {{ib12|let the cat out of the bag}}, Eli froze with horror.",
            "Before Tessa could lecture him, the lead actor hurried over clutching a cup of honey tea. He confessed he felt {{ib13|under the weather}} and feared his voice would crack during Act Two. Thinking fast, Tessa signaled the understudy to warm up immediately and whispered \"{{ib14|break a leg}}\" as the overture began.",
            "Eli dreaded being {{ib15|in hot water}} after the final bow, yet Mrs. Okafor quietly promised to keep the surprise intact. When the understudy delivered a triumphant finale and the banner unfurled on cue, Mr. Okafor's genuine tears of joy convinced Tessa to forgive Eli on the spot."
          ]
        },
        "questions": [
          {
            "id": "ib-d3-q1",
            "skill": "words-in-context",
            "prompt": "In paragraph 2, why does Tessa tell the understudy to \"break a leg\"?",
            "choices": [
              "She is offering a traditional theater wish for a strong performance.",
              "She is warning him to avoid tripping over loose gaffer tape backstage.",
              "She is expressing anger because the lead actor arrived unprepared.",
              "She is instructing him to exaggerate a physical stunt during Act Two."
            ],
            "correctIndex": 0,
            "hint": "Consider Tessa's supportive role as stagehand right as the overture begins.",
            "explanation": "'Break a leg' is a well-known theater idiom meaning 'good luck,' fitting Tessa's supportive cue to the understudy stepping in at the last moment.",
            "trap": "Choices B and D are literal-meaning traps that connect 'leg' to physical movement or injury."
          },
          {
            "id": "ib-d3-q2",
            "skill": "comprehension",
            "prompt": "Why did Eli believe he would face trouble after the performance?",
            "choices": [
              "He forgot to brew honey tea for the lead actor before Act One.",
              "He mislaid the gaffer tape required to hang the retirement banner.",
              "He failed to cue the understudy when the overture started.",
              "He unintentionally mentioned the secret balloons near the director's wife."
            ],
            "correctIndex": 3,
            "hint": "Review what happened near the sound booth in paragraph 1.",
            "explanation": "Eli asked aloud about storing the gold retirement balloons within earshot of Mrs. Okafor, unintentionally exposing the surprise tribute.",
            "trap": "Choice B twists a minor detail—Eli was hunting for gaffer tape, not responsible for losing it."
          },
          {
            "id": "ib-d3-q3",
            "skill": "inference",
            "prompt": "What can be inferred about Mrs. Okafor from the final paragraph?",
            "choices": [
              "She had already heard about the banner from the drama club president.",
              "She cooperated with the students so her husband would still be genuinely surprised.",
              "She asked Tessa to punish Eli only after the audience left the auditorium.",
              "She disapproved of replacing the lead actor with the understudy."
            ],
            "correctIndex": 1,
            "hint": "Notice both Mrs. Okafor's promise and Mr. Okafor's reaction at the end.",
            "explanation": "Mrs. Okafor promised to keep the surprise intact, and Mr. Okafor's 'genuine tears of joy' confirm she kept the secret from him.",
            "trap": "Choice A introduces an unsupported assumption contradicted by the fact that Eli's slip was what exposed the balloons."
          },
          {
            "id": "ib-d3-q4",
            "skill": "rhetoric",
            "prompt": "A theater reviewer wants to adapt this sentence for a formal newspaper article: \"Because the lead actor felt under the weather, the understudy assumed the role.\" Which revision best matches formal journalistic style?",
            "choices": [
              "Because the lead actor was totally wiped out, the understudy assumed the role.",
              "Because the lead actor faced stormy forecasts, the understudy assumed the role.",
              "Because the lead actor was mildly indisposed, the understudy assumed the role.",
              "Because the lead actor fell into hot water, the understudy assumed the role."
            ],
            "correctIndex": 2,
            "hint": "Choose the phrase that accurately and formally expresses mild illness.",
            "explanation": "'Mildly indisposed' is a standard formal equivalent for 'under the weather,' matching a newspaper review's tone.",
            "trap": "Choice B misinterprets 'weather' literally, and Choice D swaps in a different idiom with the wrong meaning."
          }
        ]
      },
      {
        "id": "ib-d4",
        "dayNumber": 4,
        "title": "Budgeting the Class Fundraiser",
        "idioms": [
          {
            "id": "ib16",
            "idiom": "cost an arm and a leg",
            "category": "Money",
            "meaning": "To be extraordinarily expensive or far beyond a reasonable price.",
            "satEquivalent": "be prohibitively expensive",
            "origin": "Emerges in mid-twentieth-century American English as humorous hyperbole for paying a steep personal price.",
            "example": "Renting a full stage lighting rig for one evening would cost an arm and a leg.",
            "tip": "SAT academic passages favor concise financial adjectives like 'prohibitive' or 'exorbitant' instead of exaggerated idioms."
          },
          {
            "id": "ib17",
            "idiom": "cut corners",
            "category": "Quality",
            "meaning": "To do something cheaply, hastily, or carelessly in order to save money or effort at the expense of quality or safety.",
            "satEquivalent": "compromise standards to reduce costs",
            "origin": "Comes from drivers or runners shortening a route by slicing across corners rather than following the proper path.",
            "example": "The committee refused to cut corners on electrical cords even though cheaper cables were available.",
            "tip": "Notice the negative connotation: 'cut corners' implies unacceptable reduction in quality, not smart efficiency."
          },
          {
            "id": "ib18",
            "idiom": "a dime a dozen",
            "category": "Value",
            "meaning": "Extremely common, ordinary, and easy to obtain, therefore holding little special value.",
            "satEquivalent": "ubiquitous and commonplace",
            "origin": "Dates to nineteenth-century market prices when abundant goods like eggs or apples literally sold twelve for ten cents.",
            "example": "Generic raffle keychains are a dime a dozen, so the seniors designed custom screen-printed tote bags instead.",
            "tip": "In Words-in-Context questions, connect 'a dime a dozen' to abundance and lack of distinction, not just literal cheapness."
          },
          {
            "id": "ib19",
            "idiom": "make ends meet",
            "category": "Money",
            "meaning": "To earn or manage just enough money to cover essential expenses without falling into debt.",
            "satEquivalent": "cover essential financial obligations",
            "origin": "Alludes either to accounting columns balancing at year's end or tailoring fabric so two edges just meet.",
            "example": "With rising bus rental fees, the small debate team struggled to make ends meet each semester.",
            "tip": "Distinguish 'make ends meet' (barely balancing income and expenses) from generating large profits."
          },
          {
            "id": "ib20",
            "idiom": "pay through the nose",
            "category": "Money",
            "meaning": "To pay an unfairly high or excessive price for something.",
            "satEquivalent": "incur an exorbitant charge",
            "origin": "Linked in folklore to a ninth-century Viking tax in Ireland where nonpayment allegedly carried severe punishment.",
            "example": "Booking catering two days before the banquet forced the club to pay through the nose.",
            "tip": "Both 'cost an arm and a leg' and 'pay through the nose' signal excessive cost, with the latter emphasizing the buyer's burden."
          }
        ],
        "story": {
          "title": "Balancing the Spring Bazaar",
          "genre": "School Slice-of-Life",
          "paragraphs": [
            "Treasurer Hannah spread three vendor quotes across the student lounge table and sighed. Hiring an outside catering truck for the junior class spring bazaar would {{ib16|cost an arm and a leg}}, wiping out nearly every dollar they hoped to raise for the science field trip. Worse, waiting until the final week meant they would {{ib20|pay through the nose}} for rush tent deliveries.",
            "\"Why not buy the thinnest paper plates and skip backup generators?\" suggested Kyle, eyeing the spreadsheet. Hannah shook her head firmly; she refused to {{ib17|cut corners}} on food safety or power cables just to trim twenty dollars. Instead, she looked at the prize booth. Plastic novelty pens were {{ib18|a dime a dozen}} at every school carnival and rarely excited shoppers.",
            "By partnering with the culinary club to bake lemon bars and asking art students to paint reusable bookmarks, the committee kept costs low while offering distinctive goods. With two weeks still left to sell presale tickets, the juniors would not merely {{ib19|make ends meet}}—they projected a healthy surplus for the trip."
          ]
        },
        "questions": [
          {
            "id": "ib-d4-q1",
            "skill": "words-in-context",
            "prompt": "In paragraph 2, describing plastic novelty pens as \"a dime a dozen\" serves primarily to emphasize that the pens are",
            "choices": [
              "priced too high for student shoppers to afford.",
              "manufactured by a local artisan collective.",
              "banned under the school's sustainability policy.",
              "so commonplace that they fail to stand out."
            ],
            "correctIndex": 3,
            "hint": "Read the rest of the same sentence about how shoppers react to those pens.",
            "explanation": "The passage notes the pens appear 'at every school carnival and rarely excited shoppers,' matching the idiom's meaning of ordinary and overly abundant.",
            "trap": "Choice A reverses the idiom's meaning; 'a dime a dozen' refers to low rarity and low perceived value, not high cost."
          },
          {
            "id": "ib-d4-q2",
            "skill": "comprehension",
            "prompt": "How did Hannah's committee resolve its budget problem without sacrificing safety?",
            "choices": [
              "By postponing the spring bazaar until the following semester",
              "By collaborating with school culinary and art clubs to create unique, low-cost items",
              "By eliminating backup generators and purchasing cheaper paper supplies",
              "By hiring a single vendor for both catering and rush tent deliveries"
            ],
            "correctIndex": 1,
            "hint": "Check paragraph 3 for the concrete actions the committee took.",
            "explanation": "Paragraph 3 explains that partnering with the culinary club for lemon bars and art students for painted bookmarks lowered expenses while creating appealing products.",
            "trap": "Choice C repeats Kyle's proposal, which Hannah explicitly rejected in paragraph 2."
          },
          {
            "id": "ib-d4-q3",
            "skill": "inference",
            "prompt": "What does the passage imply about Hannah's approach to financial planning?",
            "choices": [
              "She prioritizes maximizing short-term savings regardless of operational risk.",
              "She prefers outsourcing event logistics to commercial vendors whenever possible.",
              "She balances fiscal discipline with high standards for safety and product appeal.",
              "She relies entirely on presale tickets because booth sales are unprofitable."
            ],
            "correctIndex": 2,
            "hint": "Compare what Hannah rejects (expensive vendors and unsafe shortcuts) with what she chooses instead.",
            "explanation": "Hannah avoids overpriced vendors, rejects unsafe shortcuts on cables and food safety, and replaces generic prizes with creative student-made goods, showing balanced judgment.",
            "trap": "Choice A describes Kyle's mindset rather than Hannah's."
          },
          {
            "id": "ib-d4-q4",
            "skill": "rhetoric",
            "prompt": "Which revision of the sentence \"The committee refused to cut corners on electrical safety\" best fits a formal municipal grant proposal?",
            "choices": [
              "The committee refused to compromise electrical safety standards to reduce expenses.",
              "The committee refused to slice angles on electrical safety wires.",
              "The committee refused to pinch every penny when plugging stuff in.",
              "The committee refused to pay through the nose for basic electrical tape."
            ],
            "correctIndex": 0,
            "hint": "Look for exact formal phrasing that retains both 'lowering standards' and 'saving money/effort.'",
            "explanation": "'Compromise electrical safety standards to reduce expenses' translates 'cut corners' accurately into crisp, formal grant-writing prose.",
            "trap": "Choice B translates the words literally ('slice angles'), while Choice C uses informal phrasing ('pinch every penny', 'stuff')."
          }
        ]
      },
      {
        "id": "ib-d5",
        "dayNumber": 5,
        "title": "Designing a Bridge Model",
        "idioms": [
          {
            "id": "ib21",
            "idiom": "back to the drawing board",
            "category": "Process",
            "meaning": "Returning to the planning stage to create a new design after an earlier attempt fails.",
            "satEquivalent": "return to the initial planning phase",
            "origin": "Popularized by a 1941 New Yorker cartoon showing an engineer walking away from a crashed plane saying, 'Well, back to the old drawing board.'",
            "example": "When the wind tunnel snapped the cardboard wing, the juniors went back to the drawing board.",
            "tip": "On the SAT, this idiom signals constructive iteration after failure rather than permanent abandonment."
          },
          {
            "id": "ib22",
            "idiom": "miss the boat",
            "category": "Timing",
            "meaning": "To lose a valuable opportunity by acting too slowly or failing to understand something in time.",
            "satEquivalent": "forfeit a timely opportunity",
            "origin": "Draws literally on a passenger arriving at the dock after the ferry or ship has already departed.",
            "example": "Students who waited until May to request lab supplies missed the boat on the grant deadline.",
            "tip": "Context matters: 'miss the boat' usually refers to a missed chance, though occasionally it means failing to grasp a key point."
          },
          {
            "id": "ib23",
            "idiom": "get out of hand",
            "category": "Control",
            "meaning": "To become chaotic, unmanageable, or impossible to control.",
            "satEquivalent": "become unmanageable",
            "origin": "Comes from horsemanship, where a horse pulling free from the rider's hand on the reins bolts out of control.",
            "example": "Without clear weight limits, glue buildup on the model bridge quickly got out of hand.",
            "tip": "In formal SAT editing questions, replace 'got out of hand' with 'escalated beyond control' or 'became unmanageable'."
          },
          {
            "id": "ib24",
            "idiom": "wrap your head around",
            "category": "Comprehension",
            "meaning": "To fully understand a complex, unfamiliar, or surprising concept.",
            "satEquivalent": "comprehend fully",
            "origin": "Modern figurative image of mentally enclosing a difficult idea until you hold it completely.",
            "example": "At first, Tariq struggled to wrap his head around how tension and compression balance inside a truss.",
            "tip": "Because this phrase is conversational, SAT Rhetoric passages prefer verbs like 'grasp,' 'assimilate,' or 'comprehend'."
          },
          {
            "id": "ib25",
            "idiom": "go the extra mile",
            "category": "Effort",
            "meaning": "To make a special effort beyond what is minimally required or expected.",
            "satEquivalent": "exceed standard expectations through additional effort",
            "origin": "Rooted in an ancient Roman custom allowing soldiers to compel civilians to carry a pack one mile—and the proverb urging generosity for a second.",
            "example": "Rather than stopping at the required load test, Clara went the extra mile and sanded every joint flush.",
            "tip": "Look for contrast cues: 'go the extra mile' highlights voluntary thoroughness above the baseline rubric."
          }
        ],
        "story": {
          "title": "Truss Under Pressure",
          "genre": "STEM Fiction",
          "paragraphs": [
            "A sharp crack echoed across the physics lab as the sand bucket dropped to the mat, snapping the balsa-wood bridge in half. Mateo exhaled and swept the splinters aside. \"Well, {{ib21|back to the drawing board}},\" he told his partner, Lin. They had already seen two other teams {{ib22|miss the boat}} on the early feedback clinic by procrastinating, so they refused to waste another afternoon.",
            "During their first build, the schedule had {{ib23|gotten out of hand}} because they glued extra braces wherever a joint looked weak, adding weight without real strength. This time, Lin opened her notebook and traced arrows along each triangle until Mateo could finally {{ib24|wrap his head around}} how diagonal struts redirect downward force toward the supports.",
            "Once the math made sense, the two decided to {{ib25|go the extra mile}}. They weighed every balsa strip on a digital scale, clamped each joint overnight, and ran a small deflection check before competition day. When the judges loaded the final bucket, their slender truss held forty pounds without a single creak."
          ]
        },
        "questions": [
          {
            "id": "ib-d5-q1",
            "skill": "words-in-context",
            "prompt": "In paragraph 2, the phrase \"wrap his head around\" most nearly means",
            "choices": [
              "physically inspect from every angle.",
              "fully understand a complex concept.",
              "memorize without questioning the diagram.",
              "disagree strongly with an engineering rule."
            ],
            "correctIndex": 1,
            "hint": "Look at the first sentence of paragraph 3 ('Once the math made sense') for a direct clue.",
            "explanation": "Lin traces force arrows until Mateo understands how diagonal struts redirect weight, which paragraph 3 confirms with 'Once the math made sense.'",
            "trap": "Choice A plays on the physical imagery of 'wrap' and 'head' rather than the cognitive meaning."
          },
          {
            "id": "ib-d5-q2",
            "skill": "comprehension",
            "prompt": "According to paragraph 2, what caused Mateo and Lin's first bridge design to go wrong?",
            "choices": [
              "They ran out of balsa wood before completing the center span.",
              "They skipped the early feedback clinic due to procrastination.",
              "They ignored the judges' weight limit on the sand bucket.",
              "They added disorganized extra braces that increased weight without adding strength."
            ],
            "correctIndex": 3,
            "hint": "Re-read the opening sentence of paragraph 2 carefully.",
            "explanation": "Paragraph 2 states that their first build got out of hand because they 'glued extra braces wherever a joint looked weak, adding weight without real strength.'",
            "trap": "Choice B confuses Mateo and Lin with 'two other teams' mentioned in paragraph 1."
          },
          {
            "id": "ib-d5-q3",
            "skill": "inference",
            "prompt": "Which conclusion about the pair's second bridge is best supported by the passage?",
            "choices": [
              "Understanding structural principles allowed them to build a lighter yet stronger truss.",
              "Clamping the joints overnight was unnecessary once they weighed the strips.",
              "Their second bridge succeeded mainly because it used heavier braces than the first.",
              "They copied their final design directly from the teams that attended the clinic."
            ],
            "correctIndex": 0,
            "hint": "Compare the heavy, haphazard first bridge with the 'slender truss' that held forty pounds.",
            "explanation": "After learning how diagonal struts channel force and carefully weighing and clamping each piece, their 'slender truss held forty pounds without a single creak.'",
            "trap": "Choice C directly contradicts paragraph 3's description of the winning bridge as 'slender.'"
          },
          {
            "id": "ib-d5-q4",
            "skill": "rhetoric",
            "prompt": "A student writes in a lab reflection: \"After our prototype collapsed, we went back to the drawing board and redesigned the truss.\" Which revision best elevates the sentence to formal scientific style?",
            "choices": [
              "After our prototype collapsed, we missed the boat and redesigned the truss.",
              "After our prototype collapsed, we hit reset on the sketchpad and redesigned the truss.",
              "After our prototype collapsed, we returned to the conceptual design phase and revised the truss.",
              "After our prototype collapsed, we tossed the splinters and winged a fresh truss."
            ],
            "correctIndex": 2,
            "hint": "Select the option using precise academic engineering terminology without casual idioms.",
            "explanation": "'Returned to the conceptual design phase and revised the truss' accurately conveys the iterative engineering meaning of 'back to the drawing board' in formal prose.",
            "trap": "Choice A substitutes the wrong idiom, while Choices B and D remain conversational ('hit reset', 'winged')."
          }
        ]
      },
      {
        "id": "ib-d6",
        "dayNumber": 6,
        "title": "Sibling Road Trip Detour",
        "idioms": [
          {
            "id": "ib26",
            "idiom": "blessing in disguise",
            "category": "Perspective",
            "meaning": "An apparent misfortune or setback that ultimately turns out to produce a positive outcome.",
            "satEquivalent": "an unexpected benefit emerging from a setback",
            "origin": "Appeared in an eighteenth-century hymn by James Hervey describing hidden providence behind hardship.",
            "example": "Missing the express train proved a blessing in disguise when the local route avoided a two-hour delay.",
            "tip": "On the SAT, watch for narrative shifts—words like 'yet' or 'ultimately' often introduce a 'blessing in disguise' twist."
          },
          {
            "id": "ib27",
            "idiom": "silver lining",
            "category": "Perspective",
            "meaning": "A hopeful, comforting, or advantageous aspect within an otherwise disappointing situation.",
            "satEquivalent": "a redeeming aspect",
            "origin": "Coined by poet John Milton in 'Comus' (1634), imagining sunlight glowing along the dark edge of a storm cloud.",
            "example": "The rain canceled the outdoor picnic, but the silver lining was having the museum gallery to ourselves.",
            "tip": "Unlike 'blessing in disguise' (where the whole setback turns good), 'silver lining' highlights one bright feature amid an ongoing drawback."
          },
          {
            "id": "ib28",
            "idiom": "once in a blue moon",
            "category": "Frequency",
            "meaning": "Very rarely; happening only on infrequent occasions.",
            "satEquivalent": "extremely infrequently",
            "origin": "Refers to the rare astronomical occurrence of two full moons appearing within a single calendar month.",
            "example": "Our busy cousins visit from Oregon only once in a blue moon, so Grandma cooked all weekend.",
            "tip": "In SAT Words-in-Context items, equate this idiom with 'seldom' or 'sporadically,' never with lunar color."
          },
          {
            "id": "ib29",
            "idiom": "time flies",
            "category": "Timing",
            "meaning": "Time seems to pass remarkably quickly, especially when one is absorbed or enjoying an activity.",
            "satEquivalent": "time elapses with surprising rapidity",
            "origin": "Translates the Latin phrase 'tempus fugit' from Roman poet Virgil's 'Georgics.'",
            "example": "When we started swapping childhood stories on the ferry, time flew by before we noticed the harbor.",
            "tip": "Notice how this idiom conveys subjective perception of time rather than literal speed."
          },
          {
            "id": "ib30",
            "idiom": "better safe than sorry",
            "category": "Caution",
            "meaning": "It is wiser to take careful precautions in advance than to risk regret after something goes wrong.",
            "satEquivalent": "prudence is preferable to regret",
            "origin": "Popularized in nineteenth-century English and Irish proverbs advocating foresight over haste.",
            "example": "Even though the sky looked clear, Dad packed rain shells in the trunk—better safe than sorry.",
            "tip": "SAT passages contrasting cautious and impulsive characters frequently echo this principle as 'preventive prudence'."
          }
        ],
        "story": {
          "title": "The Scenic Bypass",
          "genre": "Travel Narrative",
          "paragraphs": [
            "Twenty miles outside Pine Ridge, flashing orange arrows forced Jonah and his sister Clara off the interstate onto a narrow county highway. Jonah groaned, convinced they would arrive hours late for their aunt's reunion. Clara, however, checked the tire pressure at a turnout and packed extra water bottles before resuming. \"Mountain roads have spotty cell service—{{ib30|better safe than sorry}},\" she reminded him.",
            "At first, the slower speed limit tested Jonah's patience, yet the detour soon revealed a {{ib27|silver lining}}: sweeping overlooks of red sandstone canyons invisible from the interstate. When they stopped at a roadside orchard, the owner invited them to watch a migrating hawk flock circling the valley, a spectacle locals saw only {{ib28|once in a blue moon}}.",
            "Sharing fresh cider and photographing the ridge, the siblings forgot to check the dashboard clock—{{ib29|time flies}} when frustration turns into curiosity. By the time they pulled into their aunt's driveway, radio reports announced a three-hour highway standstill behind them. The annoying exit ramp had been a {{ib26|blessing in disguise}} after all."
          ]
        },
        "questions": [
          {
            "id": "ib-d6-q1",
            "skill": "words-in-context",
            "prompt": "In paragraph 3, calling the detour a \"blessing in disguise\" emphasizes that",
            "choices": [
              "the siblings deliberately concealed their route from their aunt.",
              "the orchard owner offered them free cider without charging.",
              "an initially frustrating obstacle ultimately spared them a worse delay and gave them a memorable experience.",
              "the radio broadcast was inaccurate about traffic on the interstate."
            ],
            "correctIndex": 2,
            "hint": "Connect Jonah's initial groan in paragraph 1 with both the canyon views and the radio news in paragraph 3.",
            "explanation": "What looked like an annoying setback led to rare wildlife views and helped them avoid a three-hour highway standstill—the exact meaning of 'blessing in disguise.'",
            "trap": "Choice A misreads the word 'disguise' as intentional secrecy."
          },
          {
            "id": "ib-d6-q2",
            "skill": "comprehension",
            "prompt": "Why did Clara check the tire pressure and pack extra water bottles at the turnout?",
            "choices": [
              "She noticed a slow leak in the rear tire after leaving the highway.",
              "She wanted to take precautions because mountain roads often have unreliable phone reception.",
              "She planned to hike down into the red sandstone canyon with Jonah.",
              "She hoped to delay arriving at her aunt's reunion."
            ],
            "correctIndex": 1,
            "hint": "Look at Clara's explanation in the final sentence of paragraph 1.",
            "explanation": "Clara explicitly notes that 'mountain roads have spotty cell service—better safe than sorry,' showing she prepared proactively in case they encountered trouble.",
            "trap": "Choice A invents a mechanical problem never mentioned in the story."
          },
          {
            "id": "ib-d6-q3",
            "skill": "inference",
            "prompt": "How does Jonah's attitude change over the course of the passage?",
            "choices": [
              "From eager curiosity about local wildlife to impatience with his sister's caution",
              "From confidence in his navigation skills to regret over missing the interstate",
              "From indifference about visiting his aunt to anxiety about the weather",
              "From irritation over an unexpected delay to appreciation for the detour"
            ],
            "correctIndex": 3,
            "hint": "Compare Jonah's groan in paragraph 1 with his absorbed enjoyment in paragraph 3.",
            "explanation": "Jonah starts off groaning and impatient about arriving late, then becomes absorbed in the canyon overlooks, hawks, and cider, ultimately viewing the detour positively.",
            "trap": "Choice A reverses the actual chronological arc of Jonah's emotions."
          },
          {
            "id": "ib-d6-q4",
            "skill": "rhetoric",
            "prompt": "Which revision best replaces the underlined idiom in \"Local ornithologists observe this hawk migration pattern once in a blue moon\" for a formal wildlife journal?",
            "choices": [
              "only on rare occasions",
              "whenever the moon looks blue",
              "once in a crazy while",
              "virtually every autumn afternoon"
            ],
            "correctIndex": 0,
            "hint": "Choose the concise, formal phrase that accurately communicates rarity.",
            "explanation": "'Only on rare occasions' preserves the exact meaning of infrequency while maintaining an objective scientific tone.",
            "trap": "Choice B misinterprets the idiom literally, and Choice D expresses the opposite frequency."
          }
        ]
      },
      {
        "id": "ib-d7",
        "dayNumber": 7,
        "title": "Student Council Compromise",
        "idioms": [
          {
            "id": "ib31",
            "idiom": "see eye to eye",
            "category": "Agreement",
            "meaning": "To share the same opinion or agree fully with someone on an issue.",
            "satEquivalent": "hold a shared perspective",
            "origin": "Originates from a biblical phrase in Isaiah depicting watchmen looking directly together in harmony.",
            "example": "Although the two editors did not always see eye to eye on cover art, they respected each other's research.",
            "tip": "Note that 'see eye to eye' is frequently used in the negative ('rarely see eye to eye') to set up a debate or contrast."
          },
          {
            "id": "ib32",
            "idiom": "meet halfway",
            "category": "Negotiation",
            "meaning": "To reach a compromise in which both sides make fair concessions.",
            "satEquivalent": "reach a mutual compromise",
            "origin": "Evokes two travelers walking equal distances toward one another to converge at a middle point.",
            "example": "The band and the track team met halfway by sharing the stadium field on alternating evenings.",
            "tip": "On SAT comprehension items, 'meet halfway' implies reciprocal give-and-take, not one side surrendering completely."
          },
          {
            "id": "ib33",
            "idiom": "beat around the bush",
            "category": "Communication",
            "meaning": "To avoid speaking directly about an uncomfortable or central topic by stalling or using vague language.",
            "satEquivalent": "evade the central issue",
            "origin": "Comes from medieval bird hunting, where helpers struck nearby shrubs rather than flushing prey straight from the thicket.",
            "example": "Because only five minutes remained, the moderator asked speakers not to beat around the bush.",
            "tip": "In SAT Rhetoric questions, recognize that avoiding 'beating around the bush' corresponds to valuing 'directness' or 'candor'."
          },
          {
            "id": "ib34",
            "idiom": "the ball is in your court",
            "category": "Responsibility",
            "meaning": "It is now your turn or responsibility to take the next action or make a decision.",
            "satEquivalent": "the responsibility for the next step rests with you",
            "origin": "Borrowed from tennis, where once an opponent hits the ball over the net, the other player must respond.",
            "example": "We submitted our revised budget to the principal, so the ball is in her court now.",
            "tip": "Track who holds agency in a passage—this idiom clearly marks a handoff of decision-making responsibility."
          },
          {
            "id": "ib35",
            "idiom": "speak your mind",
            "category": "Communication",
            "meaning": "To state one's honest opinions plainly and openly, even if others might disagree.",
            "satEquivalent": "express one's views candidly",
            "origin": "Recorded in English since the 1500s, equating vocal candor with putting one's genuine thoughts into words.",
            "example": "The town hall encouraged quieter freshmen to speak their minds about cafeteria hours.",
            "tip": "On the SAT, 'speak one's mind' is generally positive or neutral ('candid,' 'forthright'), unlike 'hostile' or 'rude'."
          }
        ],
        "story": {
          "title": "The Courtyard Debate",
          "genre": "Civic Drama",
          "paragraphs": [
            "Every October, the student council argued over how to spend the campus improvement grant. Senior representative Zoe wanted solar charging benches, while sophomore delegate Malik campaigned for an expanded bike rack. Everyone knew the two rarely {{ib31|saw eye to eye}}, yet this year the debate had stalled for three meetings.",
            "When the gavel fell on Tuesday, Zoe urged the room to stop hedging. \"Let's not {{ib33|beat around the bush}},\" she said. \"Both projects solve real problems, and neither group has enough votes to pass alone.\" Encouraged by her candor, quieter representatives began to {{ib35|speak their minds}}, pointing out that commuters needed bike locks during morning rush while study groups needed outlets after school.",
            "During a ten-minute recess, Zoe and Malik sketched a combined proposal: one sheltered pavilion housing twelve bike racks along the edge and two solar-powered benches inside. \"We can {{ib32|meet halfway}} and stay under budget,\" Malik announced as he handed the draft to the council president. \"We've built a joint plan—now {{ib34|the ball is in your court}} to call the vote.\""
          ]
        },
        "questions": [
          {
            "id": "ib-d7-q1",
            "skill": "words-in-context",
            "prompt": "In paragraph 2, when Zoe tells the council, \"Let's not beat around the bush,\" she is urging them to",
            "choices": [
              "address the deadlock directly without stalling.",
              "plant additional landscaping around the courtyard.",
              "postpone the vote until every sophomore agrees.",
              "limit discussion strictly to solar charging stations."
            ],
            "correctIndex": 0,
            "hint": "Notice the word 'hedging' right before Zoe's quote and her blunt statement right after it.",
            "explanation": "Zoe openly states that neither side has enough votes to pass alone, modeling directness and urging the council to stop evading the core impasse.",
            "trap": "Choice B is a literal-meaning trap playing on the word 'bush' and the story's courtyard setting."
          },
          {
            "id": "ib-d7-q2",
            "skill": "comprehension",
            "prompt": "How did Zoe and Malik's joint proposal satisfy both constituencies?",
            "choices": [
              "It split the grant equally over two separate academic years.",
              "It replaced the bike racks with portable battery packs for commuters.",
              "It integrated both bike racks and solar benches into one under-budget pavilion.",
              "It transferred final design authority from the council to the principal."
            ],
            "correctIndex": 2,
            "hint": "Read the opening sentence of paragraph 3.",
            "explanation": "Paragraph 3 details a 'sheltered pavilion housing twelve bike racks along the edge and two solar-powered benches inside' that stays under budget.",
            "trap": "Choice A invents a multi-year compromise not found anywhere in the passage."
          },
          {
            "id": "ib-d7-q3",
            "skill": "inference",
            "prompt": "What does Malik's final remark to the council president imply?",
            "choices": [
              "The president previously opposed funding either courtyard project.",
              "The next procedural step now depends on the president initiating the vote.",
              "Malik expects the president to rewrite the architectural sketch.",
              "Zoe and Malik are still negotiating the pavilion's total cost."
            ],
            "correctIndex": 1,
            "hint": "Focus on the meaning of 'the ball is in your court' and the words immediately following it.",
            "explanation": "By saying 'the ball is in your court to call the vote,' Malik signals that he and Zoe have completed their compromise and the president now holds responsibility for moving forward.",
            "trap": "Choice C wrongly assumes the president must alter the plan rather than simply bring it to a vote."
          },
          {
            "id": "ib-d7-q4",
            "skill": "rhetoric",
            "prompt": "A student summarizing this debate in a civics essay writes: \"Although the delegates did not see eye to eye initially, they agreed to meet halfway.\" Which revision maintains the same meaning in a formal academic register?",
            "choices": [
              "Although the delegates hated staring at each other initially, they walked to the center.",
              "Although the delegates refused to speak up initially, they flipped a coin.",
              "Although the delegates could not agree on lunch initially, they split the check.",
              "Although the delegates held opposing views initially, they reached a mutual compromise."
            ],
            "correctIndex": 3,
            "hint": "Look for formal equivalents for both 'did not see eye to eye' and 'meet halfway.'",
            "explanation": "'Held opposing views' and 'reached a mutual compromise' faithfully translate both idioms into clear, formal civic writing.",
            "trap": "Choice A uses absurdly literal phrasing ('staring at each other', 'walked to the center')."
          }
        ]
      },
      {
        "id": "ib-d8",
        "dayNumber": 8,
        "title": "Track Championship Comeback",
        "idioms": [
          {
            "id": "ib36",
            "idiom": "throw in the towel",
            "category": "Resilience",
            "meaning": "To admit defeat and quit trying after facing difficulty or setbacks.",
            "satEquivalent": "concede defeat and abandon the effort",
            "origin": "Borrowed from boxing, where a trainer literally tosses a towel into the ring to stop a match for an exhausted fighter.",
            "example": "Despite trailing by ten points in the third quarter, the underdog squad refused to throw in the towel.",
            "tip": "Contrast 'throw in the towel' (quitting permanently in defeat) with 'call it a day' (pausing work until tomorrow)."
          },
          {
            "id": "ib37",
            "idiom": "get cold feet",
            "category": "Confidence",
            "meaning": "To suddenly lose courage or hesitate nervously right before doing something challenging.",
            "satEquivalent": "experience sudden trepidation",
            "origin": "Popularized in late nineteenth-century American English, possibly linked to the physical chill of nervous hesitation.",
            "example": "Standing at the edge of the high diving board, Sam briefly got cold feet before taking a deep breath.",
            "tip": "On SAT reading items, 'get cold feet' signals pre-action anxiety rather than physical temperature."
          },
          {
            "id": "ib38",
            "idiom": "second wind",
            "category": "Stamina",
            "meaning": "A renewed burst of physical energy or mental determination after initial exhaustion.",
            "satEquivalent": "a renewed surge of stamina",
            "origin": "Originates in nineteenth-century endurance athletics, describing runners whose breathing steadies mid-race.",
            "example": "Entering the final mile of the charity run, Aisha caught her second wind and lengthened her stride.",
            "tip": "Notice that 'second wind' applies both to physical sports and to renewed focus during long intellectual tasks."
          },
          {
            "id": "ib39",
            "idiom": "neck and neck",
            "category": "Competition",
            "meaning": "Evenly matched in a race or contest, with neither competitor holding a clear lead.",
            "satEquivalent": "virtually tied in close contention",
            "origin": "Comes from horse racing, when two thoroughbreds gallop down the homestretch with their necks aligned.",
            "example": "With two ballots left to count, the rival proposals remained neck and neck.",
            "tip": "In SAT data or narrative passages, 'neck and neck' indicates near-parity, not that one side is comfortably ahead."
          },
          {
            "id": "ib40",
            "idiom": "against all odds",
            "category": "Resilience",
            "meaning": "Succeeding despite overwhelming obstacles or a very low probability of victory.",
            "satEquivalent": "despite formidable obstacles",
            "origin": "Derived from betting odds, where winning when probabilities are stacked heavily against you defies expectations.",
            "example": "Recovering from a spring ankle sprain, the sophomore qualified for nationals against all odds.",
            "tip": "In Rhetoric questions, ensure formal replacements like 'despite severe improbability' preserve the sense of overcoming adversity."
          }
        ],
        "story": {
          "title": "The Final Bell Lap",
          "genre": "Sports Narrative",
          "paragraphs": [
            "Six months after a fractured collarbone sidelined him for half the track season, Darius crouched behind the starting line of the regional 800-meter final. Looking down the lane at taller, undefeated seniors, he momentarily {{ib37|got cold feet}}, wondering whether returning so soon had been reckless. Still, when the starter's pistol cracked, he drove forward with the pack.",
            "At the end of the first lap, Darius lagged in fifth place, his lungs burning in the humid May air. A quiet voice tempted him to ease up and {{ib36|throw in the towel}}, settling for a safe finish. Instead, hearing his coach clap rhythmically from the infield, he relaxed his shoulders and caught a sudden {{ib38|second wind}} along the backstretch.",
            "Passing two fading runners around the final curve, Darius pulled {{ib39|neck and neck}} with the defending champion fifty meters from the tape. Every stride demanded everything he had trained for during lonely physical-therapy mornings. Leaning cleanly at the line, Darius crossed two hundredths of a second ahead—claiming the regional medal {{ib40|against all odds}}."
          ]
        },
        "questions": [
          {
            "id": "ib-d8-q1",
            "skill": "words-in-context",
            "prompt": "In paragraph 1, saying that Darius momentarily \"got cold feet\" means that he",
            "choices": [
              "forgot to warm up his legs before the starting pistol.",
              "felt chilly because of the cool spring weather on the track.",
              "suffered a sharp recurrence of pain from his earlier injury.",
              "experienced a brief surge of self-doubt right before the race began."
            ],
            "correctIndex": 3,
            "hint": "Read the clause immediately following the idiom: 'wondering whether returning so soon had been reckless.'",
            "explanation": "Darius's sudden doubt as he faces taller, undefeated seniors illustrates the figurative meaning of 'get cold feet'—nervous hesitation before a challenge.",
            "trap": "Choice B misinterprets 'cold' literally, contradicting paragraph 2's mention of 'humid May air.'"
          },
          {
            "id": "ib-d8-q2",
            "skill": "comprehension",
            "prompt": "What helped trigger Darius's surge of renewed energy during the second lap?",
            "choices": [
              "Hearing his coach's rhythmic clapping and relaxing his shoulders",
              "Realizing the defending champion had tripped on the final curve",
              "Conserving energy by walking through the first two hundred meters",
              "Switching into a faster lane after the first lap ended"
            ],
            "correctIndex": 0,
            "hint": "Check the third sentence of paragraph 2.",
            "explanation": "Paragraph 2 states that upon 'hearing his coach clap rhythmically from the infield, he relaxed his shoulders and caught a sudden second wind.'",
            "trap": "Choice B invents an opponent's mistake; the text says two other runners faded, not that the champion tripped."
          },
          {
            "id": "ib-d8-q3",
            "skill": "inference",
            "prompt": "Why does the narrator characterize Darius's victory as happening \"against all odds\"?",
            "choices": [
              "Darius had never competed in an 800-meter race before that afternoon.",
              "The judges initially miscalculated the finishing times by two hundredths of a second.",
              "He overcame a major mid-season injury to defeat experienced, undefeated rivals.",
              "The humid May weather forced most of the other finalists to drop out."
            ],
            "correctIndex": 2,
            "hint": "Combine the background in paragraph 1 with his preparation mentioned in paragraph 3.",
            "explanation": "Darius missed half the season with a fractured collarbone and faced undefeated seniors, making his narrow regional victory a triumph over steep obstacles.",
            "trap": "Choice D contradicts the text; the other runners stayed in the race, and the finish was decided by 0.02 seconds."
          },
          {
            "id": "ib-d8-q4",
            "skill": "rhetoric",
            "prompt": "A sports historian writes: \"Entering the final stretch, the two sprinters ran neck and neck.\" Which revision best fits an academic biomechanics paper while preserving the exact meaning?",
            "choices": [
              "Entering the final stretch, the two sprinters collided shoulder to shoulder.",
              "Entering the final stretch, the two sprinters remained virtually tied.",
              "Entering the final stretch, the two sprinters threw in the towel.",
              "Entering the final stretch, the two sprinters held a commanding margin."
            ],
            "correctIndex": 1,
            "hint": "Choose the concise formal phrase expressing an even contest.",
            "explanation": "'Remained virtually tied' accurately and formally expresses the meaning of 'neck and neck' without informal imagery.",
            "trap": "Choice A implies physical collision, while Choice D contradicts the idiom by claiming a wide lead."
          }
        ]
      },
      {
        "id": "ib-d9",
        "dayNumber": 9,
        "title": "Grandma's Secret Recipe",
        "idioms": [
          {
            "id": "ib41",
            "idiom": "piece by piece",
            "category": "Process",
            "meaning": "Gradually and methodically, one small part or step at a time.",
            "satEquivalent": "incrementally and methodically",
            "origin": "Straightforward English construction emphasizing patient assembly or reconstruction from individual elements.",
            "example": "Piece by piece, the archivist restored the faded 1920s neighborhood map.",
            "tip": "On the SAT, 'piece by piece' often signals careful, incremental progress in contrast to sudden breakthroughs."
          },
          {
            "id": "ib42",
            "idiom": "from scratch",
            "category": "Creation",
            "meaning": "From the very beginning, using raw basic ingredients or materials rather than pre-made shortcuts.",
            "satEquivalent": "entirely from foundational components",
            "origin": "Derived from nineteenth-century footraces where competitors without a head start began at the 'scratch' line drawn in dirt.",
            "example": "Rather than buying bottled broth, Grandma simmered roasted ginger and bones from scratch.",
            "tip": "In both culinary and technical SAT contexts, 'from scratch' means starting with zero prebuilt components."
          },
          {
            "id": "ib43",
            "idiom": "hit the spot",
            "category": "Satisfaction",
            "meaning": "To satisfy a craving, hunger, or need completely and pleasantly.",
            "satEquivalent": "provide complete satisfaction",
            "origin": "Borrowed from archery and marksmanship, where an arrow hitting the exact target center brings immediate fulfillment.",
            "example": "After shoveling snow for an hour, a steaming bowl of lentil soup really hit the spot.",
            "tip": "This idiom is warm and colloquial; replace it with 'proved deeply restorative' or 'fully satisfied' in formal prose."
          },
          {
            "id": "ib44",
            "idiom": "take it easy",
            "category": "Pacing",
            "meaning": "To relax, slow down, or avoid excessive strain and hurry.",
            "satEquivalent": "proceed at a measured, unhurried pace",
            "origin": "Long-standing English expression encouraging calm effort or rest rather than frantic exertion.",
            "example": "The physical therapist advised the hiker to take it easy for a week after twisting his knee.",
            "tip": "Pay attention to context: 'take it easy' can mean 'rest physically,' 'calm down,' or 'work without rushing.'"
          },
          {
            "id": "ib45",
            "idiom": "in a nutshell",
            "category": "Communication",
            "meaning": "Expressed as briefly and concisely as possible, capturing only the essential core.",
            "satEquivalent": "summarized concisely",
            "origin": "Inspired by Pliny the Elder's ancient anecdote of a miniature copy of Homer's 'Iliad' small enough to fit inside a walnut shell.",
            "example": "In a nutshell, the experiment proved that cooler storage slows fruit ripening.",
            "tip": "SAT Rhetoric transitions prefer 'in brief,' 'in summary,' or 'concisely stated' over 'in a nutshell'."
          }
        ],
        "story": {
          "title": "Simmering Memory",
          "genre": "Family Memoir",
          "paragraphs": [
            "Every winter solstice, my grandmother cooked her famous tamarind lentil stew without ever opening a printed cookbook. Determined to preserve the dish before I left for college, I stood beside the stove with a notepad, recording her method {{ib41|piece by piece}} as she toasted cumin seeds and peeled fresh garlic. She never touched canned stock; everything had to be built {{ib42|from scratch}}.",
            "When I tried rushing the onions over high flame, Grandma gently lowered the dial and tapped my wrist with a wooden spoon. \"{{ib44|Take it easy}},\" she laughed. \"A hurried pot tastes sharp, but a patient pot tastes round.\" Under her steady gaze, the kitchen filled with warm spice while the lentils softened slowly.",
            "An hour later, snow dusted the windowpanes as we ladled bowls at the kitchen table. The first tangy, savory spoonful immediately {{ib43|hit the spot}}, chasing away the December chill. Closing my sauce-splattered notebook, I realized Grandma's culinary philosophy {{ib45|in a nutshell}}: good ingredients matter, yet unhurried attention is the true secret spice."
          ]
        },
        "questions": [
          {
            "id": "ib-d9-q1",
            "skill": "words-in-context",
            "prompt": "In paragraph 3, what does the narrator mean by saying the first spoonful \"hit the spot\"?",
            "choices": [
              "It spilled directly onto the sauce-splattered notebook.",
              "It completely satisfied the narrator's craving and warmth on a cold day.",
              "It proved that the onions had cooked slightly too quickly.",
              "It reminded the narrator to add extra salt before serving."
            ],
            "correctIndex": 1,
            "hint": "Notice the next phrase—'chasing away the December chill'—for context.",
            "explanation": "The tangy, savory stew completely satisfied the narrator and warmed them against the snow outside, illustrating the exact meaning of 'hit the spot.'",
            "trap": "Choice A is a literal trap associating 'spot' with a stain on the notebook."
          },
          {
            "id": "ib-d9-q2",
            "skill": "comprehension",
            "prompt": "Why did the narrator stand beside the stove with a notepad?",
            "choices": [
              "To document Grandma's unwritten recipe step by step before leaving for college",
              "To compare Grandma's stew against a printed winter cookbook",
              "To time how quickly canned stock could replace roasted spices",
              "To calculate the exact grocery budget for a winter solstice dinner"
            ],
            "correctIndex": 0,
            "hint": "Check the second sentence of paragraph 1.",
            "explanation": "Grandma never used a printed cookbook, so the narrator wanted to preserve the recipe 'before I left for college' by recording it piece by piece.",
            "trap": "Choice C contradicts paragraph 1, which explicitly says Grandma 'never touched canned stock.'"
          },
          {
            "id": "ib-d9-q3",
            "skill": "inference",
            "prompt": "What does Grandma's contrast between a \"hurried pot\" and a \"patient pot\" suggest about her view of cooking?",
            "choices": [
              "Expensive cookware is more important than fresh garlic or spices.",
              "Cooking over high heat is always necessary for winter stews.",
              "Exact written measurements eliminate the need to watch the stove.",
              "Flavor develops best through gentle heat and unhurried care."
            ],
            "correctIndex": 3,
            "hint": "Connect Grandma's quote in paragraph 2 with the narrator's summary in paragraph 3.",
            "explanation": "Grandma lowers the flame and explains that rushing creates a 'sharp' taste while patience yields a 'round' flavor, showing she values deliberate, attentive cooking.",
            "trap": "Choice C runs counter to Grandma's entire habit of cooking by feel without a printed cookbook."
          },
          {
            "id": "ib-d9-q4",
            "skill": "rhetoric",
            "prompt": "A food historian wants to include this concluding sentence in a journal article: \"In a nutshell, slow simmering transforms simple legumes into a complex dish.\" Which transition best replaces \"In a nutshell\" for formal academic style?",
            "choices": [
              "Long story short,",
              "Inside the walnut,",
              "In summary,",
              "To hit the spot,"
            ],
            "correctIndex": 2,
            "hint": "Select the standard formal transition used to introduce a concise conclusion.",
            "explanation": "'In summary,' cleanly preserves the summarizing function of 'in a nutshell' while matching the formal register of a scholarly journal.",
            "trap": "Choice A is still informal, Choice B is literal, and Choice D substitutes an unrelated idiom."
          }
        ]
      },
      {
        "id": "ib-d10",
        "dayNumber": 10,
        "title": "Neighborhood Book Swap",
        "idioms": [
          {
            "id": "ib46",
            "idiom": "judge a book by its cover",
            "category": "Perspective",
            "meaning": "To form an opinion about someone or something based solely on outward appearance rather than deeper substance.",
            "satEquivalent": "evaluate solely on superficial appearance",
            "origin": "Echoes a nineteenth-century proverb popularized in George Eliot's 'The Mill on the Floss' and later American usage.",
            "example": "The tiny corner bookstore looked plain outside, proving you should never judge a book by its cover.",
            "tip": "On the SAT, this idiom often connects to themes of prejudice, hidden depth, or misleading first impressions."
          },
          {
            "id": "ib47",
            "idiom": "word of mouth",
            "category": "Communication",
            "meaning": "Information or recommendations spread informally through spoken conversation from person to person.",
            "satEquivalent": "informal interpersonal recommendation",
            "origin": "Recorded since the 1500s to distinguish spoken transmission from written proclamations or advertisements.",
            "example": "Without buying a single billboard, the student bakery sold out daily through word of mouth.",
            "tip": "In SAT social science passages, 'word of mouth' represents organic social diffusion rather than paid marketing."
          },
          {
            "id": "ib48",
            "idiom": "lend a hand",
            "category": "Support",
            "meaning": "To offer practical help or assistance with a task.",
            "satEquivalent": "provide practical assistance",
            "origin": "An ancient metaphor equating one's hand with active labor and cooperative support.",
            "example": "Several neighbors stopped by early Saturday to lend a hand setting up folding tables.",
            "tip": "When editing for formal tone, replace 'lend a hand' with concise verbs like 'assist' or 'aid'."
          },
          {
            "id": "ib49",
            "idiom": "on cloud nine",
            "category": "Joy",
            "meaning": "Feeling extraordinarily happy, elated, or euphoric.",
            "satEquivalent": "deeply elated",
            "origin": "Popularized in the 1950s, often associated with the U.S. Weather Bureau's high, towering cumulonimbus 'Cloud 9' classification.",
            "example": "When her short story won first place in the city contest, Amira was on cloud nine all week.",
            "tip": "Because 'on cloud nine' is vividly idiomatic, SAT Rhetoric items usually replace it with 'elated' or 'overjoyed' in objective reporting."
          },
          {
            "id": "ib50",
            "idiom": "actions speak louder than words",
            "category": "Character",
            "meaning": "What a person actually does reveals their true intentions and values far more reliably than what they merely say.",
            "satEquivalent": "deeds demonstrate character more reliably than promises",
            "origin": "Traced to seventeenth-century English proverbs and popularized in America by Abraham Lincoln and early moralists.",
            "example": "He rarely boasted about community service, yet his weekly tutoring proved that actions speak louder than words.",
            "tip": "On SAT Reading passages, watch for contrasts between a character's grand claims and concrete behavior."
          }
        ],
        "story": {
          "title": "Shelves on Elm Street",
          "genre": "Community Narrative",
          "paragraphs": [
            "When Sofia painted a weathered cedar cabinet to start a free Elm Street book swap, a few passersby doubted anyone would use it. The chipped hinges and faded roof looked modest, yet Sofia reminded her skeptical cousin never to {{ib46|judge a book by its cover}}—inside, she had lined the shelves with crisp mysteries, biographies, and bilingual picture books.",
            "She printed no glossy flyers, relying solely on {{ib47|word of mouth}} among dog walkers, retirees, and parents waiting at the bus stop. Two days later, her quiet neighbor Mr. Patel—who rarely lingered for small talk—arrived with a drill, fresh brass latches, and two crates of astronomy paperbacks to {{ib48|lend a hand}}. Watching him reinforce the roof before an afternoon storm proved to Sofia that {{ib50|actions speak louder than words}}.",
            "By Sunday evening, nearly forty titles had traded hands, and a second-grader left a crayon thank-you note tucked inside a dinosaur encyclopedia. Reading the child's message on her porch steps, Sofia felt {{ib49|on cloud nine}}, already planning a bench beside the cabinet for summer readers."
          ]
        },
        "questions": [
          {
            "id": "ib-d10-q1",
            "skill": "words-in-context",
            "prompt": "In paragraph 2, how did awareness of Sofia's book swap spread across Elm Street?",
            "choices": [
              "Through paid advertisements placed on local transit buses",
              "Through glossy flyers distributed at the elementary school",
              "Through informal conversations among neighborhood residents",
              "Through a formal announcement posted by the city library"
            ],
            "correctIndex": 2,
            "hint": "Check the meaning of 'word of mouth' and the list of neighbors mentioned in the same sentence.",
            "explanation": "Sofia 'printed no glossy flyers, relying solely on word of mouth among dog walkers, retirees, and parents,' meaning residents spread the news informally by speaking with one another.",
            "trap": "Choice B directly contradicts the passage's statement that she 'printed no glossy flyers.'"
          },
          {
            "id": "ib-d10-q2",
            "skill": "comprehension",
            "prompt": "What specific contribution did Mr. Patel make to the book swap?",
            "choices": [
              "He painted a mural across the faded cedar roof.",
              "He donated a wooden bench for summer readers.",
              "He wrote a crayon thank-you note inside an astronomy book.",
              "He repaired the cabinet with brass latches, reinforced the roof, and donated paperbacks."
            ],
            "correctIndex": 3,
            "hint": "Look at the details about Mr. Patel in the second half of paragraph 2.",
            "explanation": "Paragraph 2 notes that Mr. Patel brought 'a drill, fresh brass latches, and two crates of astronomy paperbacks' and reinforced the roof before the storm.",
            "trap": "Choice B confuses Mr. Patel's actions with Sofia's future plan in paragraph 3."
          },
          {
            "id": "ib-d10-q3",
            "skill": "inference",
            "prompt": "Why does Mr. Patel's behavior illustrate the proverb \"actions speak louder than words\"?",
            "choices": [
              "Although he seldom engaged in casual conversation, his practical support showed strong generosity.",
              "He gave an inspiring public speech encouraging neighbors to donate books.",
              "He argued loudly with Sofia's skeptical cousin about repairing the hinges.",
              "He promised to build a larger library branch next year instead of helping immediately."
            ],
            "correctIndex": 0,
            "hint": "Contrast how Mr. Patel is described ('quiet neighbor... who rarely lingered for small talk') with what he actually did.",
            "explanation": "Even though Mr. Patel was quiet and rarely chatted, bringing tools, brass latches, and two crates of books demonstrated genuine care through concrete deeds.",
            "trap": "Choices B and C contradict Mr. Patel's quiet, unassuming personality as described in the text."
          },
          {
            "id": "ib-d10-q4",
            "skill": "rhetoric",
            "prompt": "A community newsletter editor wants to revise the sentence \"Sofia was on cloud nine when forty books circulated in the first week\" into a more objective journalistic tone. Which choice is best?",
            "choices": [
              "Sofia floated into the stratosphere when forty books circulated in the first week.",
              "Sofia was delighted when forty books circulated in the first week.",
              "Sofia judged the books by their covers when forty books circulated in the first week.",
              "Sofia was totally hyped when forty books circulated in the first week."
            ],
            "correctIndex": 1,
            "hint": "Eliminate slang, figurative hyperbole, and unrelated idioms to find crisp journalistic diction.",
            "explanation": "'Delighted' accurately conveys Sofia's strong happiness in a clean, objective newsletter style without casual or exaggerated phrasing.",
            "trap": "Choice A replaces one figurative expression with dramatic hyperbole, and Choice D uses informal slang ('totally hyped')."
          }
        ]
      }
    ]
  };
})();
