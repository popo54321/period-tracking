export const phases = {
  menstrual: { name: 'Menstrual', emoji: '🩸', summary: 'Low battery. Rest and get cosy.' },
  follicular: { name: 'Follicular', emoji: '🌱', summary: 'Energy and mood on the way up.' },
  ovulation: { name: 'Ovulation', emoji: '✨', summary: 'Your top energy, confidence and desire.' },
  luteal: { name: 'Luteal', emoji: '🌙', summary: 'Calmer and slowing down. Tiredness creeps in.' },
  premenstrual: { name: 'PMS', emoji: '🌧️', summary: 'Feelings closer to the surface. Go gently.' },
};

export const outlook = {
  menstrual: { feeling: 'Tired, tender days.', tip: 'Warm food, a heat pad and rest.' },
  follicular: { feeling: 'Your good stretch.', tip: 'Upbeat and easygoing. Plan something fun.' },
  ovulation: { feeling: 'Top energy and confidence.', tip: 'A great time to go out and see people.' },
  luteal: { feeling: 'Slowing down.', tip: 'A cosy night in might suit you better than big plans.' },
  premenstrual: { feeling: 'Feelings running high.', tip: 'Go easy on yourself.' },
};

export const topicGroups = ['YOUR MOOD', 'RELATIONSHIPS', 'DECISIONS & MONEY', 'BODY'];

