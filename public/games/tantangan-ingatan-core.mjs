export type MemoryCard = { id: string; pairId: string; text: string; kind: "equation" | "answer" };
const FACTS = [
  { equation: "2 × 3", answer: 6 }, { equation: "3 × 4", answer: 12 },
  { equation: "4 × 5", answer: 20 }, { equation: "5 × 6", answer: 30 },
  { equation: "42 ÷ 6", answer: 7 }, { equation: "56 ÷ 7", answer: 8 },
  { equation: "72 ÷ 8", answer: 9 }, { equation: "100 ÷ 10", answer: 10 },
] as const;
function seededRandom(seed: number) {
  let value = seed >>> 0 || 1;
  return () => { value ^= value << 13; value ^= value >>> 17; value ^= value << 5; return (value >>> 0) / 4294967296; };
}
export function createMemoryDeck(seed = Date.now()): MemoryCard[] {
  const cards: MemoryCard[] = FACTS.flatMap((fact, index) => {
    const pairId = "fact-" + index;
    return [
      { id: pairId + "-equation", pairId, text: fact.equation, kind: "equation" as const },
      { id: pairId + "-answer", pairId, text: String(fact.answer), kind: "answer" as const },
    ];
  });
  const random = seededRandom(seed);
  for (let index = cards.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1));
    [cards[index], cards[swapIndex]] = [cards[swapIndex], cards[index]];
  }
  return cards;
}
export function isMatchingPair(first: MemoryCard | null, second: MemoryCard | null): boolean {
  return Boolean(first && second && first.id !== second.id && first.pairId === second.pairId && first.kind !== second.kind);
}
export function formatElapsed(milliseconds: number): string {
  const safe = Number.isFinite(milliseconds) ? Math.max(0, Math.floor(milliseconds / 1000)) : 0;
  return Math.floor(safe / 60).toString().padStart(2, "0") + ":" + (safe % 60).toString().padStart(2, "0");
}
