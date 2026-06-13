import { addToTeam, getCoverageGaps, getTypeCoverage, removeFromTeam } from './teamUtils';
import { TYPE_COLORS } from './constants';

type Pokemon = {
  id: number;
  name: string;
  types: string[];
};

const allTypes = Object.keys(TYPE_COLORS);

describe('teamUtils', () => {
  describe('addToTeam', () => {
    it('adds a Pokemon to an empty team', () => {
      const team: Pokemon[] = [];
      const charmander: Pokemon = { id: 4, name: 'Charmander', types: ['fire'] };

      const updatedTeam = addToTeam(team, charmander);

      expect(updatedTeam).toEqual([charmander]);
      expect(updatedTeam).toHaveLength(1);
    });

    it('does not add duplicates', () => {
      const charmander: Pokemon = { id: 4, name: 'Charmander', types: ['fire'] };
      const team: Pokemon[] = [charmander];

      const updatedTeam = addToTeam(team, charmander);

      expect(updatedTeam).toHaveLength(1);
      expect(updatedTeam).toEqual(team);
    });

    it('does not add when team size is already 6', () => {
      const team: Pokemon[] = Array.from({ length: 6 }, (_, index) => ({
        id: index + 1,
        name: `Pokemon ${index + 1}`,
        types: ['normal'],
      }));
      const squirtle: Pokemon = { id: 7, name: 'Squirtle', types: ['water'] };

      const updatedTeam = addToTeam(team, squirtle);

      expect(updatedTeam).toHaveLength(6);
      expect(updatedTeam).toEqual(team);
    });
  });

  describe('removeFromTeam', () => {
    it('removes a Pokemon by id', () => {
      const team: Pokemon[] = [
        { id: 1, name: 'Bulbasaur', types: ['grass'] },
        { id: 4, name: 'Charmander', types: ['fire'] },
      ];

      const updatedTeam = removeFromTeam(team, 4);

      expect(updatedTeam).toEqual([{ id: 1, name: 'Bulbasaur', types: ['grass'] }]);
      expect(updatedTeam).not.toEqual(team);
    });
  });

  describe('type coverage utilities', () => {
    it('returns unique type coverage', () => {
      const team: Pokemon[] = [
        { id: 6, name: 'Charizard', types: ['fire', 'flying'] },
        { id: 146, name: 'Moltres', types: ['fire', 'flying'] },
      ];

      const coverage = getTypeCoverage(team);

      expect(coverage).toHaveLength(2);
      expect(new Set(coverage).size).toBe(coverage.length);
      expect(coverage).toEqual(expect.arrayContaining(['fire', 'flying']));
    });

    it('returns missing types relative to the complete type list in constants', () => {
      const team: Pokemon[] = [
        { id: 7, name: 'Squirtle', types: ['water'] },
        { id: 25, name: 'Pikachu', types: ['electric'] },
      ];
      const missingTypes = allTypes.filter((type) => !['water', 'electric'].includes(type));

      const gaps = getCoverageGaps(team);

      expect(gaps).toHaveLength(missingTypes.length);
      expect(gaps).toEqual(expect.arrayContaining(missingTypes));
    });
  });
});
