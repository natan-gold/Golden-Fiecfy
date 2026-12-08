import { Play, Pause } from "lucide-react";
import { formatDuration } from "../utils/formatters";

function SongRow({ song, index, isCurrent, isPlaying, onPlay, playlists = [], onAddToPlaylist }) {
  const artistName = song.album?.artist?.name || "Artista Fiecfy";
  const duration = song.duration_formatted || formatDuration(song.duration_seconds);

  return (
    <div
      onClick={onPlay}
      className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg hover:bg-zinc-800/80 transition-colors cursor-pointer ${
        isCurrent ? "bg-zinc-800/90" : ""
      }`}
    >
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <span className="w-6 text-center text-sm text-zinc-400 flex items-center justify-center">
          {isCurrent && isPlaying ? (
            <Pause className="w-4 h-4 text-green-400" />
          ) : isCurrent ? (
            <Play className="w-4 h-4 text-green-400" />
          ) : (
            index + 1
          )}
        </span>

        {song.album?.cover_img && (
          <img
            src={song.album.cover_img}
            alt={song.title}
            className="w-10 h-10 rounded object-cover shrink-0"
          />
        )}

        <div className="min-w-0 flex-1">
          <p className={`text-sm font-semibold truncate ${isCurrent ? "text-green-400" : "text-white"}`}>
            {song.title}
          </p>
          <p className="text-xs text-zinc-400 truncate">
            {artistName}
            {song.album?.title ? ` • ${song.album.title}` : ""}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0" onClick={(e) => e.stopPropagation()}>
        {playlists.length > 0 && onAddToPlaylist && (
          <div className="relative hidden sm:flex items-center">
            <select
              aria-label={`Adicionar ${song.title} à playlist`}
              defaultValue=""
              onChange={(e) => {
                if (e.target.value) {
                  onAddToPlaylist(Number(e.target.value), song.id);
                  e.target.value = "";
                }
              }}
              className="bg-zinc-800 border border-zinc-700 text-xs text-zinc-300 rounded-full px-2.5 py-1 cursor-pointer focus:outline-none focus:ring-1 focus:ring-green-500"
            >
              <option value="" disabled>
                + Playlist
              </option>
              {playlists.map((pl) => (
                <option key={pl.id} value={pl.id}>
                  {pl.name}
                </option>
              ))}
            </select>
          </div>
        )}

        <button
          type="button"
          onClick={onPlay}
          className="sm:hidden text-zinc-400 hover:text-white cursor-pointer"
          aria-label={`Tocar ${song.title}`}
        >
          <Play className="w-4 h-4" />
        </button>

        <span className="text-xs text-zinc-400 w-12 text-right font-mono">{duration}</span>
      </div>
    </div>
  );
}

export default SongRow;
