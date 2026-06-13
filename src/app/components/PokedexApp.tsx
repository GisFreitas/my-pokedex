'use client';

import { useCallback, useMemo, useState } from 'react';
import type { Pokemon } from '@/lib/types';
import { BATCH } from '@/lib/constants';
import Header from './Header';
import PokemonCard from './PokemonCard';
import { useFavorites } from '@/lib/useFavorites';
import { addToTeam, getCoverageGaps, getTypeCoverage, removeFromTeam } from '@/lib/teamUtils';

interface Props {
  initialPokemon: Pokemon[];
  totalCount: number;
}

export default function PokedexApp({ initialPokemon, totalCount }: Props) {
  const [pokemon, setPokemon] = useState<Pokemon[]>(initialPokemon);
  const [offset, setOffset] = useState(initialPokemon.length);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [team, setTeam] = useState<Pokemon[]>([]);
  const { favorites, toggleFavorite, showOnlyFavorites, setShowOnlyFavorites, favoriteCount } = useFavorites();

  const loadMore = useCallback(async () => {
    if (loading || offset >= totalCount) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/pokemon?offset=${offset}&limit=${BATCH}`);
      if (!res.ok) throw new Error('Failed');
      const data: { pokemon: Pokemon[]; count: number } = await res.json();
      setPokemon((prev) => [...prev, ...data.pokemon]);
      setOffset((prev) => prev + data.pokemon.length);
    } finally {
      setLoading(false);
    }
  }, [loading, offset, totalCount]);

  const filteredPokemon = useMemo(() => {
    const query = search.trim().toLowerCase();
    const baseList = showOnlyFavorites
      ? pokemon.filter((entry) => favorites.has(entry.id))
      : pokemon;

    if (!query) return baseList;
    return baseList.filter((entry) => entry.name.includes(query) || String(entry.id).includes(query));
  }, [favorites, pokemon, search, showOnlyFavorites]);

  const handleRandomSelect = useCallback(() => {
    if (filteredPokemon.length === 0) return;
    const randomIndex = Math.floor(Math.random() * filteredPokemon.length);
    setSelectedId(filteredPokemon[randomIndex].id);
  }, [filteredPokemon]);

  const teamCoverage = useMemo(() => getTypeCoverage(team), [team]);
  const coverageGaps = useMemo(() => getCoverageGaps(team), [team]);

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#0d0e1a]">
      <Header
        search={search}
        onSearch={setSearch}
        loadedCount={pokemon.length}
        totalCount={totalCount}
        showOnlyFavorites={showOnlyFavorites}
        onToggleFavorites={() => setShowOnlyFavorites((current) => !current)}
        favoriteCount={favoriteCount}
        onRandomSelect={handleRandomSelect}
      />

      <main className="flex-1 overflow-y-auto p-4">
        <section className="mb-4 rounded-3xl border border-[#232645] bg-[#12152f] p-4 shadow-lg shadow-slate-950/20">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Team Builder</p>
              <h2 className="text-xl font-semibold text-slate-100">Sua equipe</h2>
            </div>
            <button
              type="button"
              onClick={() => setTeam([])}
              disabled={team.length === 0}
              className="rounded-full border px-4 py-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 hover:border-slate-500 text-slate-200 border-slate-700"
            >
              Limpar Equipe
            </button>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-[repeat(6,1fr)]">
            {Array.from({ length: 6 }).map((_, index) => {
              const member = team[index];
              return (
                <div
                  key={index}
                  className="min-h-[92px] rounded-2xl border border-[#292f54] bg-[#0a0d22] p-2 text-center text-[11px] text-slate-500"
                >
                  {member ? (
                    <>
                      <div className="mx-auto mb-2 h-16 w-16 overflow-hidden rounded-full bg-[#11152a]">
                        {member.sprites.front_default || member.sprites.other['official-artwork'].front_default ? (
                          <img
                            src={member.sprites.front_default ?? member.sprites.other['official-artwork'].front_default ?? ''}
                            alt={member.name}
                            className="h-full w-full object-contain"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-slate-600">?</div>
                        )}
                      </div>
                      <p className="text-slate-200 capitalize">{member.name}</p>
                    </>
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center text-slate-500">Vago</div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#292f54] bg-[#080b1b] p-4">
              <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">Tipos Cobertos</p>
              {teamCoverage.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {teamCoverage.map((type) => (
                    <span
                      key={type}
                      className="rounded-full bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-100 capitalize"
                    >
                      {type}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-sm text-slate-500">Nenhum tipo selecionado ainda.</p>
              )}
            </div>

            <div className="rounded-2xl border border-[#292f54] bg-[#080b1b] p-4">
              <p className="text-[11px] uppercase tracking-[0.25em] text-slate-500">Lacunas de Cobertura</p>
              {coverageGaps.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {coverageGaps.slice(0, 12).map((type) => (
                    <span
                      key={type}
                      className="rounded-full bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-100 capitalize"
                    >
                      {type}
                    </span>
                  ))}
                  {coverageGaps.length > 12 && (
                    <span className="rounded-full bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-slate-100">
                      +{coverageGaps.length - 12} outros
                    </span>
                  )}
                </div>
              ) : (
                <p className="mt-3 text-sm text-slate-500">Seu time já cobre todos os tipos.</p>
              )}
            </div>
          </div>
        </section>

        {filteredPokemon.length === 0 ? (
          <div className="flex h-40 items-center justify-center text-sm text-slate-500">
            No Pokémon found.
          </div>
        ) : (
          <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))' }}>
            {filteredPokemon.map((entry) => (
              <PokemonCard
                key={entry.id}
                pokemon={entry}
                isSelected={selectedId === entry.id}
                onClick={() => setSelectedId((current) => (current === entry.id ? null : entry.id))}
                isFavorite={favorites.has(entry.id)}
                onToggleFavorite={() => toggleFavorite(entry.id)}
                onAddToTeam={() => setTeam((currentTeam) => addToTeam(currentTeam, entry))}
                isTeamMember={team.some((member) => member.id === entry.id)}
                teamIsFull={team.length >= 6}
              />
            ))}
          </div>
        )}

        {!search.trim() && offset < totalCount && (
          <div className="mt-6 flex flex-col items-center gap-2">
            <button
              onClick={loadMore}
              disabled={loading}
              className="rounded-lg bg-blue-600 px-6 py-2 text-sm text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Loading…' : 'Load more'}
            </button>
          </div>
        )}
      </main>

      <footer className="border-t border-[#1e2038] bg-[#0a0b15] px-4 py-2 text-[11px] text-slate-500">
        Starter scope: search, card selection, pagination, and team builder.
      </footer>
    </div>
  );
}
