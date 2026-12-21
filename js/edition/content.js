export const phases = {
  menstrual: { name: 'Menstrual', emoji: '🩸', summary: 'Low battery. Time to rest and be cosy.' },
  follicular: { name: 'Follicular', emoji: '🌱', summary: 'Your energy and mood are climbing.' },
  ovulation: { name: 'Ovulation', emoji: '✨', summary: 'Your top energy, confidence and desire.' },
  luteal: { name: 'Luteal', emoji: '🌙', summary: 'Calmer and slowing down. Tiredness may creep in.' },
  premenstrual: { name: 'PMS', emoji: '🌧️', summary: 'Feelings run closer to the surface. Go gently.' },
};

export const outlook = {
  menstrual: { feeling: 'Tired, tender days.', tip: 'Warm food, a heat pad and rest.' },
  follicular: { feeling: 'Your good stretch.', tip: 'You may feel upbeat and easygoing. Plan something fun.' },
  ovulation: { feeling: 'Top energy and confidence.', tip: 'A great time to go out and see people.' },
  luteal: { feeling: 'Slowing down.', tip: 'Cosy nights in may suit you more than big plans.' },
  premenstrual: { feeling: 'Feelings may run high.', tip: 'Go easy on yourself.' },
};

export const topicGroups = ['YOUR MOOD', 'RELATIONSHIPS', 'DECISIONS & MONEY', 'BODY'];

