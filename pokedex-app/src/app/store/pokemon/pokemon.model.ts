export interface Pokemon {
  name: string;
  description?: string;
  types: { slot: number; type: { name: string } }[];
  sprites: { front_default: string | null; back_default: string | null };
  moves: { move: { name: string } }[];
}