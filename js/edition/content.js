export const phases = {
  menstrual: { name: 'Period', emoji: '🩸', summary: 'Low battery for lots of us. Rest and get cosy.' },
  follicular: { name: 'Pre-ovulation', emoji: '🌱', summary: 'Some of us feel lighter and brighter.' },
  ovulation: { name: 'Ovulation', emoji: '✨', summary: 'Desire is often higher. Some of us feel a bit brighter too.' },
  luteal: { name: 'Post-ovulation', emoji: '🌙', summary: 'Some of us slow down and feel more tired.' },
  premenstrual: { name: 'Before period', emoji: '🌧️', summary: "Feelings can sit closer to the surface. When it's hard, it's often called PMS. Go gently." },
};

export const outlook = {
  menstrual: { feeling: 'You might be tired and tender.', tip: 'Warm food, a heat pad and rest.' },
  follicular: { feeling: 'Can be a brighter stretch.', tip: "Plan something fun if you're up for it." },
  ovulation: { feeling: 'You might feel a bit brighter.', tip: 'A nice time to see people, if you fancy it.' },
  luteal: { feeling: 'You might be slowing down.', tip: 'A cosy night in might suit you better than big plans.' },
  premenstrual: { feeling: 'Feelings may run higher.', tip: 'Go easy on yourself.' },
};

export const topicGroups = ['YOUR MOOD', 'RELATIONSHIPS', 'DECISIONS & MONEY', 'BODY'];