export const topics = [
  {
    id: 'energy',
    group: 'BODY',
    emoji: '⚡',
    name: 'Energy',
    byPhase: {
      menstrual: { text: 'You may feel tired and heavy. Cramps and back pain are common.', research: 'well' },
      follicular: { text: 'Energy rises day by day. You may feel lighter.', research: 'some' },
      ovulation: { text: 'Highest energy of the cycle for many women.', research: 'some' },
      luteal: { text: 'Energy dips. Your body runs slightly warmer, so you may feel hot.', research: 'some' },
      premenstrual: { text: 'Bloating, sore breasts, headaches and heavy legs are common.', research: 'well' },
    },
  },
  {
    id: 'sex',
    group: 'RELATIONSHIPS',
    emoji: '🔥',
    name: 'Sex & desire',
    byPhase: {
      menstrual: { text: 'Often lower, though some women feel more desire during or just after.', research: 'some' },
      follicular: { text: 'Desire building.', research: 'some' },
      ovulation: {
        text: 'Highest desire of the cycle for many women. You may feel flirtier and notice attraction more.',
        research: 'well',
      },
      luteal: { text: 'Desire may drop off. Cuddles can appeal more than sex.', research: 'some' },
      premenstrual: { text: "Often low; bloating and sore breasts don't help. It's fine to say no.", research: 'some' },
    },
  },
  {
    id: 'appetite',
    group: 'BODY',
    emoji: '🍫',
    name: 'Appetite',
    byPhase: {
      menstrual: { text: 'Comfort food, warm meals and chocolate often appeal.', research: 'some' },
      follicular: { text: 'Appetite normal or lower. Often the easiest time to eat well.', research: 'some' },
      ovulation: { text: 'Appetite at its lowest for many women.', research: 'some' },
      luteal: { text: 'You may get hungrier; your body burns a little more energy now.', research: 'some' },
      premenstrual: {
        text: 'Strong cravings for sweet, salty and carbs are common. Regular meals and snacks can keep you steady.',
        research: 'well',
      },
    },
  },
  {
    id: 'emotions',
    group: 'YOUR MOOD',
    emoji: '💧',
    name: 'Emotions',
    byPhase: {
      menstrual: {
        text: 'Relief that the run-up is over, but you may feel tired and low. Mood often lifts after day 2–3.',
        research: 'some',
      },
      follicular: { text: 'Often your most stable, positive mood. Things roll off more easily.', research: 'some' },
      ovulation: { text: 'Often upbeat and outgoing.', research: 'some' },
      luteal: { text: 'Calmer and more inward. Small things may start to land harder.', research: 'some' },
      premenstrual: {
        text: "Feelings can hit harder now: quicker tears, mood swings. It's real, and it's common.",
        research: 'well',
      },
    },
  },
  {
    id: 'patience',
    group: 'YOUR MOOD',
    emoji: '🧨',
    name: 'Patience',
    byPhase: {
      menstrual: { text: 'Patience may run low on heavy or painful days.', research: 'some' },
      follicular: { text: 'Patience high.', research: 'some' },
      ovulation: { text: 'Patience high.', research: 'some' },
      luteal: { text: 'Patience may slowly shrink.', research: 'some' },
      premenstrual: {
        text: 'Shortest fuse. Things you shrug off all month (dishes, loud chewing, lateness) may suddenly get to you.',
        research: 'well',
      },
    },
  },
  {
    id: 'self',
    group: 'YOUR MOOD',
    emoji: '🪞',
    name: 'Self-worth',
    byPhase: {
      menstrual: { text: 'You may feel puffy or less attractive. It passes.', research: 'some' },
      follicular: { text: 'Confidence returning.', research: 'some' },
      ovulation: { text: 'You may feel your most attractive and want to dress up or take photos.', research: 'some' },
      luteal: { text: 'Confidence steady, maybe slipping a little.', research: 'little' },
      premenstrual: {
        text: 'You may be harder on yourself about looks, work or your relationship. Try not to trust that voice too much.',
        research: 'some',
      },
    },
  },
  {
    id: 'impulse',
    group: 'DECISIONS & MONEY',
    emoji: '🎲',
    name: 'Impulse: saying yes to things',
    byPhase: {
      menstrual: { text: 'Comfort-driven: treats, takeaway, "I deserve this" buys.', research: 'little' },
      follicular: { text: 'More up for new things and saying yes to plans, while still thinking it through.', research: 'little' },
      ovulation: { text: 'You may feel most adventurous, keener on spontaneous plans and bold ideas.', research: 'little' },
      luteal: { text: 'Back to cautious and routine.', research: 'little' },
      premenstrual: {
        text: 'Impulses can be emotional: "treat myself" buys and snap decisions to feel better. Sleep on anything big.',
        research: 'some',
      },
    },
  },
  {
    id: 'openness',
    group: 'DECISIONS & MONEY',
    emoji: '🗺️',
    name: 'Openness to plans',
    byPhase: {
      menstrual: { text: 'You may not feel like plans. Easy, cosy things suit this time.', research: 'some' },
      follicular: { text: 'A good time to plan trips or try something new. Curiosity tends to rise.', research: 'some' },
      ovulation: { text: 'Probably up for going out and meeting people. Great for outings and dates.', research: 'some' },
      luteal: { text: 'You may prefer routine and staying in.', research: 'little' },
      premenstrual: { text: 'New ideas may feel like pressure. It\'s fine to say "let\'s talk next week".', research: 'some' },
    },
  },
  {
    id: 'thinking',
    group: 'DECISIONS & MONEY',
    emoji: '🧠',
    name: 'Thinking & decisions',
    note: 'Research finds no real change in reasoning, memory or intelligence across the cycle. What changes is mood, and mood colours how things feel.',
    byPhase: {
      menstrual: { text: 'Your thinking is clear, but tiredness and pain can make focus harder.', research: 'some' },
      follicular: { text: 'You may feel focused and motivated. A good time to plan and decide.', research: 'little' },
      ovulation: { text: 'You may feel confident and willing to take a bit more risk.', research: 'little' },
      luteal: { text: 'Steady and detail-focused.', research: 'little' },
      premenstrual: {
        text: 'Your logic is the same, but feelings are louder. Some women notice brain fog. Write things down and revisit them.',
        research: 'some',
      },
    },
  },
  {
    id: 'reactions',
    group: 'YOUR MOOD',
    emoji: '🌋',
    name: 'Reactions',
    byPhase: {
      menstrual: { text: 'Pain can make you quicker to snap.', research: 'some' },
      follicular: { text: 'Reactions feel in proportion.', research: 'some' },
      ovulation: { text: 'Reactions in proportion, maybe more playful.', research: 'little' },
      luteal: { text: 'You may start taking things more personally.', research: 'little' },
      premenstrual: {
        text: 'Strongest reactions. Your feelings are real, even if the trigger seems small. A pause before replying can help.',
        research: 'well',
      },
    },
  },
  {
    id: 'closeness',
    group: 'RELATIONSHIPS',
    emoji: '🫂',
    name: 'Closeness',
    byPhase: {
      menstrual: { text: 'You may want comfort: blankets, a hot water bottle, being looked after.', research: 'some' },
      follicular: { text: 'You may feel sociable and want to see friends.', research: 'some' },
      ovulation: { text: 'You may feel most affectionate and enjoy attention.', research: 'some' },
      luteal: { text: 'Home-body mode. Quiet nights in.', research: 'some' },
      premenstrual: {
        text: 'You may swing between "hold me" and "leave me alone" in the same hour. It\'s fine to say which you need.',
        research: 'some',
      },
    },
  },
  {
    id: 'conflict',
    group: 'RELATIONSHIPS',
    emoji: '🗣️',
    name: 'Conflict',
    byPhase: {
      menstrual: { text: 'Heavy talks can wait on painful days.', research: 'some' },
      follicular: { text: 'Often the best time to talk through problems calmly.', research: 'some' },
      ovulation: { text: 'Good for talking things through; you may feel more forgiving.', research: 'little' },
      luteal: { text: 'OK for talks, but keep them short.', research: 'little' },
      premenstrual: {
        text: 'Things may feel bigger now. If it can wait, note it down and raise it in a week or two.',
        research: 'well',
      },
    },
  },
  {
    id: 'spending',
    group: 'DECISIONS & MONEY',
    emoji: '🛍️',
    name: 'Spending',
    byPhase: {
      menstrual: { text: 'Comfort buys: food, cosy things, treats.', research: 'little' },
      follicular: { text: 'Normal spending.', research: 'little' },
      ovulation: { text: 'Some studies find more spending on clothes, beauty and looks.', research: 'some' },
      luteal: { text: 'Normal to rising.', research: 'little' },
      premenstrual: { text: 'More impulse buying. Sales and online baskets can be harder to resist.', research: 'some' },
    },
  },
  {
    id: 'stress',
    group: 'YOUR MOOD',
    emoji: '🌀',
    name: 'Stress',
    byPhase: {
      menstrual: { text: 'Moderate; physical discomfort adds to it.', research: 'some' },
      follicular: { text: 'You may handle stress best now.', research: 'some' },
      ovulation: { text: 'Stress tends to feel manageable.', research: 'little' },
      luteal: { text: 'Stress may feel harder to handle.', research: 'little' },
      premenstrual: { text: 'You may worry more, overthink or feel overwhelmed sooner.', research: 'well' },
    },
  },
  {
    id: 'sleep',
    group: 'BODY',
    emoji: '🛌',
    name: 'Sleep',
    byPhase: {
      menstrual: { text: 'Pain can disturb sleep, and you may need more of it.', research: 'some' },
      follicular: { text: 'You may sleep well.', research: 'some' },
      ovulation: { text: 'Sleep tends to be good.', research: 'little' },
      luteal: { text: 'You may feel warmer at night, and sleep can get lighter.', research: 'some' },
      premenstrual: { text: 'Worst sleep for many women: restless nights, waking up, tired in the day.', research: 'some' },
    },
  },
  {
    id: 'exercise',
    group: 'BODY',
    emoji: '🏃',
    name: 'Exercise',
    byPhase: {
      menstrual: { text: 'Gentle walks and stretching may feel best. No need to push.', research: 'some' },
      follicular: { text: 'A great time for hard workouts and trying new sports.', research: 'some' },
      ovulation: { text: 'You may feel strongest now.', research: 'little' },
      luteal: { text: 'Moderate exercise suits many women.', research: 'little' },
      premenstrual: { text: 'Lighter activity. A walk can help your mood, but rest is fine too.', research: 'some' },
    },
  },
  {
    id: 'skin',
    group: 'BODY',
    emoji: '🧴',
    name: 'Skin',
    byPhase: {
      menstrual: { text: 'Skin can be dull or spotty.', research: 'some' },
      follicular: { text: 'Skin clearing.', research: 'some' },
      ovulation: { text: '"Glow": skin often at its best.', research: 'some' },
      luteal: { text: 'Skin may start to get oilier.', research: 'some' },
      premenstrual: { text: 'Breakouts are common, especially on the chin and jaw. Be gentle with your skin.', research: 'well' },
    },
  },
  {
    id: 'jealousy',
    group: 'RELATIONSHIPS',
    emoji: '👀',
    name: 'Jealousy',
    byPhase: {
      menstrual: { text: 'Low to moderate.', research: 'little' },
      follicular: { text: 'You may feel secure.', research: 'little' },
      ovulation: { text: 'You may notice other people more, and feel a bit more jealous of rivals.', research: 'little' },
      luteal: { text: 'Secure, or wanting a little more closeness.', research: 'little' },
      premenstrual: {
        text: 'You may read more into a late reply or a "like". Check the facts before you act on the feeling.',
        research: 'some',
      },
    },
  },
];

