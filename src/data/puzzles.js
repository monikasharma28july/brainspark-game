export const CHAPTERS = [
  {
    id: 'nature_space',
    emoji: '🚀',
    color: 'from-indigo-500 to-sky-500',
    bgLight: 'bg-indigo-50 border-indigo-200',
    title: {
      en: 'Nature, Space & Wonders',
      hi: 'प्रकृति, अंतरिक्ष और अजूबे',
    },
    subtitle: {
      en: 'Explore planets, animals & Earth logic',
      hi: 'ग्रहों, जानवरों और पृथ्वी के रोचक तर्क',
    },
  },
  {
    id: 'patterns_math',
    emoji: '🔢',
    color: 'from-amber-500 to-orange-500',
    bgLight: 'bg-amber-50 border-amber-200',
    title: {
      en: 'Patterns & Smart Math',
      hi: 'पैटर्न और स्मार्ट गणित',
    },
    subtitle: {
      en: 'Spot hidden rules, sequences & balances',
      hi: 'छिपे हुए नियम, क्रम और तराजू पहेलियाँ',
    },
  },
  {
    id: 'everyday_logic',
    emoji: '💡',
    color: 'from-emerald-500 to-teal-500',
    bgLight: 'bg-emerald-50 border-emerald-200',
    title: {
      en: 'Everyday Logic & Riddles',
      hi: 'रोज़मर्रा का लॉजिक और पहेलियाँ',
    },
    subtitle: {
      en: 'Think outside the box with clever clues',
      hi: 'चतुर संकेतों से दिमाग की कसरत करें',
    },
  },
];

