import { TYPE_COLORS } from './constants';

export function addToTeam<T extends { id: number; types: string[] }>(team: T[], pokemon: T): T[] {
  if (team.length >= 6) return team;
  if (team.some((item) => item.id === pokemon.id)) return team;
  return [...team, pokemon];
}

export function removeFromTeam<T extends { id: number }>(team: T[], pokemonId: number): T[] {
  return team.filter((pokemon) => pokemon.id !== pokemonId);
}

export function getTypeCoverage<T extends { types: string[] }>(team: T[]): string[] {
  return Array.from(new Set(team.flatMap((pokemon) => pokemon.types))).sort();
}

export function getCoverageGaps<T extends { types: string[] }>(team: T[]): string[] {
  const coverage = getTypeCoverage(team);
  const allTypes = Object.keys(TYPE_COLORS);
  return allTypes.filter((type) => !coverage.includes(type));
}