export const researchLabels = { well: 'Well researched', some: 'Some research', little: 'Little research' };

export const advice = {
  menstrual: {
    do: ['Heat pad and painkillers to hand', 'Your favourite comfort food', 'Leave chores for later'],
    avoid: ['Packing your diary', 'Pushing hard workouts', 'Skipping meals'],
  },
  follicular: {
    do: ['Plan trips and new things', 'Sort out anything on your mind', 'Try a new class or hobby'],
    avoid: ['Using all that energy on chores'],
  },
  ovulation: {
    do: ['A night out or a date', 'Wearing what makes you feel great', 'Seeing friends'],
    avoid: ['Overcommitting while you feel unstoppable'],
  },
  luteal: { do: ['Plan a cosy night in', 'Cook something warm', 'An early night'], avoid: ['Overbooking the calendar'] },
  premenstrual: {
    do: ['Keep snacks handy', 'Sleep on big purchases', 'Tell people close to you what you need', 'A walk or a bath'],
    avoid: [
      'Big decisions late at night',
      'Serious talks that can wait',
      'Being hard on yourself',
      'Too much caffeine or alcohol',
    ],
  },
};

export const moods = [
  { id: 'happy', emoji: '😄', label: 'Happy' },
  { id: 'affectionate', emoji: '🥰', label: 'Loving' },
  { id: 'fine', emoji: '🙂', label: 'Fine' },
  { id: 'tired', emoji: '😴', label: 'Tired' },
  { id: 'sensitive', emoji: '🥺', label: 'Sensitive' },
  { id: 'sad', emoji: '😢', label: 'Sad' },
  { id: 'anxious', emoji: '😟', label: 'Anxious' },
  { id: 'irritable', emoji: '😤', label: 'Irritable' },
  { id: 'angry', emoji: '😡', label: 'Angry' },
];

