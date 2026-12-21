/* My Cycle — all text content. Edit here to change wording.
 * Evidence: S = Strong, M = Moderate, W = Weak.
 * Order of each `t` array: [period, fresh, peak, settling, watchout]
 * (The 'watchout' key is kept for saved data; it is shown as 'Pre-period'.)
 */
(function (root) {
  'use strict';

  const PHASE_INFO = {
    period:   { name: 'Period',      emoji: '🩸', short: 'Low battery. Time to rest and be cosy.',
                outlook: 'You may feel tired and tender. Comfort comes first.' },
    fresh:    { name: 'Fresh start', emoji: '🌱', short: 'Your energy and mood are climbing.',
                outlook: 'You may feel brighter and more open. Good days ahead.' },
    peak:     { name: 'Peak',        emoji: '✨', short: 'Your top energy, confidence and desire.',
                outlook: 'You may feel confident, social and flirty.' },
    settling: { name: 'Settling',    emoji: '🌙', short: 'Calmer and slowing down. You may start to tire.',
                outlook: 'You may want quiet nights in. Your patience may start to thin.' },
    watchout: { name: 'Pre-period',  emoji: '🌧️', short: 'You may feel more sensitive. Go gently.',
                outlook: 'You may feel more sensitive. Go easy on yourself.' },
  };

  const CATEGORIES = [
    { id: 'energy', emoji: '🔋', group: 'BODY', icon: '⚡', name: 'Energy', t: [
      ['You may feel tired and heavy. Cramps and back pain are common.', 'S'],
      ['Energy rises day by day. You may feel lighter.', 'M'],
      ['Highest energy of the cycle for many women.', 'M'],
      ['Energy dips. Your body runs slightly warmer, so you may feel hot.', 'M'],
      ['Bloating, sore breasts, headaches and heavy legs are common.', 'S'],
    ]},
    { id: 'sex', group: 'RELATIONSHIPS', icon: '🔥', name: 'Sex & desire', t: [
      ['Often lower, though some women feel more desire during or just after.', 'M'],
      ['Desire building.', 'M'],
      ['Highest desire of the cycle for many women. You may feel flirtier and notice attraction more.', 'S'],
      ['Desire may drop off. Cuddles may appeal more than sex.', 'M'],
      ['Often low; bloating and sore breasts don\'t help. It\'s fine to say no.', 'M'],
    ]},
    { id: 'appetite', group: 'BODY', icon: '🍫', name: 'Appetite', t: [
      ['You may want comfort food, warm food and chocolate.', 'M'],
      ['Appetite normal or lower. Often the easiest time to eat well.', 'M'],
      ['Appetite at its lowest for many women.', 'M'],
      ['You may get hungrier; your body burns a little more energy now.', 'M'],
      ['Strong cravings for sweet, salty and carbs are common. Regular meals and snacks can keep you steady.', 'S'],
    ]},
    { id: 'emotions', group: 'YOUR MOOD', icon: '💧', name: 'Emotions', t: [
      ['Relief that the run-up is over, but you may feel tired and low. Mood often lifts after day 2–3.', 'M'],
      ['Often your most stable, positive mood. Things roll off more easily.', 'M'],
      ['You may feel upbeat, confident and outgoing.', 'M'],
      ['Calmer and more inward. Small things may start to land harder.', 'M'],
      ['You may feel things more intensely, cry more easily or have mood swings. Your feelings are valid.', 'S'],
    ]},
    { id: 'patience', group: 'YOUR MOOD', icon: '🧨', name: 'Patience', t: [
      ['Patience may run low on heavy or painful days.', 'M'],
      ['Patience high.', 'M'],
      ['Patience high.', 'M'],
      ['Patience may slowly shrink.', 'M'],
      ['Shortest fuse. Things you shrug off all month (dishes, loud chewing, lateness) may suddenly get to you.', 'S'],
    ]},
    { id: 'self', group: 'YOUR MOOD', icon: '🪞', name: 'Self-worth', t: [
      ['You may feel puffy or less attractive. It passes.', 'M'],
      ['Confidence returning.', 'M'],
      ['You may feel your most attractive and want to dress up or take photos.', 'M'],
      ['Confidence steady, maybe slipping a little.', 'W'],
      ['You may be harder on yourself about looks, work or your relationship. Try not to trust that voice too much.', 'M'],
    ]},
    { id: 'impulse', group: 'DECISIONS & MONEY', icon: '🎲', name: 'Impulse: saying yes to things', t: [
      ['Comfort-driven: treats, takeaway, "I deserve this" buys.', 'W'],
      ['More up for new things and saying yes to plans, while still thinking it through.', 'W'],
      ['You may feel most adventurous: keener on spontaneous ideas, risks and trying something bold.', 'W'],
      ['Back to cautious and routine.', 'W'],
      ['Impulses can be emotional: "treat myself" buys and snap decisions to feel better. Sleep on anything big.', 'M'],
    ]},
    { id: 'openness', group: 'DECISIONS & MONEY', icon: '🗺️', name: 'Openness to plans', t: [
      ['You may not feel like plans. Easy, cosy things suit this time.', 'M'],
      ['A good time to plan trips, try new activities or make changes. You may feel more curious.', 'M'],
      ['You may feel very open, social and adventurous. Great for outings and dates.', 'M'],
      ['You may prefer routine and staying in.', 'W'],
      ['New ideas may feel like pressure. It\'s fine to say "let\'s talk next week".', 'M'],
    ]},
    { id: 'thinking', group: 'DECISIONS & MONEY', icon: '🧠', name: 'Thinking & decisions', note: 'Research finds no real change in reasoning, memory or intelligence across the cycle. What changes is mood, and mood colours how things feel.', t: [
      ['Your thinking is clear, but tiredness and pain can make focus harder.', 'M'],
      ['You may feel focused and motivated. A good time to plan and decide.', 'W'],
      ['You may feel confident and willing to take a bit more risk.', 'W'],
      ['Steady and detail-focused.', 'W'],
      ['Your logic is the same, but feelings are louder. Some women notice brain fog. Write things down and revisit them.', 'M'],
    ]},
    { id: 'reactions', group: 'YOUR MOOD', icon: '🌋', name: 'Reactions', t: [
      ['Pain can make you quicker to snap.', 'M'],
      ['Reactions feel in proportion.', 'M'],
      ['Reactions in proportion, maybe more playful.', 'W'],
      ['You may start taking things more personally.', 'W'],
      ['Strongest reactions. Your feelings are real, even if the trigger seems small. A pause before replying can help.', 'S'],
    ]},
    { id: 'closeness', group: 'RELATIONSHIPS', icon: '🫂', name: 'Closeness', t: [
      ['You may want comfort: blankets, a hot water bottle, being looked after.', 'M'],
      ['You may feel sociable and want to see friends.', 'M'],
      ['You may feel most affectionate and enjoy attention.', 'M'],
      ['Home-body mode. Quiet nights in.', 'M'],
      ['You may swing between "hold me" and "leave me alone" in the same hour. It\'s fine to say which you need.', 'M'],
    ]},
    { id: 'conflict', group: 'RELATIONSHIPS', icon: '🗣️', name: 'Conflict', t: [
      ['Heavy talks can wait on painful days.', 'M'],
      ['Often the best time to talk through problems calmly.', 'M'],
      ['Good for talking things through; you may feel more forgiving.', 'W'],
      ['OK for talks, but keep them short.', 'W'],
      ['Things may feel bigger now. If it can wait, note it down and raise it in a week or two.', 'S'],
    ]},
    { id: 'spending', group: 'DECISIONS & MONEY', icon: '🛍️', name: 'Spending', t: [
      ['Comfort buys: food, cosy things, treats.', 'W'],
      ['Normal spending.', 'W'],
      ['Some studies find more spending on clothes, beauty and looks.', 'M'],
      ['Normal to rising.', 'W'],
      ['More impulse buying. Sales and online baskets can be harder to resist.', 'M'],
    ]},
    { id: 'stress', group: 'YOUR MOOD', icon: '🌀', name: 'Stress', t: [
      ['Moderate; physical discomfort adds to it.', 'M'],
      ['You may handle stress best now.', 'M'],
      ['You may handle stress well.', 'W'],
      ['Stress may feel harder to handle.', 'W'],
      ['You may worry more, overthink or feel overwhelmed sooner.', 'S'],
    ]},
    { id: 'sleep', group: 'BODY', icon: '🛌', name: 'Sleep', t: [
      ['Pain can disturb sleep, and you may need more of it.', 'M'],
      ['You may sleep well.', 'M'],
      ['You may sleep well.', 'W'],
      ['You may feel warmer at night, and sleep can get lighter.', 'M'],
      ['Worst sleep for many women: restless nights, waking up, tired in the day.', 'M'],
    ]},
    { id: 'exercise', group: 'BODY', icon: '🏃', name: 'Exercise', t: [
      ['Gentle walks and stretching may feel best. No need to push.', 'M'],
      ['A great time for hard workouts and trying new sports.', 'M'],
      ['You may feel strongest now.', 'W'],
      ['Moderate exercise suits many women.', 'W'],
      ['Lighter activity. A walk can help your mood, but rest is fine too.', 'M'],
    ]},
    { id: 'skin', group: 'BODY', icon: '🧴', name: 'Skin', t: [
      ['Skin can be dull or spotty.', 'M'],
      ['Skin clearing.', 'M'],
      ['"Glow": skin often at its best.', 'M'],
      ['Skin may start to get oilier.', 'M'],
      ['Breakouts are common, especially on the chin and jaw. Be gentle with your skin.', 'S'],
    ]},
    { id: 'jealousy', group: 'RELATIONSHIPS', icon: '👀', name: 'Jealousy', t: [
      ['Low to moderate.', 'W'],
      ['You may feel secure.', 'W'],
      ['You may notice other people more, and feel a bit more jealous of rivals.', 'W'],
      ['Secure, or wanting a little more closeness.', 'W'],
      ['You may read more into a late reply or a "like". Check the facts before you act on the feeling.', 'M'],
    ]},
  ];

  // Self-care per phase. UI labels: do = "TRY", dont = "GO EASY ON".
  const PLAYBOOK = {
    period:   { do: ['Heat pad and painkillers to hand', 'Your favourite comfort food', 'Leave chores for later'],
                dont: ['Packing your diary', 'Pushing hard workouts', 'Skipping meals'] },
    fresh:    { do: ['Plan trips and new things', 'Sort out anything on your mind', 'Try a new class or hobby'],
                dont: ['Spending it all on routine'] },
    peak:     { do: ['A night out or a date', 'Wearing what makes you feel great', 'Seeing friends'],
                dont: ['Overcommitting while you feel unstoppable'] },
    settling: { do: ['Plan a cosy night in', 'Cook something warm', 'An early night'],
                dont: ['Overbooking the calendar'] },
    watchout: { do: ['Keep snacks handy', 'Sleep on big purchases', 'Tell people close to you what you need', 'A walk or a bath'],
                dont: ['Big decisions late at night', 'Serious talks that can wait', 'Being hard on yourself', 'Too much caffeine or alcohol'] },
  };

  const MOODS = [
    { id: 'happy',        emoji: '😄', label: 'Happy' },
    { id: 'affectionate', emoji: '🥰', label: 'Loving' },
    { id: 'fine',         emoji: '🙂', label: 'Fine' },
    { id: 'tired',        emoji: '😴', label: 'Tired' },
    { id: 'sensitive',    emoji: '🥺', label: 'Sensitive' },
    { id: 'sad',          emoji: '😢', label: 'Sad' },
    { id: 'anxious',      emoji: '😟', label: 'Anxious' },
    { id: 'irritable',    emoji: '😤', label: 'Irritable' },
    { id: 'angry',        emoji: '😡', label: 'Angry' },
  ];

  const SYMPTOMS = [
    { id: 'cramps', emoji: '🤕',   label: 'Cramps' },
    { id: 'headache', emoji: '🤯', label: 'Headache' },
    { id: 'bloating', emoji: '🎈', label: 'Bloating' },
    { id: 'cravings', emoji: '🍫', label: 'Cravings' },
    { id: 'breasts', emoji: '💗',  label: 'Sore breasts' },
    { id: 'skin', emoji: '🫧', label: 'Breakouts' },
    { id: 'back', emoji: '🦴', label: 'Backache' },
    { id: 'energy', emoji: '🔋', label: 'Low energy' },
    { id: 'nausea', emoji: '🤢', label: 'Nausea' },
    { id: 'anxious', emoji: '😰', label: 'Anxious' },
    { id: 'cant_sleep', emoji: '🌙', label: 'Poor sleep' },
  ];

  // Food cravings. Typical by phase: the strongest research signal is sweet / high-fat /
  // carb cravings in the week or so before a period; comfort food during it.
  const CRAVINGS = [
    { id: 'chocolate', emoji: '🍫', label: 'Chocolate' },
    { id: 'sweet',     emoji: '🍬', label: 'Sweets' },
    { id: 'salty',     emoji: '🍟', label: 'Salty' },
    { id: 'carbs',     emoji: '🍕', label: 'Carbs' },
    { id: 'cheesy',    emoji: '🧀', label: 'Cheesy' },
    { id: 'spicy',     emoji: '🌶️', label: 'Spicy' },
    { id: 'icecream',  emoji: '🍦', label: 'Ice cream' },
    { id: 'warm',      emoji: '🍜', label: 'Warm food' },
    { id: 'fizzy',     emoji: '🥤', label: 'Fizzy drinks' },
    { id: 'fruit',     emoji: '🍓', label: 'Fruit' },
  ];
  const CRAVING_TYPICAL = {
    period:   { ids: ['chocolate', 'warm', 'carbs'],  tip: 'You may want comfort food. A warm meal and a bit of chocolate can help.' },
    fresh:    { ids: ['fruit', 'spicy', 'fizzy'],     tip: 'Your appetite is calmer. Lighter, fresher food may appeal.' },
    peak:     { ids: ['fruit', 'spicy', 'icecream'],  tip: 'Your appetite may be at its lowest. Still eat regular meals.' },
    settling: { ids: ['carbs', 'cheesy', 'sweet'],    tip: 'You may get hungrier. Stock up on snacks you enjoy.' },
    watchout: { ids: ['chocolate', 'salty', 'sweet'], tip: 'Cravings often peak now. Enjoy the treat; regular meals help keep them in check.' },
  };

  const FLOWS = [
    { id: 'spotting', label: 'Spotting' },
    { id: 'unknown',  label: 'Period' },
    { id: 'light',    label: 'Light' },
    { id: 'medium',   label: 'Medium' },
    { id: 'heavy',    label: 'Heavy' },
    { id: 'end',      label: 'Last day' },
  ];

  const GROUPS = ['YOUR MOOD', 'RELATIONSHIPS', 'DECISIONS & MONEY', 'BODY'];

  const OUTLOOK = {
    period: 'You may feel tired and tender. Warm food, a heat pad and rest.',
    fresh: 'Your good stretch. You may feel upbeat and easygoing. Plan something fun.',
    peak: 'Top energy and confidence. A great time to go out and see people.',
    settling: 'Slowing down. Cosy nights in may suit you more than big plans.',
    watchout: 'You may feel more sensitive. Go easy on yourself.',
  };

  // Hormone levels for a typical 28-day cycle. Level words: low, rising, high, peak, falling.
  const HORMONES = {
    list: [
      { id: 'oestrogen',    name: 'Oestrogen',    what: 'Tends to lift your energy, mood and confidence, and builds up the womb lining.' },
      { id: 'progesterone', name: 'Progesterone', what: 'Rises after ovulation; it can make you feel calmer and sleepier, and a bit warmer.' },
      { id: 'lh',           name: 'LH',           what: 'The hormone that triggers the release of an egg (ovulation) when it surges.' },
      { id: 'fsh',          name: 'FSH',          what: 'Helps eggs grow in the ovaries at the start of each cycle.' },
      { id: 'testosterone', name: 'Testosterone', what: 'Present in small amounts; it plays a part in desire, drive and energy.' },
    ],
    phases: {
      period:   { levels: { oestrogen: 'low', progesterone: 'low', lh: 'low', fsh: 'rising', testosterone: 'low' },
                  summary: 'Your hormones are at their lowest, which can leave you tired and flat. FSH starts rising to get the next cycle going.' },
      fresh:    { levels: { oestrogen: 'rising', progesterone: 'low', lh: 'low', fsh: 'falling', testosterone: 'rising' },
                  summary: 'Oestrogen climbs day by day, and many women feel their energy and mood lift with it.' },
      peak:     { levels: { oestrogen: 'peak', progesterone: 'rising', lh: 'peak', fsh: 'peak', testosterone: 'peak' },
                  summary: 'Oestrogen peaks and an LH surge triggers ovulation. Testosterone also rises a little, so you may feel your most confident and flirty.' },
      settling: { levels: { oestrogen: 'rising', progesterone: 'peak', lh: 'low', fsh: 'low', testosterone: 'falling' },
                  summary: 'Progesterone takes over and oestrogen has a second, smaller rise. You may feel calmer, warmer and a bit sleepier.' },
      watchout: { levels: { oestrogen: 'falling', progesterone: 'falling', lh: 'low', fsh: 'low', testosterone: 'low' },
                  summary: 'Oestrogen and progesterone both drop before your period. That fall is linked to feeling more sensitive, bloated or tired.' },
    },
  };

  // Research on cycle-synced training is mostly thin or mixed: how you feel beats the calendar.
  const WORKOUT = {
    period:   { intensity: 'Gentle', ideas: ['Walking', 'Yoga', 'Stretching', 'Easy swim'],
                tip: 'Gentle movement may ease cramps and lift your mood. If you feel good, there is no need to hold back.', evidence: 'M' },
    fresh:    { intensity: 'Strong', ideas: ['Strength training', 'Running', 'HIIT', 'A new class'],
                tip: 'Many women feel ready to push harder now. A good time to try something new, if your body agrees.', evidence: 'W' },
    peak:     { intensity: 'Peak', ideas: ['Heavy lifting', 'Sprints', 'Team sports', 'Dance'],
                tip: 'You may feel strongest now. Warm up well, and listen to your body rather than the calendar.', evidence: 'W' },
    settling: { intensity: 'Steady', ideas: ['Steady cardio', 'Pilates', 'Cycling', 'Moderate weights'],
                tip: 'You may run warmer and tire sooner, so steady sessions and extra water can help.', evidence: 'W' },
    watchout: { intensity: 'Moderate', ideas: ['Brisk walks', 'Yoga', 'Light weights', 'Swimming'],
                tip: 'Regular exercise may help with PMS symptoms like low mood and bloating. Go lighter if you need to; rest days count too.', evidence: 'M' },
  };

  const SELFCARE = {
    period:   { food: 'Iron-rich foods like leafy greens, beans or red meat may help replace what you lose.',
                sleep: 'You may need more sleep; a heat pad in bed can help with cramps.',
                mind: 'Lower the bar this week and let rest count as doing something.' },
    fresh:    { food: 'Your appetite is calmer, so it can be an easy time to try fresh, new meals.',
                sleep: 'You may sleep well now; a steady bedtime helps keep it that way.',
                mind: 'Use the lift in energy to plan, start things and say yes to what excites you.' },
    peak:     { food: 'You may eat less now, but regular meals keep your energy steady.',
                sleep: 'Busy weeks can eat into sleep, so protect a few early nights.',
                mind: 'Enjoy feeling confident, and leave some space so you don\'t overcommit.' },
    settling: { food: 'You may get hungrier; filling meals with protein and fibre can help.',
                sleep: 'You may run warmer at night, so a cooler room and lighter bedding can help.',
                mind: 'Start winding down your plans and make room for quiet time.' },
    watchout: { food: 'Regular meals with complex carbs, and magnesium-rich foods like nuts and dark chocolate, may ease cravings and mood dips.',
                sleep: 'Sleep can get lighter, so cut back on late caffeine and give yourself a calm bedtime.',
                mind: 'If everything feels bigger, remind yourself it may be this phase and be kind to yourself.' },
  };

  const EVIDENCE = { S: 'Strong evidence', M: 'Some evidence', W: 'Thin evidence' };

  const Content = { HORMONES, WORKOUT, SELFCARE, CRAVINGS, CRAVING_TYPICAL, GROUPS, OUTLOOK, PHASE_INFO, CATEGORIES, PLAYBOOK, MOODS, SYMPTOMS, FLOWS, EVIDENCE };
  if (typeof module !== 'undefined' && module.exports) module.exports = Content;
  else root.Content = Content;
})(typeof window !== 'undefined' ? window : globalThis);
