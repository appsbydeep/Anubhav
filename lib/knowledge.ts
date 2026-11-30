export const languages = ["English", "Hindi", "Telugu", "Tamil"] as const;
export type Language = (typeof languages)[number];
export const languageCodes: Record<Language, string> = {
  English: "en-IN",
  Hindi: "hi-IN",
  Telugu: "te-IN",
  Tamil: "ta-IN",
};
export const categories = ["Personal", "Cultural", "Professional"] as const;
export type Category = (typeof categories)[number];
export type Section = { title: string; items: string[]; source?: string };
export type Turn = { question: string; answer?: string; audio?: string };
export type ExampleQA = { question: string; answer: string; source: string };
export type Knowledge = {
  id: string;
  title: string;
  description: string;
  category: Category;
  language: Language;
  date: string;
  sample: boolean;
  image?: string;
  expert?: string;
  context?: string;
  sections: Section[];
  insights: string[];
  missing: string[];
  turns: Turn[];
  example?: { question: string; answer: string; section: string };
  examples?: ExampleQA[];
};
export const prompts: Record<Language, string[]> = {
  English: [
    "What knowledge would you like to preserve today?",
    "Can you describe the process in your own words?",
    "What have you learned from experience that a beginner might miss?",
  ],
  Hindi: [
    "आज आप किस ज्ञान को सहेजना चाहेंगे?",
    "क्या आप अपने शब्दों में इस प्रक्रिया का वर्णन कर सकते हैं?",
    "अनुभव से आपने ऐसा क्या सीखा है जो किसी नए व्यक्ति को पता न हो?",
  ],
  Telugu: [
    "ఈ రోజు మీరు ఏ జ్ఞానాన్ని భద్రపరచాలనుకుంటున్నారు?",
    "ఈ ప్రక్రియను మీ మాటల్లో వివరిస్తారా?",
    "కొత్తవారు గమనించని ఏ విషయం మీరు అనుభవంతో నేర్చుకున్నారు?",
  ],
  Tamil: [
    "இன்று நீங்கள் எந்த அறிவைப் பாதுகாக்க விரும்புகிறீர்கள்?",
    "இந்தச் செயல்முறையை உங்கள் சொந்த வார்த்தைகளில் விளக்க முடியுமா?",
    "ஒரு தொடக்கநிலையாளர் கவனிக்காத எந்த விஷயத்தை நீங்கள் அனுபவத்தில் கற்றீர்கள்?",
  ],
};
export const samples: Knowledge[] = [
  {
    id: "andhra-mango-pickle",
    title: "Traditional Andhra Mango Pickle",
    description:
      "A family’s avakaya recipe, passed down through summer afternoons in an Andhra kitchen.",
    category: "Personal",
    language: "Telugu",
    date: "2026-05-12",
    sample: true,
    image: "/images/pickle.webp",
    expert: "Lakshmi, a home cook in Andhra Pradesh (illustrative profile)",
    context:
      "45 years of seasonal summer avakaya preparation in coastal Andhra Pradesh, learned beside her mother each May.",
    sections: [
      {
        title: "Ingredients & preparation tools",
        items: [
          "Firm, sour raw mangoes (such as Jalalu or Collector varieties), coarsely ground mustard seeds, red chilli powder, crystal salt and cold-pressed sesame oil.",
          "Clean, sun-dried stoneware jars (jaadi), dry steel mixing bowls and dry wooden spoons.",
        ],
        source: "Interview turns 1 & 2",
      },
      {
        title: "Preparation method",
        items: [
          "Wash whole raw mangoes and wipe every fruit thoroughly with a dry cotton cloth before cutting.",
          "Cut mangoes with the inner seed shell intact, toss first with sesame oil to coat the cut faces, then fold in ground mustard, chilli powder and salt.",
        ],
        source: "Interview turn 2",
      },
      {
        title: "Sensory judgment & traditional techniques",
        items: [
          "Press the mango skin gently near the stem: it should resist a thumbnail without giving way, showing crisp flesh inside.",
          "Wait until the third day after mixing to check whether oil rises evenly to the top before sealing the jar.",
        ],
        source: "Interview turns 1 & 3",
      },
      {
        title: "Common mistakes & lessons learned",
        items: [
          "Starting with a slightly damp mixing bowl or wet ladle introduces hidden moisture that spoils the batch within weeks.",
          "Using overly ripe mangoes softens the pieces prematurely and turns the spice paste watery.",
        ],
        source: "Interview turn 3",
      },
    ],
    insights: [
      "Choosing mangoes by touch near the stem reveals firmness more reliably than skin colour alone.",
      "Coating cut pieces in a thin sheen of sesame oil before adding dry spices helps the masala cling without clumping.",
    ],
    missing: [
      "Exact regional gram ratios, jar storage temperature and multi-month shelf life were not captured.",
    ],
    turns: [
      {
        question: prompts.English[0],
        answer:
          "I want to preserve our family’s Andhra mango pickle. We call it avakaya. Every summer we choose firm, sour mangoes by pressing near the stem—if a thumbnail does not sink in, the flesh stays crisp.",
      },
      {
        question: prompts.English[1],
        answer:
          "We wash and wipe the mangoes completely dry, cut them with the seed shell intact, coat the pieces lightly with sesame oil first, and then mix in ground mustard seeds, chilli powder and salt.",
      },
      {
        question: prompts.English[2],
        answer:
          "Lay out dry bowls and spoons before opening the spice jars. Even a single damp mixing bowl can introduce moisture and spoil the whole jar, so I always sun-dry the vessels first and check if oil rises by the third day.",
      },
    ],
    examples: [
      {
        question: "How does the family test whether a mango is firm enough?",
        answer:
          "Lakshmi presses near the stem: if a thumbnail does not sink in, the mango flesh will stay crisp in the pickle.",
        source: "Interview turn 1 · Sensory judgment & traditional techniques",
      },
      {
        question: "Why does she coat the cut pieces in sesame oil before adding spices?",
        answer:
          "She coats the pieces lightly with sesame oil first before mixing in ground mustard seeds, chilli powder and salt so the spices adhere cleanly.",
        source: "Interview turn 2 · Preparation method",
      },
      {
        question: "What common mistake spoils a batch of avakaya?",
        answer:
          "Starting with a damp mixing bowl or wet spoon introduces moisture that can spoil the whole jar, so she sun-dries vessels beforehand.",
        source: "Interview turn 3 · Common mistakes & lessons learned",
      },
    ],
  },
  {
    id: "grandmothers-family-recipes",
    title: "Grandmother's Family Recipes",
    description:
      "Slow-cooked festive dal and hand-roasted spice blends remembered by aroma, sound and texture.",
    category: "Personal",
    language: "Hindi",
    date: "2026-05-11",
    sample: true,
    image: "/images/grandma-recipe.webp",
    expert: "Kamla Devi, a family matriarch in Jaipur (illustrative profile)",
    context:
      "Five decades of everyday and festival home cooking in a joint household without printed recipe books.",
    sections: [
      {
        title: "Core ingredients & pantry",
        items: [
          "Whole cumin, green cardamom, cloves, black peppercorns, dried red chillies, homemade clarified butter (ghee) and stone-ground turmeric.",
          "Whole split lentils soaked in room-temperature water and drained just before cooking.",
        ],
        source: "Interview turn 1",
      },
      {
        title: "Slow-cooking preparation method",
        items: [
          "Warm heavy-bottomed earthen or brass cookware slowly so whole spices release oils without scorching.",
          "Finish the simmered dish with a brief tempering (tadka) of ghee, crushed garlic and roasted cumin poured in right before serving.",
        ],
        source: "Interview turns 2 & 3",
      },
      {
        title: "Aroma & texture cues",
        items: [
          "When grinding wet masala on a stone slab (sil-batta), stop adding water as soon as the paste turns glossy and holds a soft peak.",
          "Take the spice base off the flame when the ghee separates at the edges and the sharp raw onion smell turns sweet.",
        ],
        source: "Interview turns 2 & 3",
      },
      {
        title: "Common mistakes & lessons learned",
        items: [
          "Rushing the spice base on high heat chars the outer paste while leaving raw turmeric taste underneath.",
          "Adding salt too early to soaked lentils can tighten their skins and prolong simmering.",
        ],
        source: "Interview turn 3",
      },
    ],
    insights: [
      "Cooking by smell and oil separation lets a home cook adjust for seasonal differences in onions, tomatoes and fresh spices.",
    ],
    missing: [
      "Exact flame timings and serving-size conversions for modern induction stoves were not captured.",
    ],
    turns: [
      {
        question:
          "What family cooking knowledge do you most want your grandchildren to keep?",
        answer:
          "Our Sunday festive dal and hand-ground masala. My granddaughters ask for spoon measurements, but our kitchen works by whole spices in ghee and stone-ground pastes.",
      },
      {
        question:
          "When you grind the masala on the stone slab and roast it, how do you know it is ready?",
        answer:
          "On the sil-batta, I add only drops of water until the paste looks glossy and holds a soft peak. In the pan, I wait until the sharp smell turns sweet and little beads of ghee separate along the edges.",
      },
      {
        question:
          "What happens if someone tries to hurry that step on a high flame?",
        answer:
          "The paste burns on the outside while staying raw inside. Also, never salt soaked lentils at the start—wait until they soften, or the skins stay tough, and pour the hot ghee tadka only at the end.",
      },
    ],
    examples: [
      {
        question: "How does Kamla Devi know the roasted spice base is ready?",
        answer:
          "She waits until the sharp raw smell turns sweet and little beads of ghee separate along the edges of the pan.",
        source: "Interview turn 2 · Aroma & texture cues",
      },
      {
        question: "Why should water be added sparingly on a grinding stone?",
        answer:
          "Adding only drops of water lets the paste turn glossy and hold a soft peak instead of turning watery.",
        source: "Interview turn 2 · Aroma & texture cues",
      },
      {
        question: "When should salt be added to soaked lentils?",
        answer:
          "Wait until the lentils soften before salting them, because salting at the start keeps the skins tough.",
        source: "Interview turn 3 · Common mistakes & lessons learned",
      },
    ],
  },
  {
    id: "family-history-and-memories",
    title: "Family History and Memories",
    description:
      "Oral chronicles of 1960s railway-colony life, family migrations and keepsake photographs.",
    category: "Personal",
    language: "English",
    date: "2026-05-10",
    sample: true,
    image: "/images/family-memories.webp",
    expert:
      "Josephine Fernandes, retired railway clerk’s daughter in Hubballi (illustrative profile)",
    context:
      "Documenting three generations of family transfers, letters and community traditions before older relatives’ memories fade.",
    sections: [
      {
        title: "Family roots & places",
        items: [
          "The family moved across four railway junctions between Goa, Hubballi and Secunderabad between 1958 and 1979.",
          "Neighbors in the railway quarters shared festival sweets, spare school textbooks and garden cuttings.",
        ],
        source: "Interview turns 1 & 2",
      },
      {
        title: "Stories & keepsakes",
        items: [
          "A tin trunk of inland letter cards preserved postmarks that dated every job transfer and birth announcement.",
          "A 1964 group photograph outside the station clock tower marks the last gathering before the eldest brother moved abroad.",
        ],
        source: "Interview turn 2",
      },
      {
        title: "Lessons passed down",
        items: [
          "Label the back of old family photographs in pencil with full names, place and year while elders are still around to recognise faces.",
          "Keep handwritten letters paired with the story behind why each letter mattered.",
        ],
        source: "Interview turn 3",
      },
      {
        title: "Common mistakes when preserving memories",
        items: [
          "Waiting for a quiet holiday to record elders’ stories often means dates and maiden names are forgotten.",
          "Using ballpoint ink on the back of fragile prints can bleed through or indent the photograph surface.",
        ],
        source: "Interview turn 3",
      },
    ],
    insights: [
      "Holding a single photograph or handwritten letter during a voice interview triggers far more specific memories than broad questions.",
    ],
    missing: [
      "Exact street addresses of two early rented homes and cousin birth years remain unconfirmed.",
    ],
    turns: [
      {
        question:
          "Which chapters of your family’s history would you like to preserve first?",
        answer:
          "Our years growing up in the railway quarters between 1958 and 1979, moving between Goa, Hubballi and Secunderabad whenever my father was transferred.",
      },
      {
        question:
          "You mentioned an old tin trunk—what specific keepsakes inside carry the clearest stories?",
        answer:
          "Blue inland letter cards with postmarks that date every transfer, and a 1964 photograph by the station clock tower—the last day all six siblings stood together before my eldest brother left.",
      },
      {
        question:
          "What advice would you give younger relatives trying to archive old albums?",
        answer:
          "Do not wait for a big reunion, and never write on the back of a print with a hard ballpoint pen because it dents the photo. Use a soft pencil to note full names, places and years right away.",
      },
    ],
    examples: [
      {
        question: "How did the family reconstruct exact dates of past moves?",
        answer:
          "Postmarks on blue inland letter cards kept in an old tin trunk dated every job transfer and birth announcement.",
        source: "Interview turn 2 · Stories & keepsakes",
      },
      {
        question: "What does the 1964 clock-tower photograph represent?",
        answer:
          "It marks the last day all six siblings stood together before the eldest brother moved abroad.",
        source: "Interview turn 2 · Stories & keepsakes",
      },
      {
        question: "Why does Josephine warn against ballpoint pens on photo backs?",
        answer:
          "Hard ballpoint ink dents or bleeds into the print; she recommends noting names, places and years with a soft pencil.",
        source: "Interview turn 3 · Common mistakes when preserving memories",
      },
    ],
  },
  {
    id: "home-gardening-experience",
    title: "Home Gardening Experience",
    description:
      "Growing curry leaves, native chillies and monsoon greens on an urban Indian terrace.",
    category: "Personal",
    language: "Tamil",
    date: "2026-05-08",
    sample: true,
    image: "/images/home-garden.webp",
    expert:
      "Sundaram, an urban terrace gardener in Coimbatore (illustrative profile)",
    context:
      "18 years cultivating kitchen herbs and seasonal vegetables in terracotta pots and upcycled grow bags.",
    sections: [
      {
        title: "Soil mix & container setup",
        items: [
          "Mix equal parts red garden loam, aged cow-dung compost and coarse cocopeat or river sand so monsoon rain drains freely.",
          "Elevate pots on two flat bricks so excess water never pools against terrace waterproofing.",
        ],
        source: "Interview turn 1",
      },
      {
        title: "Watering & seasonal rhythms",
        items: [
          "Check moisture two inches below the soil surface with a finger before watering; surface dryness in afternoon sun can mislead.",
          "Water early in the morning in peak summer so leaves dry before dusk.",
        ],
        source: "Interview turn 2",
      },
      {
        title: "Practical observations & natural care",
        items: [
          "Pinching the top growing tip of young curry-leaf and tulsi shoots encourages bushier side branches.",
          "Rotate tomato and brinjal pots to fresh potting mix each season to avoid soil fatigue.",
        ],
        source: "Interview turns 2 & 3",
      },
      {
        title: "Common mistakes & lessons learned",
        items: [
          "Overwatering pots with blocked drainage holes yellows leaves and rots roots faster than under-watering.",
          "Adding fresh, uncomposted kitchen scraps directly onto pot topsoil attracts ants and warms roots unevenly.",
        ],
        source: "Interview turn 3",
      },
    ],
    insights: [
      "Finger-testing soil depth prevents the most common beginner mistake: watering damp roots just because the top crust looks dry.",
    ],
    missing: [
      "Exact terrace sun-hour logs and organic pest-spray dilution ratios were not recorded.",
    ],
    turns: [
      {
        question:
          "How did you build a reliable terrace garden that survives both summer heat and monsoon rain?",
        answer:
          "Everything starts with drainage. I mix equal parts red loam, aged compost and coarse sand in terracotta pots, and rest every pot on two flat bricks so water escapes freely.",
      },
      {
        question:
          "How do you decide when a pot actually needs water during hot afternoons?",
        answer:
          "Never judge by the dusty top crust. Push one finger two inches deep—if it still feels cool and slightly damp, wait until the next morning rather than watering again.",
      },
      {
        question:
          "What mistake do new terrace gardeners make most often?",
        answer:
          "Two things: letting drainage holes clog until roots rot and turn leaves yellow, and burying raw kitchen scraps straight into small pots instead of letting compost mature first.",
      },
    ],
    examples: [
      {
        question: "How does Sundaram check whether potted plants need water?",
        answer:
          "He pushes a finger two inches into the soil; if it still feels cool and slightly damp below the crust, he waits rather than watering.",
        source: "Interview turn 2 · Watering & seasonal rhythms",
      },
      {
        question: "Why does he place pots on flat bricks?",
        answer:
          "Resting pots on bricks lets monsoon water drain freely and keeps standing moisture off the terrace surface.",
        source: "Interview turn 1 · Soil mix & container setup",
      },
      {
        question: "What causes leaves to yellow on beginner terrace plants?",
        answer:
          "Overwatering when drainage holes clog causes root rot and yellowing leaves.",
        source: "Interview turn 3 · Common mistakes & lessons learned",
      },
    ],
  },
  {
    id: "life-lessons-retired-teacher",
    title: "Life Lessons from a Retired Teacher",
    description:
      "Classroom stories on patience, spotting quiet learners and building trust with families.",
    category: "Personal",
    language: "Hindi",
    date: "2026-05-05",
    sample: true,
    image: "/images/retired-teacher.webp",
    expert:
      "Master Harishchandra Verma, retired primary schoolteacher in Prayagraj (illustrative profile)",
    context:
      "36 years teaching multi-grade rural and town classrooms, mentoring first-generation learners.",
    sections: [
      {
        title: "Stories from the classroom",
        items: [
          "A quiet ten-year-old who froze during oral drills could explain fractions effortlessly while measuring grain at his parents’ shop.",
          "Connecting lessons to familiar market and home examples unlocked confidence faster than rote repetition.",
        ],
        source: "Interview turn 1",
      },
      {
        title: "Practical habits that worked",
        items: [
          "Greet every child by name at the doorway each morning; a brief glance reveals who arrived hungry, tired or worried.",
          "Read one student’s notebook aloud anonymously to praise clear thinking, never to embarrass mistakes.",
        ],
        source: "Interview turn 2",
      },
      {
        title: "Common mistakes & lessons learned",
        items: [
          "Mistaking silence for laziness causes teachers to overlook shy students who understand concepts deeply but fear speaking fast.",
          "Covering the syllabus on schedule without pausing for two-minute checks leaves half the class behind by mid-term.",
        ],
        source: "Interview turn 3",
      },
    ],
    insights: [
      "A student’s hesitation in class often reflects fear of being laughed at rather than inability to learn.",
    ],
    missing: [
      "Specific grade-wise reading exercises and parent-meeting agendas were not captured.",
    ],
    turns: [
      {
        question:
          "Looking back on 36 years of teaching, which lesson stays closest to your heart?",
        answer:
          "A quiet boy in my fourth class froze whenever I asked multiplication tables aloud. One afternoon I saw him tallying grain weights cleanly at his parents’ shop—he knew math, he just needed real-life examples.",
      },
      {
        question:
          "How did you spot quiet children who were struggling before exam results came out?",
        answer:
          "I stood at the classroom door every morning to greet each child by name. You notice in three seconds who looks exhausted, and I kept two minutes after each lesson for children to ask questions quietly on slate.",
      },
      {
        question:
          "What early teaching mistake did you have to unlearn?",
        answer:
          "In my first years, I equated speed with intelligence and rushed to finish the syllabus. I learned that silence is often shyness, not laziness, and pausing to check understanding saves months later.",
      },
    ],
    examples: [
      {
        question: "What changed Harishchandra’s view of the quiet student?",
        answer:
          "Seeing the boy tally grain weights effortlessly at his parents’ shop showed that real-life context unlocked his confidence.",
        source: "Interview turn 1 · Stories from the classroom",
      },
      {
        question: "How did he notice struggling students early?",
        answer:
          "He greeted every child by name at the door each morning and left two quiet minutes after lessons for questions on slate.",
        source: "Interview turn 2 · Practical habits that worked",
      },
      {
        question: "What habit from his early career did he unlearn?",
        answer:
          "Equating speed with intelligence and rushing the syllabus instead of pausing to check understanding.",
        source: "Interview turn 3 · Common mistakes & lessons learned",
      },
    ],
  },
  {
    id: "traditional-handloom-weaving",
    title: "Traditional Handloom Weaving",
    description:
      "An artisan’s approach to setting the warp, finding a rhythm and reading the cloth.",
    category: "Cultural",
    language: "Tamil",
    date: "2026-05-09",
    sample: true,
    image: "/images/handloom.webp",
    expert: "Meena, a handloom weaver in Tamil Nadu (illustrative profile)",
    context:
      "28 years weaving breathable cotton yardage on a wooden pit loom in Erode district.",
    sections: [
      {
        title: "Tools and materials",
        items: [
          "A wooden pit handloom, polished wood shuttle, reed comb and starched cotton yarn.",
        ],
        source: "Interview turn 1",
      },
      {
        title: "Setting the warp",
        items: [
          "Arrange the warp threads evenly across the beam before tying.",
          "Sweep a palm gently across the width of the warp to feel for slack or crossed threads before beginning.",
        ],
        source: "Interview turn 1",
      },
      {
        title: "Weaving rhythm & edge inspection",
        items: [
          "Pass the shuttle with a steady, unhurried beat and inspect the selvedge edge after every few picks.",
          "Pause immediately if the cloth edge begins pulling inward or looping.",
        ],
        source: "Interview turn 2",
      },
      {
        title: "Common mistakes & lessons learned",
        items: [
          "Weaving through a slight tension drift creates uneven selvedges that cannot be pressed flat afterwards.",
          "Skipping humid-weather checks lets starched cotton threads stick inside the reed.",
        ],
        source: "Interview turn 3",
      },
    ],
    insights: [
      "An uneven cloth edge is an early cue to pause and rebalance warp tension rather than pulling the weft tighter.",
    ],
    missing: ["The exact yarn count and loom reed spacing were not captured."],
    turns: [
      {
        question: "How do you prepare your loom?",
        answer:
          "I use a wooden pit handloom, a shuttle and starched cotton yarn. After beaming the warp evenly, I always run my palm lightly across the width to feel for loose or crossed threads.",
      },
      {
        question: "What do you notice as you weave?",
        answer:
          "I pass the shuttle in a steady rhythm and glance at the selvedge edge after every few passes. If the edge looks uneven or starts pulling inward, I pause right away to check tension.",
      },
      {
        question:
          "Why is stopping right away so important instead of fixing it a few inches later?",
        answer:
          "Once an uneven edge sets into the cloth, no amount of washing or ironing removes it—and in damp weather, starched threads can also stick inside the reed if you rush.",
      },
    ],
    examples: [
      {
        question: "When does the weaver pause to check tension?",
        answer:
          "Meena pauses right away when the selvedge edge of the cloth looks uneven or starts pulling inward.",
        source: "Interview turn 2 · Weaving rhythm & edge inspection",
      },
      {
        question: "How does she check the warp before starting to weave?",
        answer:
          "She runs her palm lightly across the width of the warp to feel for loose or crossed threads.",
        source: "Interview turn 1 · Setting the warp",
      },
      {
        question: "What happens if an uneven edge is left uncorrected?",
        answer:
          "Once set into the cloth, no washing or ironing removes it, and rushing in damp weather makes starched threads stick in the reed.",
        source: "Interview turn 3 · Common mistakes & lessons learned",
      },
    ],
  },
  {
    id: "traditional-clay-pottery",
    title: "Traditional Clay Pottery",
    description:
      "Preparing river-bank clay, centering by feel and drying terracotta vessels without cracks.",
    category: "Cultural",
    language: "Hindi",
    date: "2026-05-07",
    sample: true,
    image: "/images/clay-pottery.webp",
    expert:
      "Ramesh Prajapati, a third-generation potter in Alwar (illustrative profile)",
    context:
      "32 years throwing porous summer water pots (matkas) and cooking vessels on a traditional wheel.",
    sections: [
      {
        title: "Clay selection & preparation",
        items: [
          "Soak screened river-bank clay overnight, then wedge it thoroughly on a damp stone slab to expel trapped air.",
          "Check the wedged clay before placing it on the wheel to confirm even moisture and zero hard lumps.",
        ],
        source: "Interview turns 1 & 2",
      },
      {
        title: "Wheel throwing & shaping techniques",
        items: [
          "Keep wet hands steady at the base while drawing the wall upward in two smooth pulls rather than five thin squeezes.",
          "Tap the leather-hard belly gently with a wooden paddle (thapi) over an inner anvil stone to strengthen the curve.",
        ],
        source: "Interview turn 2",
      },
      {
        title: "Common mistakes & lessons learned",
        items: [
          "Leaving a single dry pebble or air pocket in the clay tears the pot wall as soon as the wheel spins up.",
          "Placing freshly thrown pots directly in hot afternoon wind causes rims to dry faster than bases and split.",
        ],
        source: "Interview turn 3",
      },
    ],
    insights: [
      "Even clay moisture and shade-controlled drying prevent more cracking than thick walls ever do.",
    ],
    missing: [
      "Kiln firing duration and wood-ash fuel ratios were not captured.",
    ],
    turns: [
      {
        question:
          "What is the first critical step before you begin shaping a water pot on the wheel?",
        answer:
          "I check the clay carefully before placing it on the pottery wheel after soaking and wedging it on the stone.",
      },
      {
        question: "How do you know whether the clay is ready?",
        answer:
          "I press it with both thumbs to check whether it feels evenly moist and whether there are any hard lumps or trapped air pockets. Even one dry pebble tears the wall as the wheel spins.",
      },
      {
        question:
          "Once a pot comes off the wheel, what mistake ruins newly shaped pieces?",
        answer:
          "Setting fresh pots directly in dry afternoon wind. The thin rim dries before the thick base and cracks, so we always dry pots under damp cloth in the shade first.",
      },
    ],
    examples: [
      {
        question: "How does Ramesh know whether the clay is ready for the wheel?",
        answer:
          "He checks whether it feels evenly moist and whether there are any hard lumps or trapped air pockets.",
        source: "Interview turn 2 · Clay selection & preparation",
      },
      {
        question: "What happens if a dry pebble remains in the clay?",
        answer:
          "Even a single dry pebble tears the pot wall as the wheel spins.",
        source: "Interview turn 2 · Common mistakes & lessons learned",
      },
      {
        question: "How does he prevent fresh pots from cracking while drying?",
        answer:
          "He dries newly thrown pots under damp cloth in the shade instead of hot afternoon wind so the rim and base dry evenly.",
        source: "Interview turn 3 · Common mistakes & lessons learned",
      },
    ],
  },
  {
    id: "kalamkari-fabric-painting",
    title: "Kalamkari Fabric Painting",
    description:
      "Freehand bamboo-pen drawing with fermented jaggery-iron ink and botanical dyes on cotton.",
    category: "Cultural",
    language: "Telugu",
    date: "2026-05-04",
    sample: true,
    image: "/images/kalamkari.webp",
    expert:
      "Satyavati, a natural-dye Kalamkari artisan in Srikalahasti (illustrative profile)",
    context:
      "22 years painting mythological panels and floral textiles with bamboo pens (kalams) and plant extracts.",
    sections: [
      {
        title: "Tools & natural dye materials",
        items: [
          "Hand-carved bamboo pen (kalam) wrapped with a small wad of wool or cotton yarn to hold dye.",
          "Myrobalan (karakkaya) powder, fresh buffalo milk, fermented iron-jaggery solution (kasim) and madder root.",
        ],
        source: "Interview turn 1",
      },
      {
        title: "Cloth treatment & drawing workflow",
        items: [
          "Wash unbleached cotton to remove starch, then steep in myrobalan and buffalo milk solution and sun-dry.",
          "Draw primary outlines with black iron-jaggery ink by squeezing the wool reservoir gently rather than pressing the bamboo tip hard.",
        ],
        source: "Interview turns 1 & 2",
      },
      {
        title: "Common mistakes & lessons learned",
        items: [
          "Skipping the milk-and-myrobalan soak causes natural black ink to feather and spread across the cotton weave.",
          "Over-saturating the wool wrap leaves blotches at the start of every stroke.",
        ],
        source: "Interview turns 2 & 3",
      },
    ],
    insights: [
      "The fat in buffalo milk coats cotton fibres just enough to keep freehand lines crisp without blocking dye absorption.",
    ],
    missing: [
      "Exact fermentation days for the iron-jaggery vat and alum mordant weights were not recorded.",
    ],
    turns: [
      {
        question:
          "What makes Srikalahasti Kalamkari outlines stay crisp on raw cotton without chemical thickeners?",
        answer:
          "Everything depends on preparing the unbleached cotton first. After washing out mill starch, we soak the cloth in crushed myrobalan and fresh buffalo milk, then dry it flat in the sun.",
      },
      {
        question:
          "Why buffalo milk specifically—what happens if someone skips that bath?",
        answer:
          "Without the milk fat coating the fibres, the fermented iron-jaggery ink bleeds and feathers outward like blotting paper instead of holding a sharp line.",
      },
      {
        question:
          "How do you control the flow from the bamboo kalam pen while drawing?",
        answer:
          "Wrap a small ball of raw wool around the bamboo neck and dip lightly—never squeeze hard at the start of a line, or a heavy drop blots the cloth.",
      },
    ],
    examples: [
      {
        question: "Why is unbleached cotton soaked in buffalo milk and myrobalan?",
        answer:
          "The milk fat coats the fibres so the fermented iron-jaggery ink stays sharp instead of bleeding like blotting paper.",
        source: "Interview turn 2 · Cloth treatment & drawing workflow",
      },
      {
        question: "What does the artisan wrap around the bamboo kalam neck?",
        answer:
          "A small wad of raw wool or cotton yarn that acts as a gentle dye reservoir.",
        source: "Interview turn 3 · Tools & natural dye materials",
      },
      {
        question: "What causes ink blotches at the beginning of a line?",
        answer:
          "Over-dipping or squeezing the wool reservoir too hard at the start of a stroke drops excess dye onto the cloth.",
        source: "Interview turn 3 · Common mistakes & lessons learned",
      },
    ],
  },
  {
    id: "traditional-farming-practices",
    title: "Traditional Farming Practices",
    description:
      "Selecting heirloom millet seeds, reading monsoon soil moisture and natural bund stewardship.",
    category: "Cultural",
    language: "Telugu",
    date: "2026-05-03",
    sample: true,
    image: "/images/traditional-farming.webp",
    expert:
      "Venkateswara Rao, a dryland smallholder farmer in Nalgonda (illustrative profile)",
    context:
      "40 years cultivating rain-fed millets, red gram and heirloom paddy using saved seed and organic bunds.",
    sections: [
      {
        title: "Seed selection & storage",
        items: [
          "Tag the healthiest, early-ripening grain heads in the standing field before harvest rather than picking from mixed threshed sacks.",
          "Store dry seed mixed with dried neem leaves in mud-plastered bamboo bins.",
        ],
        source: "Interview turn 1",
      },
      {
        title: "Pre-sowing soil & moisture checks",
        items: [
          "Test seed germination in a damp cloth bundle five days before expected monsoon sowing.",
          "Squeeze a fistful of topsoil from four inches down: if it crumbles cleanly without sticking to the palm, the tilth is ready.",
        ],
        source: "Interview turn 2",
      },
      {
        title: "Common mistakes & lessons learned",
        items: [
          "Sowing immediately after the first light shower—before moisture reaches four inches deep—risks seedlings drying out during a mid-June break.",
          "Neglecting earthen field bunds lets fertile topsoil wash off in the first heavy downpour.",
        ],
        source: "Interview turn 3",
      },
    ],
    insights: [
      "Standing-field seed selection preserves traits suited to local wind and drought better than post-harvest sorting.",
    ],
    missing: [
      "Regional sowing calendar dates and intercrop row spacing were not captured.",
    ],
    turns: [
      {
        question:
          "How do you preserve reliable millet and pulse seeds from one season to the next?",
        answer:
          "We never wait until threshing. We walk the standing field before harvest, tie markers on strong, disease-free panicles, dry them separately and store them with dried neem leaves.",
      },
      {
        question:
          "After the first monsoon rains arrive, how do you know the soil is truly ready to sow?",
        answer:
          "Dig four inches down and squeeze a fistful of soil. If it holds form lightly and breaks cleanly when tapped—without turning sticky—moisture has gone deep enough. We also test seed sprouting in a wet cloth first.",
      },
      {
        question:
          "What costly mistake do impatient growers make at the start of the rains?",
        answer:
          "Rushing to sow after a single shallow drizzle. If only the top inch is wet and rains pause for ten days, the sprouted seeds wither.",
      },
    ],
    examples: [
      {
        question: "When does Venkateswara Rao select next year’s seeds?",
        answer:
          "He marks strong, disease-free panicles in the standing field before harvest rather than picking from mixed threshed grain.",
        source: "Interview turn 1 · Seed selection & storage",
      },
      {
        question: "How does he test whether monsoon soil is ready for sowing?",
        answer:
          "He squeezes topsoil from four inches deep: if it holds lightly and breaks cleanly without turning sticky, moisture is deep enough.",
        source: "Interview turn 2 · Pre-sowing soil & moisture checks",
      },
      {
        question: "Why is sowing after the very first light shower risky?",
        answer:
          "If only the top inch is wet and rains pause for ten days, newly sprouted seeds dry out and wither.",
        source: "Interview turn 3 · Common mistakes & lessons learned",
      },
    ],
  },
  {
    id: "traditional-rangoli-techniques",
    title: "Traditional Rangoli Techniques",
    description:
      "Laying symmetrical dot grids and flowing rice-flour lines in dawn kolam practice.",
    category: "Cultural",
    language: "Tamil",
    date: "2026-05-02",
    sample: true,
    image: "/images/rangoli.webp",
    expert:
      "Padmavathi, a traditional kolam practitioner in Thanjavur (illustrative profile)",
    context:
      "50 years drawing daily dawn pulli kolam (dot-grid floor patterns) and festival lotus designs at her doorstep.",
    sections: [
      {
        title: "Materials & surface prep",
        items: [
          "Sweep the stone threshold clean and sprinkle a thin mist of water so dry flour adheres without blowing away.",
          "Use coarsely ground raw rice flour rather than ultra-fine chalk powder so ants and sparrows can feed on it.",
        ],
        source: "Interview turn 1",
      },
      {
        title: "Dot-grid & line-flow technique",
        items: [
          "Measure the centre dot row first using finger-span symmetry, then taper outward rows evenly.",
          "Pinch flour between thumb and forefinger and let the wrist glide above the ground rather than dragging knuckles.",
        ],
        source: "Interview turn 2",
      },
      {
        title: "Common mistakes & lessons learned",
        items: [
          "Using flour ground too fine makes lines clump when damp or scatter unevenly in morning breeze.",
          "Crowding dots unevenly forces tight loops later; resetting a crooked centre row immediately saves the entire pattern.",
        ],
        source: "Interview turn 3",
      },
    ],
    insights: [
      "Spacing dots with a consistent finger-joint gauge keeps large geometric patterns balanced without rulers.",
    ],
    missing: [
      "Specific festival motif dot counts (such as 15-to-1 interlaced knots) were not recorded.",
    ],
    turns: [
      {
        question:
          "What traditional floor art techniques do you want younger family members to learn?",
        answer:
          "Dawn pulli kolam with raw rice flour. Before starting, we sweep the threshold and sprinkle just enough water to dampen the stone, and we always use coarsely ground rice flour so birds and ants share it.",
      },
      {
        question:
          "How do you keep a large dot grid symmetrical and your curved lines steady without a ruler?",
        answer:
          "Always lay the longest centre line of dots first using the width of two fingers as your spacing gauge. Hold the flour lightly between thumb and forefinger and keep your wrist floating so lines flow in one sweep.",
      },
      {
        question:
          "What happens if you notice two dots are slightly off-centre halfway through?",
        answer:
          "Fix a crooked centre row immediately before weaving loops around it—crowding later turns the whole lotus lopsided, and avoid ultra-fine powder that clumps on damp stone.",
      },
    ],
    examples: [
      {
        question: "Why does Padmavathi prefer coarsely ground raw rice flour?",
        answer:
          "Coarse rice flour flows smoothly without clumping on damp stone and also feeds ants and birds.",
        source: "Interview turns 1 & 3 · Materials & surface prep",
      },
      {
        question: "How does she keep dot spacing even without a ruler?",
        answer:
          "She places the longest centre row first using the width of two fingers as a consistent spacing gauge.",
        source: "Interview turn 2 · Dot-grid & line-flow technique",
      },
      {
        question: "What makes a curved kolam line wobble or smear?",
        answer:
          "Dragging the knuckles on the stone or using ultra-fine powder on damp ground; keeping the wrist floating gives smooth sweeps.",
        source: "Interview turns 2 & 3 · Line-flow & common mistakes",
      },
    ],
  },
  {
    id: "textile-machine-maintenance",
    title: "Textile Machine Maintenance",
    description:
      "A technician’s routine for noticing operational changes and passing a clear shift handover to the next operator.",
    category: "Professional",
    language: "Hindi",
    date: "2026-05-06",
    sample: true,
    image: "/images/textile.webp",
    expert:
      "Ravi, a senior textile technician in Surat (illustrative profile)",
    context:
      "24 years overseeing shift handovers, quality logs and escalation routines on textile production lines.",
    sections: [
      {
        title: "Shift handover workflow",
        items: [
          "Review the outgoing shift’s logbook before the line changes operators and ask directly about any change in sound, vibration or cloth appearance.",
          "Walk past each stationary bay during planned check windows to compare current readings against the baseline.",
        ],
        source: "Interview turns 1 & 2",
      },
      {
        title: "Practical observations to log",
        items: [
          "Record the exact timestamp, machine identifier, yarn batch and what changed—such as repetitive clicking or uneven selvedge tension.",
          "Pair quality defects on the fabric roll with the bay number where they first appeared.",
        ],
        source: "Interview turn 2",
      },
      {
        title: "Escalation & documentation",
        items: [
          "Report abnormal observations immediately to the designated maintenance lead and follow the facility’s approved lockout and servicing procedure.",
        ],
        source: "Interview turn 2",
      },
      {
        title: "Common mistakes & lessons learned",
        items: [
          "Writing vague handover notes like 'running noisy' forces the next shift to hunt from scratch instead of spotting a recurring pattern.",
          "Skipping verbal handover when shifts overlap smoothly hides small early drift cues.",
        ],
        source: "Interview turn 3",
      },
    ],
    insights: [
      "Specific timestamped observations help incoming technicians connect minor cloth defects to recurring mechanical drift early.",
    ],
    missing: [
      "Machine model codes and site-approved maintenance checklists were not captured.",
    ],
    turns: [
      {
        question: "What do you check at handover?",
        answer:
          "I read the previous shift’s logbook first and always ask the outgoing operator directly whether anything changed in the machine’s sound or the finished cloth.",
      },
      {
        question: "What specific details do you write down when something looks off?",
        answer:
          "The exact time, the machine identifier, the yarn lot and what changed—never guesses, just clear facts. Then I alert the designated maintenance lead and follow our site’s approved procedure.",
      },
      {
        question:
          "What handover mistake causes the most trouble for the next shift?",
        answer:
          "Leaving vague notes like 'sounded strange' without a machine number or time. Specific entries let the next shift recognise a recurring pattern right away.",
      },
    ],
    examples: [
      {
        question: "What goes into Ravi’s shift handover log?",
        answer:
          "He records the exact time, the machine identifier, the yarn lot and what specifically changed in sound or cloth quality.",
        source: "Interview turn 2 · Practical observations to log",
      },
      {
        question: "What does he ask the outgoing operator before taking over?",
        answer:
          "He reads the logbook and asks directly whether anything changed in the machine’s sound or the finished cloth.",
        source: "Interview turn 1 · Shift handover workflow",
      },
      {
        question: "Why are vague log entries problematic?",
        answer:
          "Notes like 'sounded strange' without a machine number or timestamp prevent the next shift from recognising recurring patterns early.",
        source: "Interview turn 3 · Common mistakes & lessons learned",
      },
    ],
  },
  {
    id: "master-carpenters-techniques",
    title: "Master Carpenter's Techniques",
    description:
      "Acclimating seasoned teak and hand-fitting mortise-and-tenon joinery for coastal humidity.",
    category: "Professional",
    language: "English",
    date: "2026-05-01",
    sample: true,
    image: "/images/carpentry.webp",
    expert:
      "Gopalakrishnan Nair, a bespoke furniture joiner in Kochi (illustrative profile)",
    context:
      "38 years building traditional doors, chairs and cabinets designed to endure monsoon moisture swings.",
    sections: [
      {
        title: "Timber selection & acclimation",
        items: [
          "Stack freshly milled teak planks on narrow spacers (stickers) inside the workshop for at least three weeks so moisture equalizes to local air.",
          "Read grain direction along the edge before planing so blades slice smoothly with the fibres rather than tearing.",
        ],
        source: "Interview turn 1",
      },
      {
        title: "Joinery layout & fitting workflow",
        items: [
          "Mark all matching mortise-and-tenon shoulders from one consistent face side with a sharp marking gauge rather than measuring each piece separately.",
          "Aim for a snug hand-press fit: a tenon should slide in with firm palm pressure, never requiring heavy hammering.",
        ],
        source: "Interview turn 2",
      },
      {
        title: "Common mistakes & lessons learned",
        items: [
          "Forcing an overly tight tenon with a heavy mallet splits the mortise cheek months later when monsoon humidity swells the wood.",
          "Gluing across wide solid tabletops without expansion slots causes panels to bow in rainy season.",
        ],
        source: "Interview turn 3",
      },
    ],
    insights: [
      "Referencing every layout line from a single dressed face eliminates cumulative measurement error across complex frames.",
    ],
    missing: [
      "Preferred glue formulations and oil-finish drying schedules were not recorded.",
    ],
    turns: [
      {
        question:
          "What workshop practice matters most before you even cut a furniture joint?",
        answer:
          "Letting the timber rest stacked on spacers in our workshop air for three weeks, and reading the grain direction along the edge before picking up a plane.",
      },
      {
        question:
          "When you cut mortise-and-tenon joints, how do you know the fit is right?",
        answer:
          "Mark every joint from one consistent face side with a marking gauge, and test the tenon by hand. It should seat cleanly with firm palm pressure—never needing heavy blows.",
      },
      {
        question:
          "Why avoid forcing a tight joint home with a heavy mallet?",
        answer:
          "A forced tenon starves the joint of glue and stresses the mortise cheek—once coastal monsoon humidity swells the timber, the cheek splits cleanly down the grain.",
      },
    ],
    examples: [
      {
        question: "How tight should a well-fitted mortise-and-tenon joint be?",
        answer:
          "It should seat cleanly with firm palm pressure without needing heavy mallet blows.",
        source: "Interview turn 2 · Joinery layout & fitting workflow",
      },
      {
        question: "Why does Gopalakrishnan acclimate milled timber for three weeks?",
        answer:
          "Stacking planks on spacers lets wood moisture equalize to the local workshop air before cutting.",
        source: "Interview turn 1 · Timber selection & acclimation",
      },
      {
        question: "What happens in monsoon weather if a tenon is forced too tightly?",
        answer:
          "It starves the joint of glue and stresses the mortise cheek so humidity swelling splits it down the grain.",
        source: "Interview turn 3 · Common mistakes & lessons learned",
      },
    ],
  },
  {
    id: "hotel-kitchen-operations",
    title: "Hotel Kitchen Operations",
    description:
      "Sequencing morning prep, batch pacing and zero-waste station handoffs in a busy Indian kitchen.",
    category: "Professional",
    language: "English",
    date: "2026-04-28",
    sample: true,
    image: "/images/hotel-kitchen.webp",
    expert:
      "Chef Prabhakar Shetty, head kitchen steward in Udupi (illustrative profile)",
    context:
      "29 years orchestrating high-volume vegetarian breakfast and lunch rushes with disciplined prep lists.",
    sections: [
      {
        title: "Pre-service mise-en-place workflow",
        items: [
          "Complete bulk grinding, tempering pastes and cut-vegetable counts two hours before opening rather than prepping mid-service.",
          "Stage backups in clearly dated, shallow stainless trays so cold chutneys rotate first-in, first-out.",
        ],
        source: "Interview turn 1",
      },
      {
        title: "Batch pacing & peak-hour observations",
        items: [
          "Cook sambar and chutneys in timed medium batches instead of one giant vessel so aroma stays fresh across a three-hour breakfast rush.",
          "Watch plate-stack height at the pass as an immediate visual cue to fire the next dosa-batter refill.",
        ],
        source: "Interview turn 2",
      },
      {
        title: "Common mistakes & lessons learned",
        items: [
          "Skipping written prep-bin counts between morning and afternoon shifts causes duplicate chopping or sudden stockouts.",
          "Tempering fresh batches directly over leftover lukewarm gravy dulls flavour and shortens hold quality.",
        ],
        source: "Interview turn 3",
      },
    ],
    insights: [
      "Visual pass cues (like stack height and tray depth) keep stations synchronized without shouting during peak service.",
    ],
    missing: [
      "Exact guest cover counts per tray and cold-room temperature logs were not captured.",
    ],
    turns: [
      {
        question:
          "How do you keep a busy breakfast kitchen calm when dozens of orders arrive together?",
        answer:
          "Every station completes bulk grinding and cut prep two hours before doors open, staged in dated shallow trays so older trays always move out first.",
      },
      {
        question:
          "How do stations know when to start the next batch without constant shouting across the line?",
        answer:
          "We cook sambar and chutneys in timed medium batches for fresh aroma, and watch the plate stack at the service pass—when it drops to twenty plates, the prep lead starts the next batter refill.",
      },
      {
        question:
          "What breakdown happens most often when a new supervisor runs the shift?",
        answer:
          "Skipping the tray count at shift handover—leading to double-prepped vegetables—or pouring fresh tempering over lukewarm leftover curry instead of starting a clean pot.",
      },
    ],
    examples: [
      {
        question: "Why does Chef Prabhakar cook sambar in medium batches?",
        answer:
          "Timed medium batches keep the aroma fresh across a three-hour rush rather than overholding one giant pot.",
        source: "Interview turn 2 · Batch pacing & peak-hour observations",
      },
      {
        question: "What visual cue triggers the next dosa-batter refill?",
        answer:
          "When the plate stack at the service pass drops to twenty plates, the prep lead starts the next refill.",
        source: "Interview turn 2 · Batch pacing & peak-hour observations",
      },
      {
        question: "What causes duplicate prep or waste between shifts?",
        answer:
          "Skipping written tray counts at shift handover causes stations to double-prep items or run out mid-rush.",
        source: "Interview turn 3 · Common mistakes & lessons learned",
      },
    ],
  },
  {
    id: "employee-knowledge-handover",
    title: "Employee Knowledge Handover",
    description:
      "Capturing undocumented seasonal billing exceptions and verification steps before retirement.",
    category: "Professional",
    language: "English",
    date: "2026-04-25",
    sample: true,
    image: "/images/knowledge-handover.webp",
    expert:
      "Ananya Deshmukh, retiring billing operations lead in Pune (illustrative profile)",
    context:
      "30 years managing quarterly municipal billing cycles, citizen dispute queues and bank reconciliation.",
    sections: [
      {
        title: "Annual cycle & core workflow",
        items: [
          "Map recurring quarterly deadlines onto a shared 12-month calendar showing which upstream department approves data before billing runs.",
          "Document the exact sequence of reconciliation checks between bank scroll files and ledger totals.",
        ],
        source: "Interview turn 1",
      },
      {
        title: "Undocumented exception handling",
        items: [
          "Flag seasonal meter-reading anomalies during monsoon months when flooded basements delay physical reads.",
          "Keep a contact escalation sheet identifying which registry clerk resolves duplicate property IDs.",
        ],
        source: "Interview turn 2",
      },
      {
        title: "Verification & common handover mistakes",
        items: [
          "Have the incoming employee run one full cycle independently while the outgoing lead only observes before sign-off.",
          "Relying on a final-week slideshow leaves unwritten exception habits trapped in personal notebooks.",
        ],
        source: "Interview turn 3",
      },
    ],
    insights: [
      "Reverse-shadowing—letting the successor drive the cycle while the veteran watches—exposes gaps no static manual reveals.",
    ],
    missing: [
      "Internal software menu paths and specific audit sign-off forms were not recorded.",
    ],
    turns: [
      {
        question:
          "As you prepare to retire after 30 years, what operational knowledge is hardest to put in a standard manual?",
        answer:
          "Not the everyday billing clicks—it is our twelve-month calendar of who signs off upstream before a quarterly run, and how bank scroll files are matched against the ledger.",
      },
      {
        question:
          "Which seasonal exceptions catch newcomers off guard most often?",
        answer:
          "Monsoon meter-reading delays when basements flood, and duplicate property IDs where only the ward registry clerk knows which historical folio is active.",
      },
      {
        question:
          "How do you make sure your replacement is truly ready before your last week?",
        answer:
          "Never rely on a farewell slideshow. In the final month, I step back and let my successor run a full quarterly cycle while I only watch—every hidden habit surfaces right away.",
      },
    ],
    examples: [
      {
        question: "What seasonal exception catches new billing staff off guard?",
        answer:
          "Monsoon meter-reading delays from flooded basements and duplicate property IDs requiring ward registry verification.",
        source: "Interview turn 2 · Undocumented exception handling",
      },
      {
        question: "How does Ananya verify her successor is ready?",
        answer:
          "She lets the incoming lead run a full quarterly cycle independently while she only observes.",
        source: "Interview turn 3 · Verification & common handover mistakes",
      },
      {
        question: "Why do final-week handover presentations often fail?",
        answer:
          "Slideshows miss unwritten exception habits and personal notebook workarounds that only surface during live work.",
        source: "Interview turn 3 · Verification & common handover mistakes",
      },
    ],
  },
  {
    id: "tailoring-and-garment-finishing",
    title: "Tailoring and Garment Finishing",
    description:
      "Pre-shrinking cotton linings, chalk drafting and posture-aware garment fitting.",
    category: "Professional",
    language: "Hindi",
    date: "2026-04-22",
    sample: true,
    image: "/images/tailoring.webp",
    expert:
      "Salim Khan, a master bespoke tailor in Lucknow (illustrative profile)",
    context:
      "34 years cutting and finishing handloom kurtas, fitted blouses and structured jackets.",
    sections: [
      {
        title: "Measurement & fabric prep workflow",
        items: [
          "Pre-wash and press cotton lining separately from handloom outer cloth so differential shrinkage never puckers seams later.",
          "Observe natural shoulder slope and standing posture while taking measurements rather than pulling the tape tight.",
        ],
        source: "Interview turns 1 & 2",
      },
      {
        title: "Chalk drafting & finishing techniques",
        items: [
          "Press every internal seam open with a damp cotton press-cloth before joining the next panel.",
          "Clip curved armhole and neckline allowances lightly and finish interior edges with neat hand-hemming.",
        ],
        source: "Interview turn 2",
      },
      {
        title: "Common mistakes & lessons learned",
        items: [
          "Skipping pre-shrinkage on cotton lining pulls the outer silk or handloom garment out of shape after its first wash.",
          "Waiting until the entire garment is stitched before pressing makes crisp collar and placket edges impossible.",
        ],
        source: "Interview turn 3",
      },
    ],
    insights: [
      "Pressing each seam as you build—not only at the end—is what separates tailored drape from home stitching.",
    ],
    missing: [
      "Exact seam-allowance widths for heavy wool blends were not captured.",
    ],
    turns: [
      {
        question:
          "What step before cutting makes the biggest difference in how a tailored kurta or jacket holds its shape?",
        answer:
          "Pre-shrinking the cotton lining separately from handloom outer cloth. If the lining shrinks after the first wash while the outer cloth stays firm, every seam puckers.",
      },
      {
        question:
          "What do you watch for during measuring and assembly that beginners miss?",
        answer:
          "Watch how a person naturally stands—one shoulder often slopes slightly lower—and press every seam open with a damp cotton cloth before moving to the next stitch.",
      },
      {
        question:
          "Why is pressing at the very end not enough?",
        answer:
          "Once an unpressed seam is enclosed inside a collar or placket, no iron can flatten the bulk afterwards.",
      },
    ],
    examples: [
      {
        question: "Why does Salim pre-wash cotton lining separately?",
        answer:
          "If unshrunk lining shrinks in the first wash while handloom outer cloth stays firm, the garment seams pucker.",
        source: "Interview turn 1 · Measurement & fabric prep workflow",
      },
      {
        question: "What posture detail does he observe while measuring?",
        answer:
          "He checks how the client naturally stands, noticing if one shoulder slopes slightly lower, without pulling the tape tight.",
        source: "Interview turn 2 · Measurement & fabric prep workflow",
      },
      {
        question: "Why must seams be pressed during assembly rather than only at the end?",
        answer:
          "Once an unpressed seam is enclosed inside a collar or placket, an iron cannot flatten the hidden bulk afterwards.",
        source: "Interview turn 3 · Common mistakes & lessons learned",
      },
    ],
  },
];
export function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}
