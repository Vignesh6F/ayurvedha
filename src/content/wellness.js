/**
 * Editorial wellness content.
 *
 * This file is intentionally data-driven so it can be replaced by a CMS,
 * markdown pipeline or API later. Each article has a slug, cover image,
 * excerpt and body paragraphs.
 *
 * Content is educational and wellness-oriented — never medical advice.
 */
export const articles = [
  {
    slug: 'understanding-siddha',
    feature: true,
    category: 'Foundations',
    readTime: '5 min read',
    title: 'Understanding Siddha: A Tradition of Balance',
    excerpt:
      'Siddha is less a set of rules and more a way of paying attention. Here is a gentle introduction to its central idea: balance.',
    image: 'wellness-ayurveda',
    imageAlt:
      'Illustrative image of traditional Siddha ingredients and preparations',
    body: [
      'Siddha is one of the world’s oldest continuous traditions of health and wellbeing, with roots in southern India. It approaches health as a relationship between body, mind, environment and daily rhythm.',
      'A central Siddha idea is that people are not identical. What supports one person’s balance may not suit another. Traditional assessment considers the three humours — vatham, pitham and kabam — ways of describing qualities such as movement, heat, and structure — alongside sleep, digestion, routine and season.',
      'This is not a replacement for modern medicine. It is a lens for noticing how daily choices affect the way you feel. A useful first step is simple: observe your routines without judgement, and make one small change that feels sustainable.',
      'If you are curious, begin with a conversation. A qualified Siddha practitioner can explain the tradition in context and help you decide whether a Siddha approach is appropriate for you.',
    ],
  },
  {
    slug: 'siddha-lifestyle',
    category: 'Lifestyle',
    readTime: '4 min read',
    title: 'A Siddha Lifestyle That Fits Real Life',
    excerpt:
      'Routine does not have to be rigid. A few anchors — meals, rest, movement — can make the day feel more spacious.',
    image: 'wellness-lifestyle',
    imageAlt:
      'Illustrative image of a person practising quiet morning movement outdoors',
    body: [
      'Traditional Siddha living places great value on rhythm: waking and resting at consistent times, eating at regular intervals and making room for quiet. The aim is not perfection. It is steadiness.',
      'Modern life rarely follows a tidy schedule. A more realistic approach is to choose two or three anchors you can return to. A calm start to the morning, a proper lunch, a short walk without a screen — these small repetitions can be more supportive than an elaborate routine abandoned after a week.',
      'Notice how you feel rather than judging whether you are doing it “right”. Siddha is a practice of observation. What helps you feel clear, steady and rested is useful information.',
      'A wellness consultation can help you translate traditional principles into a routine that fits your actual days, not an ideal version of them.',
    ],
  },
  {
    slug: 'daily-wellness-practices',
    category: 'Daily rituals',
    readTime: '3 min read',
    title: 'Small Daily Practices for a Calmer Nervous System',
    excerpt:
      'Wellness is often built in the ordinary moments between tasks. Five simple practices worth returning to.',
    image: 'wellness-daily',
    imageAlt: 'Illustrative image of a warm cup of herbal tea on a wooden table',
    body: [
      'A morning pause before reaching for your phone. A slower meal. Ten minutes of quiet after lunch. A warm drink before bed. These are not dramatic interventions, but they create small thresholds between one part of the day and the next.',
      'In Siddha tradition, a steady daily routine is a form of care. The emphasis is on consistency and gentleness, not intensity. The best practice is the one you can actually return to on an ordinary Tuesday.',
      'Try one practice for a week and observe it without fixing or judging. Does it make the day feel more spacious? Does it help you notice when you need rest? Keep what helps; leave the rest.',
      'For personalised guidance, speak with a qualified practitioner who can consider your routines and wellbeing as a whole.',
    ],
  },
  {
    slug: 'importance-of-balance',
    category: 'Philosophy',
    readTime: '4 min read',
    title: 'The Quiet Importance of Balanced Living',
    excerpt:
      'Balance is not a fixed state. It is a continuous, human-sized negotiation between activity and rest.',
    image: 'wellness-balance',
    imageAlt:
      'Illustrative image of a person sitting quietly in a natural setting',
    body: [
      'Balance is one of Siddha’s most familiar words — and one of its most misunderstood. It does not mean doing everything in equal measure. It means noticing when you have tipped too far, and knowing how to return.',
      'Some seasons call for more output; others ask for recovery. Traditional practice pays attention to the relationship between effort and rest, nourishment and movement, company and solitude. Balance is dynamic, not a finish line.',
      'A useful question at the end of the day is not “Did I do enough?” but “What did I notice?” Over time, that small shift can make wellbeing feel less like another task and more like a way of paying attention.',
      'Siddha consultations can offer a structured space to reflect on these patterns, with practical guidance suited to your life.',
    ],
  },
  {
    slug: 'natural-wellness-habits',
    category: 'Everyday wellbeing',
    readTime: '3 min read',
    title: 'Natural Wellness Habits Worth Keeping',
    excerpt:
      'From warm oil on the skin to a slower evening, a few simple habits that bring the tradition into daily life.',
    image: 'wellness-nature',
    imageAlt: 'Illustrative image of calm Kerala backwaters and green palms',
    body: [
      'Traditional Siddha care extends beyond the treatment room. Warm oil, herbal teas, seasonal eating and time outdoors are simple expressions of a larger idea: wellbeing is built through everyday contact with nature.',
      'None of these habits need to be expensive or elaborate. A short walk in green space, a nourishing meal cooked with attention, a few minutes of quiet breathing — these are modest practices with a long history.',
      'Approach them with curiosity rather than expectation. A habit is most useful when it fits your life and can be adapted when circumstances change.',
      'If you would like to learn more, our practitioners can introduce traditional practices in a safe, personalised context.',
    ],
  },
];

export const featureArticle = articles.find((article) => article.feature);
export const secondaryArticles = articles.filter((article) => !article.feature);
