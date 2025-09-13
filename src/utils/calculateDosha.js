export function calculateDosha(answers) {
  // Example logic (expand later)
  let score = { vata: 0, pitta: 0, kapha: 0 };
  answers.forEach(a => {
    if (a === "vata") score.vata++;
    if (a === "pitta") score.pitta++;
    if (a === "kapha") score.kapha++;
  });

  return Object.keys(score).reduce((a, b) =>
    score[a] > score[b] ? a : b
  );
}