export const symptoms = [
  { id: 'cramps', emoji: '🤕', label: 'Cramps' },
  { id: 'headache', emoji: '🤯', label: 'Headache' },
  { id: 'bloating', emoji: '🎈', label: 'Bloating' },
  { id: 'cravings', emoji: '🍫', label: 'Cravings' },
  { id: 'breasts', emoji: '💗', label: 'Sore breasts' },
  { id: 'skin', emoji: '🫧', label: 'Breakouts' },
  { id: 'back', emoji: '🦴', label: 'Backache' },
  { id: 'energy', emoji: '🔋', label: 'Low energy' },
  { id: 'nausea', emoji: '🤢', label: 'Nausea' },
  { id: 'anxious', emoji: '😰', label: 'Anxious' },
  { id: 'cant_sleep', emoji: '🌙', label: 'Poor sleep' },
];

export const cravings = [
  { id: 'chocolate', emoji: '🍫', label: 'Chocolate' },
  { id: 'sweet', emoji: '🍬', label: 'Sweets' },
  { id: 'salty', emoji: '🍟', label: 'Salty' },
  { id: 'carbs', emoji: '🍕', label: 'Carbs' },
  { id: 'cheesy', emoji: '🧀', label: 'Cheesy' },
  { id: 'spicy', emoji: '🌶️', label: 'Spicy' },
  { id: 'icecream', emoji: '🍦', label: 'Ice cream' },
  { id: 'warm', emoji: '🍜', label: 'Warm food' },
  { id: 'fizzy', emoji: '🥤', label: 'Fizzy drinks' },
  { id: 'fruit', emoji: '🍓', label: 'Fruit' },
];

