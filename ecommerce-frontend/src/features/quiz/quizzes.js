/**
 * The gift finder quiz, as data. Every label is a translation key under `quiz.*`.
 * Each step names the side image it shows, and an optional pro tip. Options
 * with an `image` render as round swatches; the rest as text tiles.
 *
 * `recommend` turns the answers into product ids, best match first; the
 * results page drops any id the catalog does not have.
 */

const PRICE_LIMITS = { under50: 5000, under100: 10000, any: Infinity };

/** Products by id, named so the rules below read as a routine. */
const P = {
  shampooConditioner: '2628',
  shampoo: '2621',
  conditioner: '26',
  colorShampoo: '1773',
  mask: '28',
  regrowth: '29',
  hairSet: '4824',
  skinSet: '5091',
  darkSpot: '1958',
  collagen: '1550',
  eyeLift: '2394',
  lash: '2547',
  footPeel: '27',
};

export const QUIZZES = {
  gift: {
    id: 'gift',
    title: 'quiz.gift.title',
    resultsTitle: 'quiz.gift.resultsTitle',
    steps: [
      {
        id: 'who',
        question: 'quiz.gift.who.question',
        image: 'gift-flatlay',
        options: [
          { value: 'partner', label: 'quiz.gift.who.partner' },
          { value: 'parent', label: 'quiz.gift.who.parent' },
          { value: 'friend', label: 'quiz.gift.who.friend' },
          { value: 'self', label: 'quiz.gift.who.self' },
        ],
      },
      {
        id: 'loves',
        question: 'quiz.gift.loves.question',
        image: 'category-skin',
        options: [
          { value: 'hair', label: 'quiz.gift.loves.hair' },
          { value: 'skin', label: 'quiz.gift.loves.skin' },
          { value: 'eyes', label: 'quiz.gift.loves.eyes' },
          { value: 'pampering', label: 'quiz.gift.loves.pampering' },
        ],
      },
      {
        id: 'budget',
        question: 'quiz.gift.budget.question',
        image: 'category-sets',
        tip: { title: 'quiz.gift.budget.tipTitle', body: 'quiz.gift.budget.tipBody' },
        options: [
          { value: 'under50', label: 'quiz.gift.budget.under50' },
          { value: 'under100', label: 'quiz.gift.budget.under100' },
          { value: 'any', label: 'quiz.gift.budget.any' },
        ],
      },
    ],
    recommend(answers, products) {
      const byLove = {
        hair: [P.hairSet, P.shampooConditioner, P.mask, P.shampoo],
        skin: [P.skinSet, P.darkSpot, P.collagen],
        eyes: [P.lash, P.eyeLift, P.skinSet],
        pampering: [P.skinSet, P.hairSet, P.footPeel, P.mask],
      };
      const limit = PRICE_LIMITS[answers.budget] ?? Infinity;
      const price = new Map(products.map((product) => [product.id, product.price]));
      const candidates = byLove[answers.loves] ?? byLove.pampering;
      const affordable = candidates.filter((id) => (price.get(id) ?? Infinity) <= limit);
      // Nothing that loves list fits the budget: fall back to the cheapest of them.
      const picks = affordable.length
        ? affordable
        : [...candidates].sort((a, b) => (price.get(a) ?? 0) - (price.get(b) ?? 0));
      return picks.slice(0, 3);
    },
  },
};

export const isQuiz = (quizId) => Object.hasOwn(QUIZZES, quizId);
