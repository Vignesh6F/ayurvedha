const reportImage = (folder, filename) =>
  `/reports/${encodeURIComponent(folder)}/${encodeURIComponent(filename)}`;

const casePair = (folder, id, beforeFile, afterFile) => ({
  id,
  before: reportImage(folder, beforeFile),
  after: afterFile ? reportImage(folder, afterFile) : null,
});

const numberedCases = (folder, count) =>
  Array.from({ length: count }, (_, index) => {
    const number = String(index + 1).padStart(2, '0');
    return casePair(
      folder,
      `case-${number}`,
      `case-${number}-before.jpeg`,
      `case-${number}-after.jpeg`,
    );
  });

export const successStories = [
  {
    id: 'adenomyosis',
    title: 'Adenomyosis',
    cases: [
      casePair(
        'adenomyosis',
        'case-01',
        'WhatsApp Image 2026-12-11 at 3.13.52 PM.jpeg',
        'WhatsApp Image 2026-12-11 at 3.14.03 PM.jpeg',
      ),
    ],
  },
  {
    id: 'chocolate-cyst',
    title: 'Chocolate cyst',
    cases: [
      casePair(
        'chocolate cyst',
        'case-01',
        'WhatsApp Image 2026-12-11 at 3.10.33 PM.jpeg',
        'WhatsApp Image 2026-12-11 at 3.10.54 PM.jpeg',
      ),
      casePair(
        'chocolate cyst',
        'case-02',
        'WhatsApp Image 2026-12-11 at 3.11.43 PM.jpeg',
        'WhatsApp Image 2026-12-11 at 3.11.57 PM.jpeg',
      ),
    ],
  },
  {
    id: 'fallopian-tube-block',
    title: 'Fallopian tube block',
    cases: numberedCases('fallopian tube block', 1),
  },
  {
    id: 'jaundice',
    title: 'Jaundice',
    cases: [
      casePair('jaundice', 'case-01', 'case-01-before.jpeg', null),
    ],
  },
  {
    id: 'low-amh',
    title: 'Low AMH',
    cases: numberedCases('low amh', 2),
  },
  {
    id: 'male-infertility',
    title: 'Male infertility',
    cases: numberedCases('male infertility', 10),
  },
  {
    id: 'pcod',
    title: 'PCOD',
    cases: numberedCases('pcod', 1),
  },
  {
    id: 'sperm-count',
    title: 'Sperm count',
    cases: numberedCases('sperm count', 1),
  },
];

export const reports = successStories;
