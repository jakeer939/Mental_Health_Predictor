export const SCORE_BANDS = [
  {
    max: 3.99,
    label: 'Under strain',
    tone: 'rose',
    summary:
      'Your inputs point to a low estimated score. It may be worth talking with someone you trust or a campus counselling service.',
  },
  {
    max: 5.99,
    label: 'Mixed signals',
    tone: 'amber',
    summary:
      'Some parts of your routine may be pulling the estimate down. Small, consistent changes to sleep and daily balance can help.',
  },
  {
    max: 7.99,
    label: 'Steady ground',
    tone: 'teal',
    summary:
      'Your routine looks fairly balanced, with a little room to recharge. Protect the habits that are working for you.',
  },
  {
    max: 10,
    label: 'Thriving',
    tone: 'emerald',
    summary:
      'Your habits suggest a strong, sustainable rhythm. Keep prioritising sleep, movement, and breaks from the screen.',
  },
]

export const SCORE_DISCLAIMER =
  'This is a statistical estimate based on the inputs you provided. It is not a diagnosis, a screening result, or medical advice.'

export function getScoreBand(score) {
  const value = Number(score)
  if (!Number.isFinite(value)) return SCORE_BANDS[0]
  return SCORE_BANDS.find((band) => value <= band.max) ?? SCORE_BANDS[SCORE_BANDS.length - 1]
}
