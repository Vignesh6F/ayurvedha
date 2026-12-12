/**
 * Conditions the clinic consults for.
 *
 * The clinic must confirm which conditions it actually supports, the scope of
 * care, suitability criteria and pricing. Nothing below claims to cure or
 * diagnose a disease. Every entry is a starting point for a consultation, not
 * a promise of a health outcome.
 */

const defaultDuration = 'Plan confirmed after consultation';

const defaultExpect = [
  'A private consultation about your history and current concerns',
  'A review of routines, sleep, digestion and stress',
  'A personalised plan with clear, realistic next steps',
];

const defaultNote =
  'Siddha care is supportive and complementary. It does not replace medical diagnosis or prescribed treatment. Please tell your practitioner about all medicines, allergies and health conditions.';

const conditions = [
  {
    slug: 'infertility-treatment',
    name: 'Infertility Treatment',
    image: '/images/infertility-treatment.jpg',
    category: 'Reproductive health',
    summary:
      'Supportive Siddha care for couples navigating fertility concerns, alongside medical assessment.',
    description:
      'Fertility concerns can feel isolating, and every journey is different. A Siddha consultation looks at the whole person — sleep, digestion, stress, cycle and daily routine — and may include traditional herbal and external therapies. Care is planned as support alongside fertility investigations and treatment from your doctor.',
    focus: 'Fertility support · Lifestyle · Herbal care',
    note: 'Fertility care is complementary and cannot guarantee conception. Please continue assessment and treatment with a qualified fertility specialist.',
  },
  {
    slug: 'azoospermia-low-sperm-count',
    name: 'Azoospermia & Low Sperm Count',
    image: '/images/azoospermia.jpeg',
    category: "Men's reproductive health",
    summary:
      'A considered consultation for male fertility concerns, with lifestyle and herbal support.',
    description:
      'Male fertility involves many factors, and a proper medical diagnosis matters. Siddha assessment considers general health, sleep, stress, diet and routine, and may offer traditional supportive care. Any plan is coordinated with the advice of your fertility specialist.',
    focus: 'Male fertility · Lifestyle · General wellbeing',
    note: 'This care does not replace semen analysis, medical diagnosis or fertility treatment. Please consult a qualified specialist.',
  },
  {
    slug: 'impotence-loss-of-libido',
    name: 'Impotence / Loss of Libido',
    image: '/images/impotence.webp',
    category: "Men's health",
    summary:
      'Private, respectful support for concerns around desire, confidence and sexual wellbeing.',
    description:
      'Changes in desire or sexual function can have physical, emotional and lifestyle causes. A Siddha consultation offers a private space to talk through your concerns and consider sleep, stress, medication, circulation and routine. Referral or medical assessment is recommended where needed.',
    focus: 'Sexual wellbeing · Stress · Circulation',
    note: 'Sexual health concerns can have medical causes. Please seek medical assessment, especially if symptoms are sudden or accompanied by other health changes.',
  },
  {
    slug: 'pcod',
    name: 'PCOD',
    image: '/images/pcod.jpg',
    category: "Women's health",
    summary:
      'Whole-person support for polycystic ovarian disease, focused on routine, metabolism and wellbeing.',
    description:
      'PCOD is a hormonal condition that benefits from medical diagnosis and monitoring. Siddha care may support general wellbeing through attention to diet, activity, sleep, stress and traditional herbal practice. It is used alongside — not instead of — your gynaecologist’s plan.',
    focus: 'Hormonal wellbeing · Metabolism · Routine',
    note: 'PCOD requires medical diagnosis and monitoring. Do not stop prescribed medication or skip follow-up investigations.',
  },
  {
    slug: 'diabetes',
    name: 'Diabetes',
    image: '/images/diabetes.webp',
    category: 'Metabolic health',
    summary:
      'Supportive care for people managing diabetes, with a focus on routine and lifestyle.',
    description:
      'Diabetes management depends on medical monitoring, medication and consistent daily habits. A Siddha consultation can support the lifestyle side of care — meals, movement, sleep and stress — and may discuss traditional herbal approaches with your doctor’s knowledge.',
    focus: 'Metabolic health · Diet · Daily routine',
    note: 'Never stop or change diabetes medication without your doctor’s advice. Continue regular blood sugar monitoring and medical review.',
  },
  {
    slug: 'hypertension',
    name: 'Hypertension',
    image: '/images/hypertension.webp',
    category: 'Heart & metabolic health',
    summary:
      'Calm, consistent support for blood pressure management alongside medical care.',
    description:
      'High blood pressure often has no obvious symptoms and needs proper medical monitoring. Siddha care can focus on stress, sleep, activity, diet and relaxation practices that support everyday wellbeing, while your doctor manages your blood pressure targets and medication.',
    focus: 'Blood pressure support · Stress · Lifestyle',
    note: 'Hypertension requires medical monitoring. Do not stop prescribed medication; seek urgent care for very high readings or chest pain.',
  },
  {
    slug: 'prostate-enlargement-bph',
    name: 'Prostate Enlargement / BPH',
    image: '/images/prostate-enlargement-bph.webp',
    category: "Men's urinary health",
    summary:
      'Supportive care for prostate enlargement concerns, alongside urological assessment.',
    description:
      'Benign prostate enlargement can affect urination and needs proper medical evaluation. Siddha care may support general wellbeing through hydration, diet, routine and traditional practices, while a urologist assesses urinary function and determines whether monitoring or treatment is needed.',
    focus: 'Urinary comfort · Hydration · Lifestyle',
    note: 'Seek prompt medical care for inability to urinate, fever, blood in urine or severe lower-abdominal pain. Do not delay urological assessment.',
  },
  {
    slug: 'sciatica',
    name: 'Sciatica',
    image: '/images/sciatica.jpeg',
    category: 'Nerve & musculoskeletal health',
    summary:
      'Supportive care for sciatic nerve discomfort, movement and back health.',
    description:
      'Sciatica refers to pain or altered sensation travelling along the sciatic nerve and can have several causes. Siddha care may include gentle movement guidance, supportive routines and external therapies, alongside physiotherapy or medical assessment when needed.',
    focus: 'Nerve comfort · Movement · Back support',
    note: 'Seek urgent care for weakness, loss of sensation, loss of bladder or bowel control, or rapidly worsening leg pain.',
  },
  {
    slug: 'sinusitis',
    name: 'Sinusitis',
    image: '/images/sinusitis.webp',
    category: 'ENT & respiratory',
    summary: 'Traditional support for recurring sinus congestion and discomfort.',
    description:
      'Sinusitis can be acute or long-standing, and persistent symptoms should be medically assessed. Siddha care may include steam, herbal preparations and lifestyle guidance to support comfort and breathing, alongside appropriate medical treatment.',
    focus: 'Breathing comfort · Sinuses · Daily care',
    note: 'Seek medical advice for fever, facial swelling, severe pain or symptoms that do not improve.',
  },
  {
    slug: 'psoriasis',
    name: 'Psoriasis',
    image: '/images/psoriasis.jpg',
    category: 'Skin health',
    summary:
      'Supportive skin care for psoriasis, with attention to triggers and general wellbeing.',
    description:
      'Psoriasis is a long-term inflammatory skin condition that should be diagnosed and monitored by a doctor. Siddha care may support skin comfort and general wellbeing through external herbal preparations, routine and trigger awareness, alongside your medical treatment.',
    focus: 'Skin comfort · Triggers · Routine',
    note: 'Psoriasis needs medical diagnosis. Avoid unproven applications on broken skin and continue prescribed treatment.',
  },
  {
    slug: 'knee-pain',
    name: 'Knee Pain',
    image: '/images/knee-pain.jpg',
    category: 'Musculoskeletal',
    summary:
      'Traditional care for knee discomfort, focused on movement, strength and daily function.',
    description:
      'Knee pain has many causes, from strain to arthritis. A Siddha consultation considers your movement, work, sleep and general health, and may include external herbal therapies and gentle lifestyle guidance. Imaging or orthopaedic review is advised where pain is persistent or severe.',
    focus: 'Joint comfort · Movement · External care',
    note: 'Sudden swelling, locking, inability to bear weight or severe pain needs prompt medical assessment.',
  },
  {
    slug: 'asthma-wheezing',
    name: 'Asthma / Wheezing',
    image: '/images/asthma-wheezing.jpg',
    category: 'Respiratory',
    summary:
      'Supportive care for asthma and wheezing, alongside prescribed medical treatment.',
    description:
      'Asthma needs a proper diagnosis and an action plan from a doctor. Siddha care may offer breathing-supportive practices, lifestyle guidance and traditional preparations, but it must not delay or replace inhalers, reliever medication or emergency care.',
    focus: 'Breathing support · Triggers · Routine',
    note: 'Keep your reliever inhaler available. Seek emergency care for severe breathlessness, blue lips or difficulty speaking.',
  },
  {
    slug: 'cervical-lumbar-spondylosis',
    name: 'Cervical / Lumbar Spondylosis',
    image: '/images/cervical-lumbar-spondylosis.jpg',
    category: 'Spine & joints',
    summary:
      'Gentle support for neck and lower-back spondylosis, focused on movement and comfort.',
    description:
      'Spondylosis describes age-related changes in the spine and is often managed with movement, physiotherapy and pain control. Siddha care may include external therapies, gentle movement guidance and routine support. Persistent nerve symptoms need medical assessment.',
    focus: 'Spine comfort · Movement · External care',
    note: 'Numbness, weakness, loss of bladder or bowel control, or severe pain requires urgent medical review.',
  },
  {
    slug: 'osteoarthritis',
    name: 'Osteoarthritis',
    image: '/images/osteoarthritis.webp',
    category: 'Joint health',
    summary:
      'Supportive joint care for osteoarthritis, with a focus on movement and daily comfort.',
    description:
      'Osteoarthritis is a long-term joint condition best managed with appropriate exercise, weight considerations and medical advice. Siddha care may offer external herbal therapies and practical lifestyle support to help you stay comfortably active.',
    focus: 'Joint health · Movement · Daily comfort',
    note: 'Do not delay orthopaedic or rheumatology review for severe, worsening or unexplained joint symptoms.',
  },
  {
    slug: 'piles-fistula',
    name: 'Piles / Fistula',
    image: '/images/piles-fistula.png',
    category: 'Digestive & anal health',
    summary:
      'Respectful support for piles and fistula concerns, alongside surgical and medical advice.',
    description:
      'Piles and fistula can be uncomfortable and sometimes need surgical assessment. Siddha care may focus on digestion, bowel routine, hydration and external herbal care. Any persistent bleeding, pain or discharge should be medically evaluated.',
    focus: 'Bowel comfort · Digestion · External care',
    note: 'Rectal bleeding or persistent symptoms should be assessed by a doctor to rule out other conditions.',
  },
  {
    slug: 'liver-diseases',
    name: 'Liver Diseases',
    image: '/images/liver-diseases.jpg',
    category: 'Liver & digestive',
    summary:
      'Supportive care for liver health, always alongside medical diagnosis and monitoring.',
    description:
      'Liver conditions range widely and require proper medical assessment. Siddha care may focus on diet, rest, hydration and traditional herbal support, but liver disease can be serious and must remain under medical supervision. Some herbs can affect the liver, so full disclosure is essential.',
    focus: 'Liver support · Diet · Medical supervision',
    note: 'Do not take herbal preparations for liver disease without your doctor’s knowledge. Seek urgent care for jaundice, confusion or severe abdominal swelling.',
  },
  {
    slug: 'thyroid-disorder',
    name: 'Thyroid Disorder',
    image: '/images/thyroid-disorder.jpg',
    category: 'Hormonal health',
    summary:
      'Whole-person support for thyroid concerns, alongside endocrine diagnosis and treatment.',
    description:
      'Thyroid disorders are diagnosed with blood tests and managed medically. Siddha care can support general wellbeing through routine, nutrition and stress care, but thyroid medication should only be adjusted by your doctor. Regular monitoring is important.',
    focus: 'Hormonal wellbeing · Routine · Nutrition',
    note: 'Thyroid medication must be managed by a doctor. Do not stop or alter it based on symptoms alone.',
  },
  {
    slug: 'uterine-fibroids',
    name: 'Uterine Fibroids',
    image: '/images/uterine-fibroids.avif',
    category: "Women's health",
    summary:
      'Supportive care for uterine fibroids, alongside gynaecological assessment.',
    description:
      'Fibroids are common and often need monitoring or medical treatment. Siddha care may support general wellbeing, cycle comfort and daily routine, but it does not replace gynaecological assessment, imaging or treatment decisions.',
    focus: "Women's wellbeing · Cycle comfort · Routine",
    note: 'Heavy bleeding, severe pain, rapid growth or difficulty urinating needs prompt gynaecological review.',
  },
  {
    slug: 'migraine',
    name: 'Migraine',
    image: '/images/migraine.webp',
    category: 'Neurological & lifestyle',
    summary:
      'Support for migraine patterns, with attention to triggers, sleep and stress.',
    description:
      'Migraine is a neurological condition with individual triggers and patterns. A Siddha consultation can explore sleep, stress, meals, hydration and routine, and may discuss traditional supportive care. Frequent or severe attacks should be medically assessed.',
    focus: 'Head comfort · Triggers · Sleep',
    note: 'Sudden severe headache, weakness, vision loss or confusion needs urgent medical care.',
  },
  {
    slug: 'allergy-urticaria',
    name: 'Allergy / Urticaria',
    image: '/images/allergy-urticaria.jpg',
    category: 'Immune & skin',
    summary:
      'Support for recurring allergies and hives, with attention to triggers and skin comfort.',
    description:
      'Allergies and urticaria can have many triggers, and severe reactions need emergency care. Siddha care may support general wellbeing and skin comfort through lifestyle guidance and external preparations, while identified triggers are managed medically.',
    focus: 'Allergy support · Skin comfort · Triggers',
    note: 'Seek emergency care for swelling of the face or throat, breathing difficulty or a rapidly spreading rash.',
  },
  {
    slug: 'eczema',
    name: 'Eczema',
    image: '/images/eczema.jpg',
    category: 'Skin health',
    summary:
      'Gentle support for eczema-prone skin, focused on barrier care and triggers.',
    description:
      'Eczema is a long-term inflammatory skin condition often managed with emollients and medical creams. Siddha care may include gentle external herbal preparations and lifestyle guidance. Patch-testing and medical advice are important, especially for broken or infected skin.',
    focus: 'Skin barrier · Triggers · Gentle care',
    note: 'Avoid harsh scrubs or unproven applications. Infected, weeping or rapidly worsening skin needs medical review.',
  },
  {
    slug: 'kidney-stones',
    name: 'Kidney Stones',
    image: '/images/kidney-stones.jpg',
    category: 'Urinary health',
    summary:
      'Supportive care for kidney stone concerns, alongside urological assessment.',
    description:
      'Kidney stones can cause severe pain and may need imaging and urological care. Siddha care may focus on hydration, diet and general wellbeing, but large or infected stones require medical management. Do not rely on traditional care alone for severe symptoms.',
    focus: 'Urinary wellbeing · Hydration · Diet',
    note: 'Severe flank pain, fever, vomiting or blood in urine needs urgent medical assessment.',
  },
  {
    slug: 'obesity',
    name: 'Obesity',
    image: '/images/obesity.webp',
    category: 'Metabolic & lifestyle',
    summary: 'Practical, supportive care for weight and metabolic wellbeing.',
    description:
      'Weight is influenced by many factors, and sustainable change is rarely about willpower alone. Siddha care can focus on meals, movement, sleep, stress and realistic routines, alongside medical checks for conditions such as diabetes or thyroid disorders.',
    focus: 'Metabolic wellbeing · Routine · Movement',
    note: 'Avoid extreme diets or unverified weight-loss products. Medical review is advised for rapid or unexplained weight change.',
  },
  {
    slug: 'gastric-disorders',
    name: 'Gastric Disorders',
    image: '/images/gastric-disorders.webp',
    category: 'Digestive health',
    summary:
      'Traditional support for digestive discomfort, acidity and irregular digestion.',
    description:
      'Digestive symptoms can have many causes, and persistent problems should be assessed. Siddha care may include dietary guidance, routine support and traditional herbal preparations to support comfortable digestion. Red-flag symptoms need medical investigation.',
    focus: 'Digestion · Routine · Diet',
    note: 'Seek medical advice for persistent vomiting, black stools, difficulty swallowing or unexplained weight loss.',
  },
  {
    slug: 'varicose-veins',
    name: 'Varicose Veins',
    image: '/images/varicose-veins.jpg',
    category: 'Vascular health',
    summary:
      'Supportive care for varicose veins, with attention to circulation and daily comfort.',
    description:
      'Varicose veins are enlarged veins that can cause aching, swelling and skin changes. Siddha care may offer lifestyle guidance and external support to improve comfort, while significant or painful veins should be assessed by a doctor.',
    focus: 'Circulation · Comfort · Daily care',
    note: 'Sudden swelling, redness, heat or a painful lump in the leg needs urgent medical assessment.',
  },
  {
    slug: 'hair-fall',
    name: 'Hair Fall',
    image: '/images/hair-fall.webp',
    category: 'Hair & scalp',
    summary:
      'Support for hair fall, with attention to scalp health, nutrition and stress.',
    description:
      'Hair fall can be temporary or linked to nutrition, hormones, stress or scalp conditions. A Siddha consultation considers these factors and may offer gentle external care and lifestyle guidance. Sudden or patchy hair loss should be medically assessed.',
    focus: 'Scalp health · Nutrition · Stress',
    note: 'Sudden patchy loss, scalp infection or hair loss with other symptoms needs medical review.',
  },
  {
    slug: 'acne',
    name: 'Acne',
    image: '/images/acne.webp',
    category: 'Skin health',
    summary:
      'Gentle support for acne-prone skin, focused on routine and skin comfort.',
    description:
      'Acne is common and can be influenced by hormones, stress, skincare and genetics. Siddha care may include gentle external preparations and lifestyle guidance. Severe, painful or scarring acne should be assessed by a dermatologist.',
    focus: 'Skin care · Routine · Hormonal wellbeing',
    note: 'Avoid picking or harsh products. Severe nodular acne or scarring warrants dermatology review.',
  },
];

export const treatments = conditions.map((condition, index) => ({
  number: String(index + 1).padStart(2, '0'),
  duration: defaultDuration,
  expect: defaultExpect,
  note: defaultNote,
  ...condition,
}));

export function getTreatment(slug) {
  return treatments.find((treatment) => treatment.slug === slug);
}
