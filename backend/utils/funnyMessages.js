// Funny messages based on sleep duration (Bilingual)
const sleepMessages = {
  en: {
    lessThan3: [
      "Did you even sleep, or just blink slowly? 😴",
      "That's not sleep, that's a power blink! 👀",
      "Your coffee machine misses you already! ☕",
      "Sleep duration: Hummingbird mode activated! 🐦",
      "You slept less than a medical student during finals week! 🏥",
      "Is this sleep or just aggressive resting? 🤔",
      "Your pillow feels neglected! 😢"
    ],
    lessThan5: [
      "That's barely enough sleep for a raccoon! 🦝",
      "You're running on caffeine and pure willpower! 💪",
      "Sleep tracker or insomnia tracker? We're confused! 🤷",
      "Your alarm clock is laughing at you! ⏰",
      "Less sleep than a new parent! 👶",
      "Energy levels: zombie mode! 🧟",
      "Did Netflix keep you hostage again? 📺"
    ],
    lessThan7: [
      "Not bad, but your body is sending passive-aggressive signals! 😅",
      "Functional, but optimal? Nah! 📊",
      "You're in the 'I'll sleep when I'm dead' club! ⚰️",
      "Close enough... if you're a robot! 🤖",
      "Your productivity is sponsored by coffee! ☕",
      "Sleep: C+ grade! Room for improvement! 📝"
    ],
    optimal: [
      "Congrats! You slept like a normal human being! 🎉",
      "Perfect! Your body doesn't hate you today! ❤️",
      "8 hours! Someone read the manual! 📖",
      "Sleeping Beauty has competition! 💎",
      "You've unlocked the 'Functional Adult' achievement! 🏆",
      "Science approves of your sleep schedule! 🔬",
      "Your pillow is proud of you! 🛏️"
    ],
    moreThan9: [
      "Did you hibernate? 🐻",
      "That's not sleep, that's time travel to the future! ⏰",
      "Are you preparing for winter? 🥶",
      "Your bed has Stockholm syndrome! 🛏️",
      "Sleeping more than a cat! Impressive! 🐱",
      "You slept so long, you probably missed breakfast AND lunch! 🍳",
      "Were you recharging your batteries? 🔋"
    ],
    extreme: [
      "Is this sleep or a coma? Should we call someone? 🏥",
      "You've transcended sleep and entered hibernation! 🐻",
      "12+ hours?! Are you secretly a sloth? 🦥",
      "You slept through an entire continent's timezone! 🌍",
      "Guinness World Records wants to talk to you! 📞",
      "Your bed misses you... wait, you never left! 🛏️"
    ]
  },
  ar: {
    lessThan3: [
      "هو ده نوم ولا رمشة عين طويلة؟ 😴",
      "ده مش نوم، ده غفوة سريعة! 👀",
      "ماكينة القهوة بتاعتك اشتاقتلك! ☕",
      "نمت أقل من طالب طب في الامتحانات! 🏥",
      "ده نوم ولا راحة عنيفة؟ 🤔",
      "المخدة حاسة إنك ناسيها! 😢",
      "وضع الطائر الطنان مُفعّل! 🐦"
    ],
    lessThan5: [
      "ده نوم راكون بالعافية! 🦝",
      "شغال على قهوة وإرادة حديدية! 💪",
      "متتبع نوم ولا متتبع أرق؟ محتارين! 🤷",
      "المنبه بيضحك عليك! ⏰",
      "نمت أقل من أم جديدة! 👶",
      "مستوى الطاقة: وضع الزومبي! 🧟",
      "نتفليكس خطفتك تاني؟ 📺"
    ],
    lessThan7: [
      "مش وحش، بس جسمك بيبعتلك إشارات غاضبة! 😅",
      "شغال؟ آه. مثالي؟ لأ! 📊",
      "إنت في نادي 'هنام لما أموت'! ⚰️",
      "قريب كفاية... لو كنت روبوت! 🤖",
      "إنتاجيتك برعاية القهوة! ☕",
      "النوم: درجة C+! في مجال للتحسين! 📝"
    ],
    optimal: [
      "مبروك! نمت زي البني آدم! 🎉",
      "تمام! جسمك مش زعلان منك النهارده! ❤️",
      "8 ساعات! واحد قرا التعليمات! 📖",
      "الجمال النائم عنده منافس! 💎",
      "فتحت إنجاز 'الكبير العاقل'! 🏆",
      "العلم موافق على جدول نومك! 🔬",
      "المخدة فخورة بيك! 🛏️"
    ],
    moreThan9: [
      "هو ده نوم ولا بيات شتوي؟ 🐻",
      "ده مش نوم، ده سفر عبر الزمن للمستقبل! ⏰",
      "بتجهز للشتا؟ 🥶",
      "السرير عنده متلازمة ستوكهولم! 🛏️",
      "نمت أكتر من القطط! رهيب! 🐱",
      "نمت كتير لدرجة إنك فوّت الفطار والغدا! 🍳",
      "كنت بتشحن البطارية؟ 🔋"
    ],
    extreme: [
      "ده نوم ولا غيبوبة؟ نتصل بحد؟ 🏥",
      "تجاوزت النوم ودخلت البيات الشتوي! 🐻",
      "12+ ساعة؟! إنت كسلان مستخبي؟ 🦥",
      "نمت طول وقت قارة كاملة! 🌍",
      "موسوعة جينيس عايزة تكلمك! 📞",
      "السرير اشتاقلك... استنى، إنت مطلعتش منه! 🛏️"
    ]
  }
};