export const topics = [
  {
    id: 'energy',
    group: 'BODY',
    emoji: '⚡',
    name: 'Energy',
    byPhase: {
      menstrual: { text: 'Tired and heavy, often with cramps or backache.', research: 'well' },
      follicular: { text: 'Energy builds day by day, and you feel lighter.', research: 'some' },
      ovulation: { text: 'For lots of us, the most energetic days of the cycle.', research: 'some' },
      luteal: { text: 'Energy dips. Your body runs a little warmer, so you might feel hot.', research: 'some' },
      premenstrual: { text: 'Bloating, sore breasts, headaches and heavy legs are common.', research: 'well' },
    },
  },
  {
    id: 'sex',
    group: 'RELATIONSHIPS',
    emoji: '🔥',
    name: 'Sex & desire',
    byPhase: {
      menstrual: { text: 'Often lower, though some of us want it more during or just after.', research: 'some' },
      follicular: { text: 'Desire building.', research: 'some' },
      ovulation: {
        text: 'Peak desire for lots of us. You feel flirtier and notice attraction more.',
        research: 'well',
      },
      luteal: { text: 'Desire drops off. Cuddles can win over sex.', research: 'some' },
      premenstrual: { text: "Often low. Bloating and sore breasts don't help. You don't owe anyone a yes.", research: 'some' },
    },
  },
  {
    id: 'appetite',
    group: 'BODY',
    emoji: '🍫',
    name: 'Appetite',
    byPhase: {
      menstrual: { text: 'Comfort food, warm meals, chocolate.', research: 'some' },
      follicular: { text: 'Appetite normal or lower. Often the easiest time to eat well.', research: 'some' },
      ovulation: { text: 'Appetite at its lowest for lots of us.', research: 'some' },
      luteal: { text: 'You get hungrier. Your body burns a bit more energy now.', research: 'some' },
      premenstrual: {
        text: 'Strong cravings for sweet, salty and carbs. Regular meals and snacks help keep you steady.',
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
        text: 'Relief that the run-up is over, but you might feel tired and low. It usually lifts after day 2 or 3.',
        research: 'some',
      },
      follicular: { text: 'Often your most stable, positive mood. Things roll off you.', research: 'some' },
      ovulation: { text: 'Upbeat and outgoing.', research: 'some' },
      luteal: { text: 'Calmer and more inward. Small things start to land harder.', research: 'some' },
      premenstrual: {
        text: "Feelings hit harder: quicker tears, mood swings. It's real, and you're far from the only one.",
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
      follicular: { text: 'Plenty of it.', research: 'some' },
      ovulation: { text: 'Still plenty.', research: 'some' },
      luteal: { text: 'Slowly shrinking.', research: 'some' },
      premenstrual: {
        text: 'Shortest fuse. Things you shrug off all month (dishes, loud chewing, people being late) suddenly get to you.',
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
      menstrual: { text: 'You might feel puffy or less attractive. It passes.', research: 'some' },
      follicular: { text: 'Confidence coming back.', research: 'some' },
      ovulation: { text: 'Lots of us feel our most attractive now. Dressing up and taking photos feel easy.', research: 'some' },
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
      menstrual: { text: 'Comfort-driven: treats, takeaway, "I deserve this" buys.', research: 'little' },
      follicular: { text: 'More up for new things and saying yes to plans, while still thinking them through.', research: 'little' },
      ovulation: { text: 'Your most adventurous. Spontaneous plans and bold ideas appeal.', research: 'little' },
      luteal: { text: 'Back to careful and routine.', research: 'little' },
      premenstrual: {
        text: 'Impulses get emotional: "treat myself" buys, snap decisions to feel better. Sleep on anything big.',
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
      menstrual: { text: 'You might not feel like plans. Easy, cosy things suit this week.', research: 'some' },
      follicular: { text: 'A good time to plan trips or try something new. You feel more curious.', research: 'some' },
      ovulation: { text: 'Up for going out and meeting people. Great for nights out and dates.', research: 'some' },
      luteal: { text: 'Routine and staying in feel good.', research: 'little' },
      premenstrual: { text: 'New ideas can feel like pressure. "Let\'s talk next week" is a fine answer.', research: 'some' },
    },
  },
  {
    id: 'thinking',
    group: 'DECISIONS & MONEY',
    emoji: '🧠',
    name: 'Thinking & decisions',
    note: 'Research finds no real change in reasoning, memory or intelligence across the cycle. What changes is mood, and mood colours how things feel.',
    byPhase: {
      menstrual: { text: 'Your thinking is clear, but tiredness and pain can make it harder to focus.', research: 'some' },
      follicular: { text: 'Focused and motivated. A good time to plan and make decisions.', research: 'little' },
      ovulation: { text: 'Confident, and up for a bit more risk.', research: 'little' },
      luteal: { text: 'Steady and detail-focused.', research: 'little' },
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
      follicular: { text: 'Reactions feel in proportion.', research: 'some' },
      ovulation: { text: 'In proportion, maybe more playful.', research: 'little' },
      luteal: { text: 'You might start taking things more personally.', research: 'little' },
      premenstrual: {
        text: 'Your strongest reactions. Your feelings are real, even if the trigger seems small. Take a breath before you reply.',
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
      menstrual: { text: 'You want comfort: blankets, a hot water bottle, being looked after.', research: 'some' },
      follicular: { text: 'Sociable. You want to see your friends.', research: 'some' },
      ovulation: { text: 'Your most affectionate. Attention feels nice.', research: 'some' },
      luteal: { text: 'Homebody mode. Quiet nights in.', research: 'some' },
      premenstrual: {
        text: 'You can swing from "hold me" to "leave me alone" in the same hour. Tell people which one you need.',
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
      ovulation: { text: 'Good for talking things through. You feel more forgiving.', research: 'little' },
      luteal: { text: 'Fine for talks, but keep them short.', research: 'little' },
      premenstrual: {
        text: 'Things feel bigger now. If it can wait, write it down and bring it up in a week or two.',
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
      ovulation: { text: 'Some studies find we spend more on clothes, beauty and looks.', research: 'some' },
      luteal: { text: 'Normal to rising.', research: 'little' },
      premenstrual: { text: 'More impulse buys. Sales and online baskets are harder to resist.', research: 'some' },
    },
  },
  {
    id: 'stress',
    group: 'YOUR MOOD',
    emoji: '🌀',
    name: 'Stress',
    byPhase: {
      menstrual: { text: 'Moderate. Feeling rough adds to it.', research: 'some' },
      follicular: { text: 'You handle stress best now.', research: 'some' },
      ovulation: { text: 'Stress feels manageable.', research: 'little' },
      luteal: { text: 'Stress gets harder to shake off.', research: 'little' },
      premenstrual: { text: 'You worry more, overthink and feel overwhelmed sooner.', research: 'well' },
    },
  },
  {
    id: 'sleep',
    group: 'BODY',
    emoji: '🛌',
    name: 'Sleep',
    byPhase: {
      menstrual: { text: 'Pain can disturb your sleep, and you might need more of it.', research: 'some' },
      follicular: { text: 'You sleep well.', research: 'some' },
      ovulation: { text: 'Sleep is usually good.', research: 'little' },
      luteal: { text: 'You run warmer at night, and sleep can get lighter.', research: 'some' },
      premenstrual: { text: 'Worst sleep of the month for lots of us: restless nights, waking up, tired in the day.', research: 'some' },
    },
  },
  {
    id: 'exercise',
    group: 'BODY',
    emoji: '🏃',
    name: 'Exercise',
    byPhase: {
      menstrual: { text: 'Gentle walks and stretching often feel best. No need to push.', research: 'some' },
      follicular: { text: 'A great time for hard workouts and trying new sports.', research: 'some' },
      ovulation: { text: 'You might feel your strongest now.', research: 'little' },
      luteal: { text: 'Moderate exercise suits lots of us.', research: 'little' },
      premenstrual: { text: 'Lighter activity. A walk can lift your mood, and rest is fine too.', research: 'some' },
    },
  },
  {
    id: 'skin',
    group: 'BODY',
    emoji: '🧴',
    name: 'Skin',
    byPhase: {
      menstrual: { text: 'Skin can be dull or spotty.', research: 'some' },
      follicular: { text: 'Skin clearing up.', research: 'some' },
      ovulation: { text: 'The "glow": skin often at its best.', research: 'some' },
      luteal: { text: 'Skin starts getting oilier.', research: 'some' },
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
      follicular: { text: 'You feel secure.', research: 'little' },
      ovulation: { text: 'You notice other people more, and might feel more jealous of rivals.', research: 'little' },
      luteal: { text: 'Secure, or wanting a bit more closeness.', research: 'little' },
      premenstrual: {
        text: 'Easier to read too much into a late reply or a "like". Check the facts before you act on the feeling.',
        research: 'some',
      },
    },
  },
];

export const researchLabels = { well: 'Well researched', some: 'Some research', little: 'Little research' };

export const advice = {
  menstrual: {
    do: ['Heat pad and painkillers to hand', 'Your favourite comfort food', 'Leave the chores for later'],
    avoid: ['Packing your diary', 'Pushing hard workouts', 'Skipping meals'],
  },
  follicular: {
    do: ['Plan trips and new things', "Sort out whatever's on your mind", 'Try a new class or hobby'],
    avoid: ['Spending all that energy on chores'],
  },
  ovulation: {
    do: ['A night out or a date', 'Wearing what makes you feel great', 'Seeing friends'],
    avoid: ['Saying yes to everything while you feel unstoppable'],
  },
  luteal: { do: ['A cosy night in', 'Cooking something warm', 'An early night'], avoid: ['Overbooking the calendar'] },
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

const inPerimenopause = (data) => data.settings.perimenopause === true;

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
      role: 'Tends to lift your energy, mood and confidence. It also builds up the womb lining.',
    },
    {
      id: 'progesterone',
      name: 'Progesterone',
      role: 'Rises after ovulation. It can make you calmer, sleepier and a bit warmer.',
    },
    { id: 'lh', name: 'LH', role: 'When it surges, it triggers the release of an egg (ovulation).' },
    { id: 'fsh', name: 'FSH', role: 'Helps eggs grow in the ovaries at the start of each cycle.' },
    {
      id: 'testosterone',
      name: 'Testosterone',
      role: 'There in small amounts. It plays a part in desire, drive and energy.',
    },
  ],
  byPhase: {
    menstrual: {
      levels: { oestrogen: 'low', progesterone: 'low', lh: 'low', fsh: 'rising', testosterone: 'low' },
      summary: 'Your hormones are at their lowest, which can leave you tired and flat. FSH starts rising to get the next cycle going.',
    },
    follicular: {
      levels: { oestrogen: 'rising', progesterone: 'low', lh: 'low', fsh: 'falling', testosterone: 'rising' },
      summary: 'Oestrogen climbs day by day, and lots of us feel our energy and mood lift with it.',
    },
    ovulation: {
      levels: { oestrogen: 'peak', progesterone: 'rising', lh: 'peak', fsh: 'peak', testosterone: 'peak' },
      summary: 'Oestrogen peaks and an LH surge triggers ovulation. Testosterone rises a little too, so you might feel your most confident and flirty.',
    },
    luteal: {
      levels: { oestrogen: 'rising', progesterone: 'peak', lh: 'low', fsh: 'low', testosterone: 'falling' },
      summary: 'Progesterone takes over and oestrogen has a second, smaller rise. You might feel calmer, warmer and a bit sleepier.',
    },
    premenstrual: {
      levels: { oestrogen: 'falling', progesterone: 'falling', lh: 'low', fsh: 'low', testosterone: 'low' },
      summary: 'Oestrogen and progesterone both drop before your period. That drop is linked to feeling more sensitive, bloated or tired.',
    },
  },
};

export const workouts = {
  menstrual: {
    intensity: 'Gentle',
    ideas: ['Walking', 'Yoga', 'Stretching', 'Easy swim'],
    tip: 'Gentle movement can ease cramps and lift your mood. If you feel good, go for it.',
    research: 'some',
  },
  follicular: {
    intensity: 'Harder',
    ideas: ['Strength training', 'Running', 'HIIT', 'A new class'],
    tip: 'Lots of us feel ready to push harder now. A good time to try something new, if your body agrees.',
    research: 'little',
  },
  ovulation: {
    intensity: 'Hardest',
    ideas: ['Heavy lifting', 'Sprints', 'Team sports', 'Dance'],
    tip: 'You might feel your strongest. Warm up well and go by how you feel on the day.',
    research: 'little',
  },
  luteal: {
    intensity: 'Steady',
    ideas: ['Steady cardio', 'Pilates', 'Cycling', 'Moderate weights'],
    tip: 'You run warmer and tire sooner, so steady sessions and extra water help.',
    research: 'little',
  },
  premenstrual: {
    intensity: 'Moderate',
    ideas: ['Brisk walks', 'Yoga', 'Light weights', 'Swimming'],
    tip: 'Regular exercise can help with PMS, like low mood and bloating. Go lighter if you need to. Rest days count too.',
    research: 'some',
  },
};

export const selfCare = {
  menstrual: {
    food: 'Iron-rich food like leafy greens, beans or red meat helps replace what you lose.',
    sleep: 'You might need more sleep. A heat pad in bed helps with cramps.',
    mind: 'Lower the bar this week. Resting counts as doing something.',
  },
  follicular: {
    food: "Your appetite is calmer, so it's an easy time to try new, fresh meals.",
    sleep: 'You probably sleep well now. A steady bedtime keeps it that way.',
    mind: "Use the extra energy to plan and start the things you're excited about.",
  },
  ovulation: {
    food: 'You might eat less now, but regular meals keep your energy steady.',
    sleep: 'Busy weeks eat into sleep, so protect a few early nights.',
    mind: "Enjoy feeling confident, and leave some space so you don't overcommit.",
  },
  luteal: {
    food: 'You get hungrier. Filling meals with protein and fibre help.',
    sleep: 'You run warmer at night, so a cooler room and lighter bedding help.',
    mind: 'Start winding your plans down and make room for quiet time.',
  },
  premenstrual: {
    food: 'Regular meals with complex carbs, plus magnesium-rich food like nuts and dark chocolate, may ease cravings and mood dips.',
    sleep: 'Sleep gets lighter, so cut back on late caffeine and give yourself a calm bedtime.',
    mind: 'If everything feels bigger, it might just be this phase. Be kind to yourself.',
  },
};