export const PUZZLES = [
  // ================= CHAPTER 1: NATURE, SPACE & WONDERS =================
  {
    id: 'ns_1',
    chapter: 'nature_space',
    category: 'pattern',
    difficulty: 'kids',
    title: { en: 'Life Cycle Order', hi: 'जीवन चक्र का क्रम' },
    question: {
      en: 'Which stage comes next in a butterfly’s life cycle?',
      hi: 'तितली के जीवन चक्र में अगला चरण कौन-सा आता है?',
    },
    visual: {
      type: 'sequence',
      items: ['🥚', '🐛', '🫛', '❓'],
    },
    options: [
      { en: '🦋 Butterfly', hi: '🦋 तितली' },
      { en: '🐝 Bee', hi: '🐝 मधुमक्खी' },
      { en: '🐸 Frog', hi: '🐸 मेंढक' },
      { en: '🐣 Chick', hi: '🐣 चूज़ा' },
    ],
    correctIndex: 0,
    hint: {
      en: 'After resting inside the chrysalis (cocoon), a colourful winged insect emerges!',
      hi: 'प्यूपा (कोकून) के अंदर आराम करने के बाद रंग-बिरंगे पंखों वाला कीट बाहर आता है!',
    },
    fact: {
      en: 'A caterpillar transforms inside a chrysalis through metamorphosis, and butterflies actually taste with their feet!',
      hi: 'इल्ली (कैटरपिलर) प्यूपा के अंदर रूपांतरण से तितली बनती है, और तितलियाँ अपने पैरों से स्वाद चखती हैं!',
    },
  },
  {
    id: 'ns_2',
    chapter: 'nature_space',
    category: 'science',
    difficulty: 'kids',
    title: { en: 'Floating Ice Mystery', hi: 'तैरती बर्फ का रहस्य' },
    question: {
      en: 'When you drop an ice cube into a glass of water, why does it float?',
      hi: 'पानी के गिलास में बर्फ का टुकड़ा डालने पर वह क्यों तैरता है?',
    },
    visual: {
      type: 'badge_scene',
      items: ['🧊', '⬇️', '💧', '⬆️'],
    },
    options: [
      { en: 'Ice is lighter (less dense) than liquid water', hi: 'बर्फ पानी से हल्की (कम घनी) होती है' },
      { en: 'Water pushes only cold things up', hi: 'पानी केवल ठंडी चीज़ों को ऊपर धकेलता है' },
      { en: 'Ice has tiny wings inside', hi: 'बर्फ के अंदर छोटे पंख होते हैं' },
      { en: 'Glass magnets push ice up', hi: 'गिलास का चुंबक बर्फ को ऊपर रखता है' },
    ],
    correctIndex: 0,
    hint: {
      en: 'When water freezes, its molecules spread apart a bit, taking up more space for the same weight.',
      hi: 'जब पानी जमता है, तो उसके अणु थोड़े फैल जाते हैं जिससे वह हल्का हो जाता है।',
    },
    fact: {
      en: 'Because ice floats, lakes freeze from the top down in winter—protecting fish and aquatic life underneath!',
      hi: 'बर्फ के तैरने के कारण सर्दियों में झीलें ऊपर से जमती हैं, जिससे नीचे मछलियाँ सुरक्षित रहती हैं!',
    },
  },
  {
    id: 'ns_3',
    chapter: 'nature_space',
    category: 'science',
    difficulty: 'kids',
    title: { en: 'Plant Food Factory', hi: 'पौधे की रसोई' },
    question: {
      en: 'Plants make their own food using sunlight, water, and which gas from the air?',
      hi: 'पौधे सूरज की रोशनी, पानी और हवा की किस गैस से अपना भोजन बनाते हैं?',
    },
    visual: {
      type: 'equation',
      items: ['☀️', '+', '💧', '+', '❓', '=', '🌿🍎'],
    },
    options: [
      { en: 'Carbon Dioxide', hi: 'कार्बन डाइऑक्साइड' },
      { en: 'Helium', hi: 'हीलियम' },
      { en: 'Neon', hi: 'नियॉन' },
      { en: 'Argon', hi: 'आर्गन' },
    ],
    correctIndex: 0,
    hint: {
      en: 'It is the gas we breathe out, and plants breathe in!',
      hi: 'यह वही गैस है जिसे हम सांस छोड़ते समय बाहर निकालते हैं!',
    },
    fact: {
      en: 'This process is called photosynthesis! In return, plants release fresh oxygen that humans and animals need to breathe.',
      hi: 'इस प्रक्रिया को प्रकाश संश्लेषण (Photosynthesis) कहते हैं! बदले में पौधे हमें सांस लेने के लिए ऑक्सीजन देते हैं।',
    },
  },
  {
    id: 'ns_4',
    chapter: 'nature_space',
    category: 'logic',
    difficulty: 'kids',
    title: { en: 'Odd Planet Out', hi: 'अलग ग्रह पहचानें' },
    question: {
      en: 'Which one in this list is NOT a planet in our Solar System?',
      hi: 'इस सूची में कौन हमारे सौरमंडल का ग्रह (Planet) नहीं है?',
    },
    visual: {
      type: 'sequence',
      items: ['🪐', '🔴', '🌍', '🌙'],
    },
    options: [
      { en: 'Moon', hi: 'चाँद (Moon)' },
      { en: 'Mars', hi: 'मंगल (Mars)' },
      { en: 'Earth', hi: 'पृथ्वी (Earth)' },
      { en: 'Saturn', hi: 'शनि (Saturn)' },
    ],
    correctIndex: 0,
    hint: {
      en: 'Planets orbit the Sun, while this one orbits around the Earth!',
      hi: 'ग्रह सूरज के चक्कर लगाते हैं, जबकि यह पृथ्वी के चक्कर लगाता है!',
    },
    fact: {
      en: 'The Moon is Earth’s only natural satellite. Because it has no wind or rain, astronauts’ footprints from 1969 are still there!',
      hi: 'चाँद पृथ्वी का एकमात्र प्राकृतिक उपग्रह है। वहाँ हवा या बारिश न होने से 1969 के अंतरिक्ष यात्रियों के पैरों के निशान आज भी मौजूद हैं!',
    },
  },
  {
    id: 'ns_5',
    chapter: 'nature_space',
    category: 'science',
    difficulty: 'pro',
    title: { en: 'Backwards Spinning Planet', hi: 'उल्टा घूमने वाला ग्रह' },
    question: {
      en: 'On Earth, the Sun rises in the East. Which bright planet spins backwards so the Sun rises in the West?',
      hi: 'पृथ्वी पर सूरज पूर्व से उगता है। कौन-सा चमकीला ग्रह उल्टी दिशा में घूमता है जहाँ सूरज पश्चिम से उगता है?',
    },
    visual: {
      type: 'badge_scene',
      items: ['🌅', '⬅️', '🔄', '🪐'],
    },
    options: [
      { en: 'Venus', hi: 'शुक्र (Venus)' },
      { en: 'Jupiter', hi: 'बृहस्पति (Jupiter)' },
      { en: 'Mercury', hi: 'बुध (Mercury)' },
      { en: 'Mars', hi: 'मंगल (Mars)' },
    ],
    correctIndex: 0,
    hint: {
      en: 'It is the hottest planet and often called the "Morning Star" or "Evening Star".',
      hi: 'यह सबसे गर्म ग्रह है और इसे "भोर का तारा" भी कहा जाता है।',
    },
    fact: {
      en: 'Venus rotates clockwise (retrograde), and one day on Venus (243 Earth days) is actually longer than one Venusian year (225 Earth days)!',
      hi: 'शुक्र ग्रह उल्टा घूमता है, और शुक्र पर एक दिन (243 पृथ्वी दिन) उसके एक साल (225 पृथ्वी दिन) से भी बड़ा होता है!',
    },
  },
  {
    id: 'ns_6',
    chapter: 'nature_space',
    category: 'logic',
    difficulty: 'pro',
    title: { en: 'Desert Survival Logic', hi: 'रेगिस्तान का तर्क' },
    question: {
      en: 'Why do desert cacti have sharp spines instead of wide green leaves?',
      hi: 'रेगिस्तान के कैक्टस में चौड़े हरे पत्तों की जगह काँटे क्यों होते हैं?',
    },
    visual: {
      type: 'badge_scene',
      items: ['🌵', '☀️', '💧', '🛡️'],
    },
    options: [
      { en: 'To reduce water loss and protect from animals', hi: 'पानी की बचत करने और जानवरों से बचाव के लिए' },
      { en: 'To catch more rain like a net', hi: 'जाल की तरह ज़्यादा बारिश पकड़ने के लिए' },
      { en: 'To attract birds to sit on them', hi: 'पक्षियों को बैठने के लिए आकर्षित करने हेतु' },
      { en: 'Because sand turns leaves into wood', hi: 'क्योंकि रेत पत्तों को लकड़ी बना देती है' },
    ],
    correctIndex: 0,
    hint: {
      en: 'Wide leaves lose lots of water through evaporation in hot sunlight.',
      hi: 'तेज़ धूप में चौड़े पत्तों से बहुत सारा पानी भाप बनकर उड़ जाता है।',
    },
    fact: {
      en: 'A cactus’s thick green stem stores water and performs photosynthesis, while its spines shade the stem and keep thirsty animals away!',
      hi: 'कैक्टस का मोटा हरा तना पानी जमा करता है और भोजन बनाता है, जबकि काँटे उसे धूप और प्यासे जानवरों से बचाते हैं!',
    },
  },
  {
    id: 'ns_7',
    chapter: 'nature_space',
    category: 'science',
    difficulty: 'pro',
    title: { en: 'Speed of Sound vs Light', hi: 'रोशनी बनाम आवाज़ की रफ़्तार' },
    question: {
      en: 'During a thunderstorm, why do you always see lightning BEFORE hearing thunder?',
      hi: 'बिजली कड़कने पर आपको हमेशा आवाज़ सुनने से पहले चमक क्यों दिखाई देती है?',
    },
    visual: {
      type: 'badge_scene',
      items: ['⚡', '👀', '⏱️', '🔊'],
    },
    options: [
      { en: 'Light travels much faster than sound', hi: 'प्रकाश की गति ध्वनि से बहुत तेज़ होती है' },
      { en: 'Lightning happens higher than thunder', hi: 'बिजली गड़गड़ाहट से ऊपर चमकती है' },
      { en: 'Our eyes are closer to the sky than ears', hi: 'हमारी आँखें कानों से ज़्यादा पास हैं' },
      { en: 'Clouds block sound for 10 minutes', hi: 'बादल आवाज़ को 10 मिनट रोक लेते हैं' },
    ],
    correctIndex: 0,
    hint: {
      en: 'Both happen at the exact same moment, so it is a race between light and sound!',
      hi: 'दोनों एक ही पल होते हैं — यह रोशनी और आवाज़ के बीच की दौड़ है!',
    },
    fact: {
      en: 'Light travels at ~300,000 km/s, while sound travels at ~343 m/s. Count seconds between flash and thunder, divide by 3 — that is roughly the storm’s distance in km!',
      hi: 'प्रकाश ~3,00,000 किमी/सेकंड से चलता है, जबकि ध्वनि ~343 मी/सेकंड से। चमक और गड़गड़ाहट के बीच के सेकंड को 3 से भाग दें, तो तूफ़ान की दूरी (किमी में) पता चल जाती है!',
    },
  },

  // ================= CHAPTER 2: PATTERNS & SMART MATH =================
  {
    id: 'pm_1',
    chapter: 'patterns_math',
    category: 'pattern',
    difficulty: 'kids',
    title: { en: 'Skipping Numbers', hi: 'कूदती संख्याएँ' },
    question: {
      en: 'Find the missing number in this friendly pattern:',
      hi: 'इस पैटर्न में छूटी हुई संख्या पहचानें:',
    },
    visual: {
      type: 'sequence',
      items: ['2', '5', '8', '11', '❓'],
    },
    options: [
      { en: '14', hi: '14' },
      { en: '13', hi: '13' },
      { en: '15', hi: '15' },
      { en: '12', hi: '12' },
    ],
    correctIndex: 0,
    hint: {
      en: 'Count how much is added at each step: 2 + ? = 5, 5 + ? = 8...',
      hi: 'देखें हर बार कितना जुड़ रहा है: 2 + ? = 5, 5 + ? = 8...',
    },
    fact: {
      en: 'Adding the same number each time creates an "Arithmetic Sequence"! Musicians use regular beats just like this to keep rhythm.',
      hi: 'हर बार एक ही संख्या जोड़ने से "अंकगणितीय क्रम" (Arithmetic Sequence) बनता है! संगीतकार ताल मिलाने के लिए ऐसे ही नियम अपनाते हैं।',
    },
  },
  {
    id: 'pm_2',
    chapter: 'patterns_math',
    category: 'math',
    difficulty: 'kids',
    title: { en: 'Fruit Balance Scale', hi: 'फलों का तराज़ू' },
    question: {
      en: 'If 🍎 + 🍎 = 10, and 🍎 + 🍌 = 8, what is the value of 🍌?',
      hi: 'यदि 🍎 + 🍎 = 10 है, और 🍎 + 🍌 = 8 है, तो 🍌 का मान क्या होगा?',
    },
    visual: {
      type: 'equation',
      items: ['🍎', '+', '🍎', '=', '10', '|', '🍎', '+', '🍌', '=', '8'],
    },
    options: [
      { en: '3', hi: '3' },
      { en: '5', hi: '5' },
      { en: '4', hi: '4' },
      { en: '2', hi: '2' },
    ],
    correctIndex: 0,
    hint: {
      en: 'First find 🍎: two identical apples make 10, so one 🍎 = 5. Now 5 + 🍌 = 8!',
      hi: 'पहले 🍎 का मान निकालें: दो सेब = 10, यानी एक 🍎 = 5। अब 5 + 🍌 = 8!',
    },
    fact: {
      en: 'You just solved algebra! Replacing pictures with unknown values is how computer programmers and scientists solve real-world problems.',
      hi: 'आपने अभी-अभी अलजेब्रा (बीजगणित) हल किया! अज्ञात चीज़ों को प्रतीकों से हल करना ही विज्ञान और कोडिंग का आधार है।',
    },
  },
  {
    id: 'pm_3',
    chapter: 'patterns_math',
    category: 'pattern',
    difficulty: 'kids',
    title: { en: 'Shape Rhythm', hi: 'आकृतियों की लय' },
    question: {
      en: 'Look closely at the shapes. Which shape completes the pattern?',
      hi: 'आकृतियों को ध्यान से देखें। पैटर्न पूरा करने के लिए आगे क्या आएगा?',
    },
    visual: {
      type: 'sequence',
      items: ['🔺', '🟦', '🟡', '🔺', '🟦', '❓'],
    },
    options: [
      { en: '🟡 Yellow Circle', hi: '🟡 पीला गोला' },
      { en: '🔺 Red Triangle', hi: '🔺 लाल त्रिभुज' },
      { en: '🟦 Blue Square', hi: '🟦 नीला वर्ग' },
      { en: '⭐ Star', hi: '⭐ तारा' },
    ],
    correctIndex: 0,
    hint: {
      en: 'The pattern repeats every 3 shapes: Triangle, Square, Circle...',
      hi: 'हर 3 आकृतियों के बाद पैटर्न दोहराता है: त्रिभुज, वर्ग, गोला...',
    },
    fact: {
      en: 'Repeating patterns are everywhere in nature—from zebra stripes and beehive hexagons to the 7 days of our week!',
      hi: 'दोहराने वाले पैटर्न प्रकृति में हर जगह हैं—ज़ेबरा की धारियों से लेकर मधुमक्खी के छत्ते और सप्ताह के 7 दिनों तक!',
    },
  },
  {
    id: 'pm_4',
    chapter: 'patterns_math',
    category: 'math',
    difficulty: 'kids',
    title: { en: 'Clock Half-Turn', hi: 'घड़ी का आधा चक्कर' },
    question: {
      en: 'A clock shows 3:00. If 3 hours pass, what time will it be?',
      hi: 'घड़ी में 3:00 बजे हैं। यदि 3 घंटे बीत जाएं, तो कितना समय होगा?',
    },
    visual: {
      type: 'badge_scene',
      items: ['🕒', '➕', '3️⃣ hrs', '❓'],
    },
    options: [
      { en: '6:00', hi: '6:00' },
      { en: '5:00', hi: '5:00' },
      { en: '9:00', hi: '9:00' },
      { en: '12:00', hi: '12:00' },
    ],
    correctIndex: 0,
    hint: {
      en: 'Count forward 3 hours from 3: 4, 5, ...',
      hi: '3 से 3 घंटे आगे गिनें: 4, 5, ...',
    },
    fact: {
      en: 'Ancient Babylonians divided hours into 60 minutes because 60 can be divided evenly by 2, 3, 4, 5, 6, 10, 12, 15, 20, and 30!',
      hi: 'प्राचीन बेबीलोन के लोगों ने 1 घंटे को 60 मिनट में बाँटा क्योंकि 60 को 2, 3, 4, 5, 6, 10, 12, 15, 20 और 30 से बराबर भाग दिया जा सकता है!',
    },
  },
  {
    id: 'pm_5',
    chapter: 'patterns_math',
    category: 'pattern',
    difficulty: 'pro',
    title: { en: 'Growing Steps', hi: 'बढ़ते कदम' },
    question: {
      en: 'What number comes next in this growing sequence?',
      hi: 'इस बढ़ते हुए क्रम में अगली संख्या क्या होगी?',
    },
    visual: {
      type: 'sequence',
      items: ['2', '6', '12', '20', '30', '❓'],
    },
    options: [
      { en: '42', hi: '42' },
      { en: '40', hi: '40' },
      { en: '38', hi: '38' },
      { en: '44', hi: '44' },
    ],
    correctIndex: 0,
    hint: {
      en: 'Look at the difference between numbers: +4, +6, +8, +10... what should be added next?',
      hi: 'संख्याओं के बीच का अंतर देखें: +4, +6, +8, +10... अब कितना जुड़ना चाहिए?',
    },
    fact: {
      en: 'These are called "Oblong" or "Pronic" numbers (1×2, 2×3, 3×4, 4×5, 5×6, 6×7 = 42)!',
      hi: 'इन्हें "प्रोनिक संख्याएँ" (1×2, 2×3, 3×4, 4×5, 5×6, 6×7 = 42) कहा जाता है!',
    },
  },
  {
    id: 'pm_6',
    chapter: 'patterns_math',
    category: 'math',
    difficulty: 'pro',
    title: { en: 'Doubling Lily Pads', hi: 'दोगुने होते कमल के पत्ते' },
    question: {
      en: 'A patch of lily pads doubles in size every day. If it covers the whole pond in 20 days, on which day was the pond HALF covered?',
      hi: 'तालाब में कमल के पत्ते हर दिन दोगुने हो जाते हैं। यदि 20 दिन में पूरा तालाब भर जाता है, तो तालाब आधा किस दिन भरा था?',
    },
    visual: {
      type: 'badge_scene',
      items: ['🪷', '✖️2️⃣', '📅 20', '🌗❓'],
    },
    options: [
      { en: 'Day 19', hi: '19वें दिन' },
      { en: 'Day 10', hi: '10वें दिन' },
      { en: 'Day 15', hi: '15वें दिन' },
      { en: 'Day 18', hi: '18वें दिन' },
    ],
    correctIndex: 0,
    hint: {
      en: 'Think backwards! If it doubles each day, yesterday it was half of today’s size.',
      hi: 'उल्टा सोचें! अगर हर दिन आकार दोगुना होता है, तो कल वह आज का आधा रहा होगा।',
    },
    fact: {
      en: 'This is "Exponential Growth"! Folding a piece of paper in half 42 times would make it thick enough to reach the Moon!',
      hi: 'इसे "घातांकीय वृद्धि" (Exponential Growth) कहते हैं! अगर एक कागज़ को 42 बार आधा मोड़ा जाए, तो उसकी मोटाई चाँद तक पहुँच जाएगी!',
    },
  },
  {
    id: 'pm_7',
    chapter: 'patterns_math',
    category: 'pattern',
    difficulty: 'pro',
    title: { en: 'Fibonacci Spiral', hi: 'फिबोनाची श्रृंखला' },
    question: {
      en: 'Each number is the sum of the two before it. What comes next?',
      hi: 'हर संख्या अपने से पिछली दो संख्याओं का जोड़ है। अगली संख्या क्या होगी?',
    },
    visual: {
      type: 'sequence',
      items: ['1', '1', '2', '3', '5', '8', '13', '❓'],
    },
    options: [
      { en: '21', hi: '21' },
      { en: '18', hi: '18' },
      { en: '20', hi: '20' },
      { en: '26', hi: '26' },
    ],
    correctIndex: 0,
    hint: {
      en: 'Just add the last two numbers: 8 + 13 = ?',
      hi: 'बस आखिरी दो संख्याओं को जोड़ें: 8 + 13 = ?',
    },
    fact: {
      en: 'This famous Fibonacci sequence appears in sunflower seeds, pinecones, seashells, and even spiral galaxies!',
      hi: 'यह प्रसिद्ध फिबोनाची श्रृंखला सूरजमुखी के बीजों, शंखों और आकाशगंगाओं के घुमाव में भी दिखाई देती है!',
    },
  },

  // ================= CHAPTER 3: EVERYDAY LOGIC & RIDDLES =================
  {
    id: 'el_1',
    chapter: 'everyday_logic',
    category: 'logic',
    difficulty: 'kids',
    title: { en: 'The Wet Mystery', hi: 'भीगने का रहस्य' },
    question: {
      en: 'What gets wetter and wetter the more it dries?',
      hi: 'ऐसी कौन-सी चीज़ है जो जितना सुखाती है, खुद उतनी ही गीली होती जाती है?',
    },
    visual: {
      type: 'badge_scene',
      items: ['💧', '🔄', '❓', '🛁'],
    },
    options: [
      { en: 'A Towel', hi: 'तौलिया (Towel)' },
      { en: 'A Raincloud', hi: 'बारिश का बादल' },
      { en: 'An Umbrella', hi: 'छाता' },
      { en: 'A Spoon', hi: 'चम्मच' },
    ],
    correctIndex: 0,
    hint: {
      en: 'You use it right after taking a bath or washing your hands!',
      hi: 'नहाने या हाथ धोने के तुरंत बाद आप इसका इस्तेमाल करते हैं!',
    },
    fact: {
      en: 'Cotton towels absorb water through "capillary action"—tiny fibers pull water droplets deep inside just like plant roots!',
      hi: 'सूती तौलिया "केशिका क्रिया" (Capillary Action) से पानी सोखता है—बिल्कुल वैसे ही जैसे पौधों की जड़ें पानी खींचती हैं!',
    },
  },
  {
    id: 'el_2',
    chapter: 'everyday_logic',
    category: 'logic',
    difficulty: 'kids',
    title: { en: 'Direction Detective', hi: 'दिशा जासूस' },
    question: {
      en: 'If you are facing North and turn to your right, which direction are you facing now?',
      hi: 'यदि आप उत्तर (North) की ओर मुँह करके खड़े हैं और दाईं ओर (Right) मुड़ते हैं, तो अब आपका मुँह किस दिशा में होगा?',
    },
    visual: {
      type: 'badge_scene',
      items: ['🧭', '⬆️ N', '↪️', '❓'],
    },
    options: [
      { en: 'East', hi: 'पूर्व (East)' },
      { en: 'West', hi: 'पश्चिम (West)' },
      { en: 'South', hi: 'दक्षिण (South)' },
      { en: 'North', hi: 'उत्तर (North)' },
    ],
    correctIndex: 0,
    hint: {
      en: 'Think of a compass: North is up, South is down, West is left, and...',
      hi: 'दिशा सूचक यंत्र सोचें: उत्तर ऊपर, दक्षिण नीचे, पश्चिम बाएँ, तो दाएँ क्या होगा?',
    },
    fact: {
      en: 'A magnetic compass needle always points North because Earth itself acts like a giant magnet with a magnetic field!',
      hi: 'कंपास की सुई हमेशा उत्तर की ओर इशारा करती है क्योंकि हमारी पृथ्वी खुद एक विशाल चुंबक की तरह काम करती है!',
    },
  },
  {
    id: 'el_3',
    chapter: 'everyday_logic',
    category: 'logic',
    difficulty: 'kids',
    title: { en: 'Race Position Trick', hi: 'दौड़ का पेंच' },
    question: {
      en: 'You are running in a race and you overtake the person in 2nd place. What place are you in now?',
      hi: 'आप एक दौड़ में भाग ले रहे हैं और दूसरे स्थान (2nd place) वाले खिलाड़ी को पीछे छोड़ देते हैं। अब आप किस स्थान पर हैं?',
    },
    visual: {
      type: 'badge_scene',
      items: ['🏃', '💨', '🥈', '❓'],
    },
    options: [
      { en: '2nd place', hi: 'दूसरा स्थान (2nd)' },
      { en: '1st place', hi: 'पहला स्थान (1st)' },
      { en: '3rd place', hi: 'तीसरा स्थान (3rd)' },
      { en: '4th place', hi: 'चौथा स्थान (4th)' },
    ],
    correctIndex: 0,
    hint: {
      en: 'Careful! You passed the 2nd person, NOT the 1st person!',
      hi: 'ध्यान दें! आपने दूसरे नंबर वाले को पीछे छोड़ा है, पहले नंबर वाले को नहीं!',
    },
    fact: {
      en: 'Our brains love shortcuts, which sometimes trick us in word puzzles! Pausing to visualize the scene improves critical thinking.',
      hi: 'हमारा दिमाग अक्सर जल्दी में शॉर्टकट लेता है! रुककर दृश्य की कल्पना करने से तर्क शक्ति (Critical Thinking) मज़बूत होती है।',
    },
  },
  {
    id: 'el_4',
    chapter: 'everyday_logic',
    category: 'science',
    difficulty: 'kids',
    title: { en: 'Rainbow Colors', hi: 'इंद्रधनुष के रंग' },
    question: {
      en: 'What two things do you need in the sky at the same time to see a natural rainbow?',
      hi: 'आसमान में प्राकृतिक इंद्रधनुष देखने के लिए एक साथ किन दो चीज़ों का होना ज़रूरी है?',
    },
    visual: {
      type: 'equation',
      items: ['❓', '+', '❓', '=', '🌈'],
    },
    options: [
      { en: 'Sunlight and Raindrops', hi: 'धूप और बारिश की बूँदें' },
      { en: 'Moonlight and Snow', hi: 'चाँदनी और बर्फ' },
      { en: 'Wind and Fog', hi: 'हवा और कोहरा' },
      { en: 'Stars and Clouds', hi: 'तारे और बादल' },
    ],
    correctIndex: 0,
    hint: {
      en: 'A rainbow appears when white light bends through tiny water drops in the air!',
      hi: 'जब सफेद रोशनी हवा में मौजूद पानी की छोटी बूँदों से गुजरती है, तब इंद्रधनुष बनता है!',
    },
    fact: {
      en: 'Every rainbow is actually a full circle! From the ground we only see the top arc, but pilots in airplanes can sometimes see circular rainbows.',
      hi: 'हर इंद्रधनुष असल में एक पूरा गोला होता है! ज़मीन से हमें केवल आधा हिस्सा दिखता है, लेकिन हवाई जहाज़ से पूरा गोल इंद्रधनुष दिख सकता है।',
    },
  },
  {
    id: 'el_5',
    chapter: 'everyday_logic',
    category: 'logic',
    difficulty: 'pro',
    title: { en: 'Three Light Switches', hi: 'तीन स्विच की पहेली' },
    question: {
      en: 'A locked room has 1 bulb inside. Outside are 3 switches (only 1 turns it on). You can enter the room ONLY ONCE. How do you know which switch works?',
      hi: 'एक बंद कमरे में 1 बल्ब है, और बाहर 3 स्विच हैं (सिर्फ 1 से बल्ब जलता है)। आप कमरे में केवल 1 बार जा सकते हैं। सही स्विच कैसे पहचानेंगे?',
    },
    visual: {
      type: 'badge_scene',
      items: ['🎛️🎛️🎛️', '🚪', '💡', '🔥'],
    },
    options: [
      { en: 'Turn Switch 1 ON for 5 mins, turn it OFF, turn Switch 2 ON, then check bulb heat!', hi: 'स्विच 1 को 5 मिनट ऑन रखकर बंद करें, स्विच 2 ऑन करें, फिर बल्ब की गर्मी जांचें!' },
      { en: 'Turn all 3 switches ON and guess', hi: 'तीनों स्विच ऑन करें और अंदाज़ा लगाएं' },
      { en: 'Shake the switches to hear electricity', hi: 'बिजली सुनने के लिए स्विच हिलाएं' },
      { en: 'It is impossible to know', hi: 'यह पता लगाना असंभव है' },
    ],
    correctIndex: 0,
    hint: {
      en: 'A light bulb gives off TWO things: light AND heat!',
      hi: 'बल्ब दो चीज़ें देता है: रोशनी और गर्मी!',
    },
    fact: {
      en: 'Using heat as a second clue is called "lateral thinking"! If the bulb is off but warm, it was Switch 1; if on, Switch 2; if off and cold, Switch 3!',
      hi: 'गर्मी को दूसरे संकेत के रूप में उपयोग करना "लेटरल थिंकिंग" कहलाता है! बल्ब बंद पर गर्म है तो स्विच 1, जल रहा है तो स्विच 2, ठंडा और बंद है तो स्विच 3!',
    },
  },
  {
    id: 'el_6',
    chapter: 'everyday_logic',
    category: 'logic',
    difficulty: 'pro',
    title: { en: 'Calendar Logic', hi: 'कैलेंडर का तर्क' },
    question: {
      en: 'If the day AFTER tomorrow is Tuesday, what day was YESTERDAY?',
      hi: 'यदि परसों (आने वाला कल के बाद का दिन) मंगलवार (Tuesday) है, तो बीता हुआ कल (Yesterday) कौन-सा दिन था?',
    },
    visual: {
      type: 'sequence',
      items: ['Yesterday ❓', 'Today', 'Tomorrow', 'Tue'],
    },
    options: [
      { en: 'Saturday', hi: 'शनिवार (Saturday)' },
      { en: 'Sunday', hi: 'रविवार (Sunday)' },
      { en: 'Monday', hi: 'सोमवार (Monday)' },
      { en: 'Friday', hi: 'शुक्रवार (Friday)' },
    ],
    correctIndex: 0,
    hint: {
      en: 'If day after tomorrow = Tuesday, then Tomorrow = Monday, Today = Sunday...',
      hi: 'यदि परसों = मंगलवार, तो कल (आने वाला) = सोमवार, आज = रविवार...',
    },
    fact: {
      en: 'Working step-by-step from a known anchor ("Tuesday") prevents off-by-one mistakes—a core skill in coding and math!',
      hi: 'एक पक्के बिंदु ("मंगलवार") से कदम-दर-कदम पीछे गिनने से गलती नहीं होती—कोडिंग और गणित में यह बहुत काम आता है!',
    },
  },
  {
    id: 'el_7',
    chapter: 'everyday_logic',
    category: 'math',
    difficulty: 'pro',
    title: { en: 'Age Gap Puzzle', hi: 'उम्र के अंतर की पहेली' },
    question: {
      en: 'When Maya was 6 years old, her brother Kabir was half her age. Now Maya is 20. How old is Kabir?',
      hi: 'जब माया 6 साल की थी, तो उसका भाई कबीर उसकी आधी उम्र का था। अब माया 20 साल की है। कबीर कितने साल का है?',
    },
    visual: {
      type: 'badge_scene',
      items: ['👧 6 ➔ 20', '👦 3 ➔ ❓'],
    },
    options: [
      { en: '17', hi: '17' },
      { en: '10', hi: '10' },
      { en: '14', hi: '14' },
      { en: '16', hi: '16' },
    ],
    correctIndex: 0,
    hint: {
      en: 'Age difference never changes! When Maya was 6, Kabir was 3 (3 years younger).',
      hi: 'उम्र का अंतर कभी नहीं बदलता! जब माया 6 की थी, कबीर 3 का था (3 साल छोटा)।',
    },
    fact: {
      en: 'People often instinctively say "10" (half of 20), forgetting that two siblings always age by the exact same number of years!',
      hi: 'कई लोग झट से "10" (20 का आधा) बोल देते हैं, यह भूलकर कि दोनों भाई-बहन हर साल बराबर बड़े होते हैं!',
    },
  },
];

// Deterministic daily 3-puzzle picker based on YYYY-MM-DD
export function getDailyPuzzles(dateKey) {
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  const kidsPool = PUZZLES.filter((p) => p.difficulty === 'kids');
  const proPool = PUZZLES.filter((p) => p.difficulty === 'pro');

  const p1 = kidsPool[hash % kidsPool.length];
  const p2 = proPool[(hash + 3) % proPool.length];
  const p3 = PUZZLES[(hash + 7) % PUZZLES.length];

  // Ensure 3 distinct puzzles
  const selected = [p1];
  for (const candidate of [p2, p3, ...PUZZLES]) {
    if (!selected.some((s) => s.id === candidate.id)) {
      selected.push(candidate);
    }
    if (selected.length === 3) break;
  }
  return selected;
}