export const topics = [
  {
    id: 'energy',
    group: 'BODY',
    emoji: '⚡',
    name: 'Energy',
    byPhase: {
      menstrual: { text: 'Often tired and heavy, with cramps or backache. Bloating often peaks around day 1.', research: 'well' },
      follicular: { text: 'Lots of us feel lighter once our period is over.', research: 'little' },
      ovulation: { text: 'Some of us feel more energetic now, others feel no different. Go by your own days.', research: 'little' },
      luteal: { text: 'You might feel a bit more tired. Your body runs slightly warmer, so you might feel hot.', research: 'some' },
      premenstrual: { text: 'Tiredness is common, and so are bloating, sore breasts and headaches.', research: 'well' },
    },
  },
  {
    id: 'sex',
    group: 'RELATIONSHIPS',
    emoji: '🔥',
    name: 'Sex & desire',
    byPhase: {
      menstrual: { text: 'Often lower, though some of us want it more during or just after.', research: 'some' },
      follicular: { text: 'Desire may start to build.', research: 'some' },
      ovulation: { text: 'On average, desire is highest around now. You might notice it, or you might not.', research: 'well' },
      luteal: { text: 'Desire often dips a little. Cuddles can win over sex.', research: 'some' },
      premenstrual: {
        text: "It may be lower. Bloating and sore breasts don't help. Any day of the month, you don't owe anyone a yes.",
        research: 'some',
      },
    },
  },
  {
    id: 'appetite',
    group: 'BODY',
    emoji: '🍫',
    name: 'Appetite',
    byPhase: {
      menstrual: {
        text: 'You might still want comfort food and chocolate. Cravings usually ease as your period goes on.',
        research: 'some',
      },
      follicular: { text: 'Appetite is often normal or a bit lower, with fewer cravings.', research: 'some' },
      ovulation: { text: "Some of us eat a little less around now. It's a small change, if any.", research: 'little' },
      luteal: { text: "You might get hungrier. On average we eat a bit more now, and that's normal.", research: 'some' },
      premenstrual: {
        text: 'Cravings are very common, sweet and salty ones especially. Regular meals and snacks can help keep you steady.',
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
        text: 'If the run-up was hard, this can be a relief. You might still feel tired or low. It often eases within a few days.',
        research: 'some',
      },
      follicular: { text: 'Some of us feel brighter and steadier now.', research: 'some' },
      ovulation: { text: "You might feel a little brighter and more outgoing. It's usually a small lift.", research: 'some' },
      luteal: {
        text: 'Often much the same as any other week. For some of us, the pre-period feelings start here.',
        research: 'little',
      },
      premenstrual: {
        text: "Some of us get quicker tears and mood swings. Some of us feel no different. Both are normal, and if it's hard for you, it's real.",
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
      menstrual: { text: 'Runs low on heavy or painful days.', research: 'some' },
      follicular: { text: 'It might be easier to find.', research: 'little' },
      ovulation: { text: 'Often still easy to find.', research: 'little' },
      luteal: { text: 'It may start to run a bit shorter.', research: 'little' },
      premenstrual: {
        text: 'Your fuse may be shorter. Things you shrug off all month (dishes, loud chewing, people being late) can suddenly get to you.',
        research: 'some',
      },
    },
  },
  {
    id: 'self',
    group: 'YOUR MOOD',
    emoji: '🪞',
    name: 'Self-worth',
    byPhase: {
      menstrual: { text: 'You might feel puffy or less attractive. It passes.', research: 'some' },
      follicular: { text: 'Confidence may pick up a little.', research: 'some' },
      ovulation: {
        text: "Lots of us feel a bit more attractive now. It's a small lift, and not everyone gets it.",
        research: 'some',
      },
      luteal: { text: 'Confidence steady, maybe slipping a little.', research: 'little' },
      premenstrual: {
        text: "You might be harder on yourself about your looks, work or relationship. Don't believe everything that voice says.",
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
      menstrual: { text: 'Comfort might win: treats, takeaway, "I deserve this" buys.', research: 'little' },
      follicular: { text: 'You might be more up for new things.', research: 'little' },
      ovulation: { text: 'Spontaneous plans might appeal more.', research: 'little' },
      luteal: { text: 'Probably much the same as usual.', research: 'little' },
      premenstrual: { text: "If you're feeling low, a quick treat can be tempting. Sleep on anything big.", research: 'little' },
    },
  },
  {
    id: 'openness',
    group: 'DECISIONS & MONEY',
    emoji: '🗺️',
    name: 'Openness to plans',
    byPhase: {
      menstrual: { text: 'You might not feel like plans. Easy, cosy things suit this week.', research: 'some' },
      follicular: { text: 'You might feel readier for plans or something new.', research: 'little' },
      ovulation: { text: 'You might feel more like going out and meeting people.', research: 'some' },
      luteal: { text: 'Routine and staying in might feel good.', research: 'little' },
      premenstrual: { text: 'You may feel less sociable. "Let\'s talk next week" is a fine answer.', research: 'some' },
    },
  },
  {
    id: 'thinking',
    group: 'DECISIONS & MONEY',
    emoji: '🧠',
    name: 'Thinking & decisions',
    note: 'Big studies find no clear change in reasoning, memory or intelligence across the cycle. What can change is mood, and mood colours how things feel.',
    byPhase: {
      menstrual: { text: 'Your thinking is clear, but tiredness and pain can make it harder to focus.', research: 'some' },
      follicular: { text: 'You may feel more motivated.', research: 'little' },
      ovulation: { text: "You might feel a bit bolder. The studies are small and don't agree.", research: 'little' },
      luteal: { text: 'Your thinking is as good as any other week.', research: 'some' },
      premenstrual: {
        text: 'Your logic is the same, your feelings are just louder. Some of us get brain fog. Write things down and come back to them.',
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
      follicular: { text: 'It may be easier to take things in your stride.', research: 'little' },
      ovulation: { text: 'You might feel a bit more playful.', research: 'little' },
      luteal: { text: 'You might start taking things more personally.', research: 'little' },
      premenstrual: {
        text: "You may react more strongly than usual. That doesn't mean you're wrong. Take a breath before you reply.",
        research: 'some',
      },
    },
  },
  {
    id: 'closeness',
    group: 'RELATIONSHIPS',
    emoji: '🫂',
    name: 'Closeness',
    byPhase: {
      menstrual: { text: 'You might want comfort: blankets, a hot water bottle, being looked after.', research: 'little' },
      follicular: { text: 'You might feel more like seeing your friends.', research: 'some' },
      ovulation: { text: 'You might feel more affectionate, and enjoy a bit of attention.', research: 'little' },
      luteal: { text: 'A quiet night in might appeal.', research: 'little' },
      premenstrual: {
        text: 'You might want a hug one minute and space the next. Tell people which one you need.',
        research: 'little',
      },
    },
  },
  {
    id: 'conflict',
    group: 'RELATIONSHIPS',
    emoji: '🗣️',
    name: 'Conflict',
    byPhase: {
      menstrual: { text: 'Heavy talks can wait on painful days.', research: 'little' },
      follicular: { text: 'A good time to talk things through, if you feel up to it.', research: 'little' },
      ovulation: { text: 'Also fine for talking things through.', research: 'little' },
      luteal: { text: "Fine for talks. Pick a moment when you're not tired.", research: 'little' },
      premenstrual: {
        text: "Things can feel bigger now. If it can wait and you'd like it to, write it down and come back to it. If someone is treating you badly, that's not your cycle, and it doesn't have to wait.",
        research: 'little',
      },
    },
  },
  {
    id: 'spending',
    group: 'DECISIONS & MONEY',
    emoji: '🛍️',
    name: 'Spending',
    byPhase: {
      menstrual: { text: 'Maybe a few comfort buys: food, cosy things, treats.', research: 'little' },
      follicular: { text: 'Probably no different.', research: 'little' },
      ovulation: { text: 'You may have heard we buy more clothes now. The research is thin.', research: 'little' },
      luteal: {
        text: "One survey found we're a little looser with money in the second half of the cycle. The effect was small.",
        research: 'little',
      },
      premenstrual: {
        text: 'Some of us shop to cheer ourselves up. Not sure? Leave it in the basket overnight.',
        research: 'little',
      },
    },
  },
  {
    id: 'stress',
    group: 'YOUR MOOD',
    emoji: '🌀',
    name: 'Stress',
    byPhase: {
      menstrual: { text: 'Pain and tiredness can make stress feel heavier.', research: 'some' },
      follicular: { text: 'Stress may feel easier to handle.', research: 'little' },
      ovulation: { text: 'Stress may still feel manageable.', research: 'little' },
      luteal: { text: 'Stress might be a bit harder to shake off.', research: 'little' },
      premenstrual: { text: 'You may worry more, or feel overwhelmed sooner.', research: 'some' },
    },
  },
  {
    id: 'sleep',
    group: 'BODY',
    emoji: '🛌',
    name: 'Sleep',
    byPhase: {
      menstrual: { text: 'Pain can disturb your sleep in the first few days, so you might feel you need more.', research: 'some' },
      follicular: { text: 'Often the easiest time to sleep well.', research: 'some' },
      ovulation: { text: 'Sleep is usually good.', research: 'little' },
      luteal: { text: 'Most of us run a little warmer at night, and some of us sleep more lightly.', research: 'little' },
      premenstrual: {
        text: 'Some of us sleep worse in the days before a period: restless nights, waking up, tired in the day. Others notice no change.',
        research: 'some',
      },
    },
  },
  {
    id: 'exercise',
    group: 'BODY',
    emoji: '🏃',
    name: 'Exercise',
    byPhase: {
      menstrual: {
        text: 'Regular exercise through the month can ease period pain. On the day, gentle is fine, and so is your normal workout.',
        research: 'some',
      },
      follicular: {
        text: 'If you feel lighter now, enjoy it. Your body can train well at any point in your cycle.',
        research: 'some',
      },
      ovulation: {
        text: "Some studies find we're a little stronger around now, others don't. Go by how you feel.",
        research: 'little',
      },
      luteal: { text: 'Carry on as you like. Most of us run a little warmer, so take it easy in hot weather.', research: 'some' },
      premenstrual: { text: 'Regular exercise may ease PMS. A walk counts, and rest is fine too.', research: 'some' },
    },
  },
  {
    id: 'skin',
    group: 'BODY',
    emoji: '🧴',
    name: 'Skin',
    byPhase: {
      menstrual: { text: 'Spots from before your period can hang around for a few days.', research: 'some' },
      follicular: { text: 'Skin often clears up after your period.', research: 'some' },
      ovulation: { text: "Some of us love our skin now, but there isn't much research on it.", research: 'little' },
      luteal: { text: "Some of us notice oilier skin. Studies don't agree on when.", research: 'little' },
      premenstrual: { text: 'Breakouts are common in the week before a period. Be gentle with your skin.', research: 'well' },
    },
  },
  {
    id: 'jealousy',
    group: 'RELATIONSHIPS',
    emoji: '👀',
    name: 'Jealousy',
    byPhase: {
      menstrual: { text: 'No clear pattern here.', research: 'little' },
      follicular: { text: 'No clear pattern here.', research: 'little' },
      ovulation: { text: "Studies don't agree on this one.", research: 'little' },
      luteal: { text: 'No clear pattern here.', research: 'little' },
      premenstrual: {
        text: 'If you\'re feeling low, it\'s easier to read too much into a late reply or a "like". Check the facts first.',
        research: 'little',
      },
    },
  },
];

export const researchLabels = { well: 'Well researched', some: 'Some research', little: 'Little research' };

export const advice = {
  menstrual: {
    do: ['Heat pad and painkillers to hand', 'Your favourite comfort food', 'Leave the chores for later'],
    avoid: ['Packing your diary', 'Forcing a workout when you feel rough', 'Skipping meals'],
  },
  follicular: {
    do: ['Plan trips and new things', "Sort out whatever's on your mind", 'Try a new class or hobby'],
    avoid: ['Spending all that energy on chores'],
  },
  ovulation: {
    do: ['A night out or a date', 'Wearing what makes you feel great', 'Seeing friends'],
    avoid: ['Saying yes to everything just because you feel good today'],
  },
  luteal: { do: ['A cosy night in', 'Cooking something warm', 'An early night'], avoid: ['Overbooking the calendar'] },
  premenstrual: {
    do: ['Keep snacks handy', 'Sleep on big purchases', 'Tell people close to you what you need', 'A walk or a bath', 'Tell your doctor if this week is hard every month'],
    avoid: [
      'Big decisions late at night',
      "Serious talks, if you'd rather wait",
      'Being hard on yourself',
      'Too much alcohol, or caffeine late in the day',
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

const inPerimenopause = (data) => data.settings.perimenopause === true;

// Energy and mood already ask about low energy and anxiety, so those two only show on older days that have them ticked.
export const symptoms = [
  { id: 'cramps', emoji: '🤕', label: 'Cramps' },
  { id: 'headache', emoji: '🤯', label: 'Headache' },
  { id: 'bloating', emoji: '🎈', label: 'Bloating' },
  { id: 'cravings', emoji: '🍫', label: 'Cravings' },
  { id: 'breasts', emoji: '💗', label: 'Sore breasts' },
  { id: 'skin', emoji: '🫧', label: 'Breakouts' },
  { id: 'back', emoji: '🦴', label: 'Backache' },
  { id: 'energy', emoji: '🔋', label: 'Low energy', isOffered: () => false, isShownAs: (draft) => draft.energy === 'low' },
  { id: 'nausea', emoji: '🤢', label: 'Nausea' },
  { id: 'anxious', emoji: '😰', label: 'Anxious', isOffered: () => false },
  { id: 'cant_sleep', emoji: '🌙', label: 'Poor sleep' },
  { id: 'migraine', emoji: '⚡', label: 'Migraine' },
  { id: 'diarrhoea', emoji: '🚽', label: 'Diarrhoea' },
  { id: 'constipation', emoji: '🪨', label: 'Constipation' },
  { id: 'discharge', emoji: '💧', label: 'Unusual discharge' },
  { id: 'high_drive', emoji: '🔥', label: 'Higher sex drive' },
  { id: 'low_drive', emoji: '❄️', label: 'Lower sex drive' },
  { id: 'hot_flushes', emoji: '🥵', label: 'Hot flushes', isOffered: inPerimenopause },
  { id: 'night_sweats', emoji: '💦', label: 'Night sweats', isOffered: inPerimenopause },
  { id: 'brain_fog', emoji: '🌫️', label: 'Brain fog', isOffered: inPerimenopause },
  { id: 'joint_pain', emoji: '🦵', label: 'Joint pain', isOffered: inPerimenopause },
  { id: 'dryness', emoji: '🏜️', label: 'Vaginal dryness', isOffered: inPerimenopause },
  { id: 'palpitations', emoji: '💓', label: 'Racing heart', isOffered: inPerimenopause },
];

export const remedies = [
  { id: 'heat', emoji: '♨️', label: 'Heat' },
  { id: 'painkillers', emoji: '💊', label: 'Painkillers' },
  { id: 'rest', emoji: '🛋️', label: 'Rest' },
  { id: 'movement', emoji: '🚶', label: 'Moving about' },
  { id: 'bath', emoji: '🛁', label: 'Bath or shower' },
  { id: 'massage', emoji: '💆', label: 'Massage' },
  { id: 'food', emoji: '🍲', label: 'Food or drink' },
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
      role: "Builds up the womb lining. When it gets high enough, it sets off the LH surge. For some of us, mood is a bit brighter when it's higher.",
    },
    {
      id: 'progesterone',
      name: 'Progesterone',
      role: 'Rises after ovulation and gets the womb lining ready for a pregnancy. It makes you a bit warmer, and can make you sleepy.',
    },
    { id: 'lh', name: 'LH', role: 'When it surges, it triggers the release of an egg (ovulation).' },
    { id: 'fsh', name: 'FSH', role: 'Helps an egg grow. It starts to rise just before your period.' },
    {
      id: 'testosterone',
      name: 'Testosterone',
      role: "There in small amounts, and it only changes a little over the month. What it does for our mood, energy and desire isn't clear yet.",
    },
  ],
  byPhase: {
    menstrual: {
      levels: { oestrogen: 'low', progesterone: 'low', lh: 'low', fsh: 'rising', testosterone: 'steady' },
      summary: 'Oestrogen and progesterone are at their lowest. FSH has started to rise, getting the next egg ready. Feeling tired now is common.',
    },
    follicular: {
      levels: { oestrogen: 'rising', progesterone: 'low', lh: 'low', fsh: 'falling', testosterone: 'steady' },
      summary: 'Oestrogen climbs, fastest in the last few days before ovulation. Some of us notice our mood lifting with it.',
    },
    ovulation: {
      levels: { oestrogen: 'peak', progesterone: 'rising', lh: 'peak', fsh: 'peak', testosterone: 'steady' },
      summary: 'Oestrogen peaks, then an LH surge triggers ovulation. Some of us feel more outgoing now, and some of us notice nothing at all.',
    },
    luteal: {
      levels: { oestrogen: 'rising', progesterone: 'peak', lh: 'low', fsh: 'low', testosterone: 'steady' },
      summary: 'Progesterone takes over and oestrogen has a second, smaller rise. Most of us run a little warmer, and might feel sleepier.',
    },
    premenstrual: {
      levels: { oestrogen: 'falling', progesterone: 'falling', lh: 'low', fsh: 'low', testosterone: 'steady' },
      summary: 'Oestrogen and progesterone both drop before your period. That may be part of why some of us feel more sensitive, bloated or tired.',
    },
  },
};

export const workouts = {
  menstrual: {
    intensity: 'Your pace',
    ideas: ['Walking', 'Yoga', 'Easy swim', 'Your usual workout'],
    tip: 'Do what feels good. Gentle is fine, and so is your normal workout. Keeping active through the month can ease period pain.',
    research: 'some',
  },
  follicular: {
    intensity: 'If you fancy it',
    ideas: ['Strength training', 'Running', 'HIIT', 'A new class'],
    tip: 'Some of us feel fresher after our period. A good time to try something new, if you fancy it.',
    research: 'little',
  },
  ovulation: {
    intensity: 'Your choice',
    ideas: ['Strength training', 'Running', 'Team sports', 'Dance'],
    tip: "Feeling good? Go for it. Feeling flat? That's normal too. Warm up well either way.",
    research: 'little',
  },
  luteal: {
    intensity: 'Your usual',
    ideas: ['Strength training', 'Cycling', 'Pilates', 'Steady cardio'],
    tip: 'You can train as normal. Most of us run slightly warmer, so drink enough and take it easy in the heat.',
    research: 'little',
  },
  premenstrual: {
    intensity: 'What feels good',
    ideas: ['Brisk walks', 'Yoga', 'Weights', 'Swimming'],
    tip: 'Regular exercise may help with PMS. Go lighter if you need to. Rest days count too.',
    research: 'some',
  },
};

export const selfCare = {
  menstrual: {
    food: "Iron-rich food like leafy greens, beans or red meat helps replace what you lose. If your periods are heavy or you're always worn out, ask your doctor for a blood test.",
    sleep: "You might need more sleep. A wrapped heat pad for 10 to 15 minutes before bed can ease cramps. Take it off before you fall asleep, so it doesn't burn you.",
    mind: 'Lower the bar this week. Resting counts as doing something.',
  },
  follicular: {
    food: 'Cravings are often quieter now, so it can be an easy time to try new meals.',
    sleep: 'Lots of us sleep well now. A steady bedtime helps keep it that way.',
    mind: "If you have more energy, use it to start the things you're excited about.",
  },
  ovulation: {
    food: 'Eat as you normally would. Regular meals keep you going.',
    sleep: 'Busy weeks eat into sleep, so protect a few early nights.',
    mind: "Enjoy feeling confident, and leave some space so you don't overcommit.",
  },
  luteal: {
    food: "You might get hungrier, and that's normal. Filling meals can help.",
    sleep: 'Most of us run a little warmer at night, so a cooler room and lighter bedding might help.',
    mind: 'Start winding your plans down and make room for quiet time.',
  },
  premenstrual: {
    food: "Smaller, more regular meals can help. Enjoy the chocolate if you fancy it. It won't fix PMS, but it doesn't have to.",
    sleep: 'You might sleep more lightly, so skip late caffeine and give yourself a calm bedtime.',
    mind: 'Things can feel bigger now. Be kind to yourself, and if it feels too heavy, tell someone.',
  },
};
