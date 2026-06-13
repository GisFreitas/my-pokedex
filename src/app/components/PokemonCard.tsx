import Image from 'next/image';
import type { Pokemon } from '@/lib/types';
import { TYPE_COLORS } from '@/lib/constants';

interface Props {
  pokemon: Pokemon;
  isSelected?: boolean;
  onClick?: () => void;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  onAddToTeam?: () => void;
  isTeamMember?: boolean;
  teamIsFull?: boolean;
}

export default function PokemonCard({
  pokemon,
  isSelected = false,
  onClick,
  isFavorite = false,
  onToggleFavorite,
  onAddToTeam,
  isTeamMember = false,
  teamIsFull = false,
}: Props) {
  const spriteUrl = pokemon.sprites.front_default ?? pokemon.sprites.other['official-artwork'].front_default;
  const canAdd = !isTeamMember && !teamIsFull;

  return (
    <div
      onClick={onClick}
      className={`relative rounded-xl p-3 cursor-pointer select-none transition-all duration-150 hover:scale-[1.02] ${
        isSelected
          ? 'bg-[#1a2040] border border-blue-500 shadow-lg shadow-blue-500/20'
          : 'bg-[#1a1b2e] border border-[#252640] hover:border-[#353760]'
      }`}
    >
      <div className="mb-1 flex items-start justify-between">
        <span className="text-[10px] text-slate-600 font-mono">#{String(pokemon.id).padStart(3, '0')}</span>
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onToggleFavorite?.();
          }}
          className={`rounded-full px-2 py-1 text-[10px] transition-colors ${
            isFavorite
              ? 'bg-pink-500 text-white hover:bg-pink-400'
              : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-100'
          }`}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>

      <div className="flex justify-center items-center h-24 mb-2">
        {spriteUrl ? (
          <Image
            src={spriteUrl}
            alt={pokemon.name}
            width={96}
            height={96}
            className="object-contain"
            style={{ imageRendering: 'pixelated' }}
            unoptimized
          />
        ) : (
          <div className="w-24 h-24 flex items-center justify-center text-slate-700 text-3xl">?</div>
        )}
      </div>

      <p className="text-center text-sm font-semibold text-slate-200 capitalize mb-1.5">{pokemon.name}</p>

      <div className="flex justify-center gap-1 flex-wrap mb-1.5">
        {pokemon.types.map(({ type }) => (
          <span
            key={type.name}
            className="px-2 py-0.5 rounded text-[10px] font-bold text-white capitalize"
            style={{ backgroundColor: TYPE_COLORS[type.name] ?? '#6b7280' }}
          >
            {type.name.charAt(0).toUpperCase() + type.name.slice(1)}
          </span>
        ))}
      </div>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onAddToTeam?.();
        }}
        disabled={!canAdd}
        className={`mt-2 w-full rounded-full px-3 py-2 text-[11px] font-semibold transition-colors ${
          canAdd
            ? 'bg-green-500 text-white hover:bg-green-400'
            : 'bg-slate-800 text-slate-500 cursor-not-allowed'
        }`}
      >
        {isTeamMember ? 'Já na equipe' : teamIsFull ? 'Equipe cheia' : '➕ Adicionar à Equipe'}
      </button>
    </div>
  );
}