// Get random funny message based on duration
exports.getRandomFunnyMessage = (duration, lang = 'en') => {
  let category;
  
  if (duration < 3) {
    category = 'lessThan3';
  } else if (duration < 5) {
    category = 'lessThan5';
  } else if (duration < 7) {
    category = 'lessThan7';
  } else if (duration >= 7 && duration <= 9) {
    category = 'optimal';
  } else if (duration > 9 && duration <= 12) {
    category = 'moreThan9';
  } else {
    category = 'extreme';
  }
  
  const messages = sleepMessages[lang]?.[category] || sleepMessages.en[category];
  return messages[Math.floor(Math.random() * messages.length)];
};

// Funny comparisons with national averages
const comparisons = [
  "You slept {diff} hours {comparison} the national average of 6.8 hours!",
  "Compared to the average person, you're {status}!",
  "Your sleep duration is {percentage}% of what doctors recommend!",
  "If sleep was a sport, you'd be {ranking}!",
  "You're sleeping like a {animal}!"
];

exports.getComparison = (averageDuration, lang = 'en') => {
  const nationalAverage = 6.8;
  const recommended = 8;
  const diff = Math.abs(averageDuration - nationalAverage).toFixed(1);
  const percentage = Math.round((averageDuration / recommended) * 100);
  
  const comparison = averageDuration > nationalAverage ? 'more than' : 'less than';
  const comparisonAr = averageDuration > nationalAverage ? 'أكتر من' : 'أقل من';
  const status = averageDuration > nationalAverage ? 'winning at life' : 'running on empty';
  const statusAr = averageDuration > nationalAverage ? 'كسبان في الحياة' : 'شغال على الفاضي';
  const ranking = averageDuration > 7 ? 'winning gold' : 'in the minor leagues';
  const rankingAr = averageDuration > 7 ? 'كسبان الدهب' : 'في الدرجة التانية';
  
  let animal, animalAr;
  if (averageDuration < 5) {
    animal = 'caffeinated squirrel';
    animalAr = 'سنجاب مخمور قهوة';
  } else if (averageDuration < 7) {
    animal = 'busy bee';
    animalAr = 'نحلة مشغولة';
  } else if (averageDuration < 9) {
    animal = 'smart human';
    animalAr = 'إنسان ذكي';
  } else {
    animal = 'lazy panda';
    animalAr = 'باندا كسلان';
  }
  
  const templates = lang === 'ar' ? [
    `نمت ${diff} ساعة ${comparisonAr} المتوسط الوطني 6.8 ساعة!`,
    `مقارنة بالشخص العادي، إنت ${statusAr}!`,
    `مدة نومك ${percentage}% من اللي الدكاترة بينصحوا بيه!`,
    `لو النوم رياضة، كنت ${rankingAr}!`,
    `إنت بتنام زي ${animalAr}!`
  ] : [
    `You slept ${diff} hours ${comparison} the national average of 6.8 hours!`,
    `Compared to the average person, you're ${status}!`,
    `Your sleep duration is ${percentage}% of what doctors recommend!`,
    `If sleep was a sport, you'd be ${ranking}!`,
    `You're sleeping like a ${animal}!`
  ];
  
  return templates[Math.floor(Math.random() * templates.length)];
};