export const hormones = {
  list: [
    {
      id: 'oestrogen',
      name: 'Oestrogen',
      role: 'Tends to lift your energy, mood and confidence, and builds up the womb lining.',
    },
    {
      id: 'progesterone',
      name: 'Progesterone',
      role: 'Rises after ovulation; it can make you feel calmer and sleepier, and a bit warmer.',
    },
    { id: 'lh', name: 'LH', role: 'The hormone that triggers the release of an egg (ovulation) when it surges.' },
    { id: 'fsh', name: 'FSH', role: 'Helps eggs grow in the ovaries at the start of each cycle.' },
    {
      id: 'testosterone',
      name: 'Testosterone',
      role: 'Present in small amounts; it plays a part in desire, drive and energy.',
    },
  ],
  byPhase: {
    menstrual: {
      levels: { oestrogen: 'low', progesterone: 'low', lh: 'low', fsh: 'rising', testosterone: 'low' },
      summary: 'Your hormones are at their lowest, which can leave you tired and flat. FSH starts rising to get the next cycle going.',
    },
    follicular: {
      levels: { oestrogen: 'rising', progesterone: 'low', lh: 'low', fsh: 'falling', testosterone: 'rising' },
      summary: 'Oestrogen climbs day by day, and many women feel their energy and mood lift with it.',
    },
    ovulation: {
      levels: { oestrogen: 'peak', progesterone: 'rising', lh: 'peak', fsh: 'peak', testosterone: 'peak' },
      summary: 'Oestrogen peaks and an LH surge triggers ovulation. Testosterone also rises a little, so you may feel your most confident and flirty.',
    },
    luteal: {
      levels: { oestrogen: 'rising', progesterone: 'peak', lh: 'low', fsh: 'low', testosterone: 'falling' },
      summary: 'Progesterone takes over and oestrogen has a second, smaller rise. You may feel calmer, warmer and a bit sleepier.',
    },
    premenstrual: {
      levels: { oestrogen: 'falling', progesterone: 'falling', lh: 'low', fsh: 'low', testosterone: 'low' },
      summary: 'Oestrogen and progesterone both drop before your period. That fall is linked to feeling more sensitive, bloated or tired.',
    },
  },
};

export const workouts = {
  menstrual: {
    intensity: 'Gentle',
    ideas: ['Walking', 'Yoga', 'Stretching', 'Easy swim'],
    tip: 'Gentle movement may ease cramps and lift your mood. If you feel good, there is no need to hold back.',
    research: 'some',
  },
  follicular: {
    intensity: 'Strong',
    ideas: ['Strength training', 'Running', 'HIIT', 'A new class'],
    tip: 'Many women feel ready to push harder now. A good time to try something new, if your body agrees.',
    research: 'little',
  },
  ovulation: {
    intensity: 'Peak',
    ideas: ['Heavy lifting', 'Sprints', 'Team sports', 'Dance'],
    tip: 'You may feel strongest now. Warm up well, and go by how your body feels on the day.',
    research: 'little',
  },
  luteal: {
    intensity: 'Steady',
    ideas: ['Steady cardio', 'Pilates', 'Cycling', 'Moderate weights'],
    tip: 'You may run warmer and tire sooner, so steady sessions and extra water can help.',
    research: 'little',
  },
  premenstrual: {
    intensity: 'Moderate',
    ideas: ['Brisk walks', 'Yoga', 'Light weights', 'Swimming'],
    tip: 'Regular exercise may help with PMS symptoms like low mood and bloating. Go lighter if you need to; rest days count too.',
    research: 'some',
  },
};

export const selfCare = {
  menstrual: {
    food: 'Iron-rich foods like leafy greens, beans or red meat may help replace what you lose.',
    sleep: 'You may need more sleep; a heat pad in bed can help with cramps.',
    mind: 'Lower the bar this week and let rest count as doing something.',
  },
  follicular: {
    food: 'Your appetite is calmer, so it can be an easy time to try fresh, new meals.',
    sleep: 'You may sleep well now; a steady bedtime helps keep it that way.',
    mind: "Use the extra energy to plan and start things you're excited about.",
  },
  ovulation: {
    food: 'You may eat less now, but regular meals keep your energy steady.',
    sleep: 'Busy weeks can eat into sleep, so protect a few early nights.',
    mind: "Enjoy feeling confident, and leave some space so you don't overcommit.",
  },
  luteal: {
    food: 'You may get hungrier; filling meals with protein and fibre can help.',
    sleep: 'You may run warmer at night, so a cooler room and lighter bedding can help.',
    mind: 'Start winding down your plans and make room for quiet time.',
  },
  premenstrual: {
    food: 'Regular meals with complex carbs, and magnesium-rich foods like nuts and dark chocolate, may ease cravings and mood dips.',
    sleep: 'Sleep can get lighter, so cut back on late caffeine and give yourself a calm bedtime.',
    mind: 'If everything feels bigger, it may just be this phase. Be kind to yourself.',
  },
};