// Motivational (sarcastic) insults
const insults = {
  en: {
    terrible: [
      "Your ancestors are disappointed! 👻",
      "Even your pillow gave up on you! 🛏️",
      "Sleep is free, you know! 💸",
      "Your body is filing a complaint! 📝",
      "This is why aliens won't visit us! 👽"
    ],
    poor: [
      "Your future self is plotting revenge! ⚔️",
      "Coffee companies are making statues of you! ☕",
      "Your mattress feels unused! 🛏️",
      "Dark circles called, they're moving in permanently! 🐼",
      "Your phone's screen time is judging you! 📱"
    ],
    okay: [
      "Meh. Your body deserves better! 😐",
      "C's get degrees, but A's feel better! 📚",
      "You're doing the bare minimum! 🤷",
      "Your potential is napping without you! 😴",
      "Close, but no cigar (or good sleep)! 🚬"
    ],
    good: [
      "Not bad! Your body sent a thank you card! 💌",
      "Decent! Keep it up, sleepy champion! 🏆",
      "Your bed is finally getting proper use! 🛏️",
      "Science approves! Keep the streak going! 🔬",
      "You're adulting correctly! 👏"
    ],
    excellent: [
      "Wow! Are you sponsored by Mattress Company? 🛏️",
      "Sleep goals! You're living the dream (literally)! 💤",
      "Your sleep schedule is *chef's kiss* 👨‍🍳",
      "This is how humans are supposed to function! 🎉",
      "You've mastered the art of sleeping! 🎨"
    ]
  },
  ar: {
    terrible: [
      "أجدادك زعلانين منك! 👻",
      "حتى المخدة استسلمت منك! 🛏️",
      "النوم مجاني، تعرف كده؟ 💸",
      "جسمك بيقدم شكوى ضدك! 📝",
      "عشان كده الفضائيين مش جايين عندنا! 👽"
    ],
    poor: [
      "نفسك في المستقبل بيخطط للانتقام! ⚔️",
      "شركات القهوة عاملالك تماثيل! ☕",
      "المرتبة حاسة إنها مش مستخدمة! 🛏️",
      "الهالات السودا اتصلت، قالوا هيسكنوا دايم! 🐼",
      "وقت الشاشة بتاع موبايلك بيحكم عليك! 📱"
    ],
    okay: [
      "مش بطال. بس جسمك يستاهل أحسن! 😐",
      "المجموع بيعدّي، بس الامتياز أحسن! 📚",
      "إنت بتعمل الحد الأدنى! 🤷",
      "قدراتك بتنام من غيرك! 😴",
      "قريب، بس مش كفاية! 🚬"
    ],
    good: [
      "مش وحش! جسمك بعتلك كارت شكر! 💌",
      "تمام! كمّل يا بطل النوم! 🏆",
      "السرير أخيراً بيتستخدم صح! 🛏️",
      "العلم موافق! استمر كده! 🔬",
      "إنت كبرت صح! 👏"
    ],
    excellent: [
      "وااو! إنت راعي شركة المراتب؟ 🛏️",
      "أهداف النوم! إنت عايش الحلم (حرفياً)! 💤",
      "جدول نومك *قُبلة شيف* 👨‍🍳",
      "كده الناس المفروض تشتغل! �",
      "إنت إتقنت فن النوم! �🎨"
    ]
  }
};

exports.getMotivationalInsult = (averageDuration, lang = 'en') => {
  let category;
  
  if (averageDuration < 5) category = 'terrible';
  else if (averageDuration < 6.5) category = 'poor';
  else if (averageDuration < 7.5) category = 'okay';
  else if (averageDuration < 9) category = 'good';
  else category = 'excellent';
  
  const messages = insults[lang]?.[category] || insults.en[category];
  return messages[Math.floor(Math.random() * messages.length)];
};

// Random sleep facts (fun edition)
exports.getRandomSleepFact = () => {
  const facts = [
    "Humans spend about 1/3 of their life sleeping. You're using yours wisely... right? 🤔",
    "The record for the longest time without sleep is 264 hours. Please don't try to beat it! 😴",
    "Your brain is more active during REM sleep than when you're awake! Mind blown! 🧠",
    "Dolphins sleep with one eye open. You're not a dolphin, so both eyes closed please! 🐬",
    "12% of people dream entirely in black and white. Are you living in the past? 📺",
    "You can't sneeze while sleeping. Your body said 'no achoo for you!' 🤧",
    "Falling sensation when sleeping? That's called a hypnic jerk! 🤸",
    "Babies sleep 16 hours a day. Living the dream! 👶"
  ];
  
  return facts[Math.floor(Math.random() * facts.length)];
};
