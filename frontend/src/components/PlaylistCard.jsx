import { Play } from "lucide-react";
import LikeButton from "./LikeButton";
import { formatDateBR } from "../utils/formatters";

function PlaylistCard({ title, artist, releaseYear, coverUrl, createdAt, onPlay }) {
  const formattedDate = formatDateBR(createdAt);

  return (
    <div
      onClick={onPlay}
      className="group flex flex-col bg-zinc-800/80 rounded-lg p-4 hover:bg-zinc-700/80 transition-colors cursor-pointer"
    >
      <div className="relative w-full mb-3">
        <img
          className="w-full h-44 object-cover rounded-xl border border-zinc-700"
          src={coverUrl}
          alt={`Capa do álbum ${title}`}
        />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPlay?.();
          }}
          aria-label={`Tocar ${title}`}
          className="absolute bottom-2 right-2 w-10 h-10 rounded-full bg-green-500 text-black flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all cursor-pointer hover:scale-105"
        >
          <Play fill="black" className="w-4 h-4 ml-0.5" />
        </button>
      </div>

      <h3 className="font-bold text-base text-white truncate">{title}</h3>
      <p className="text-sm text-zinc-400 truncate">
        {artist || "Artista Fiecfy"}
        {releaseYear ? ` • ${releaseYear}` : ""}
      </p>

      <div className="flex items-center justify-between mt-3 pt-2 border-t border-zinc-700/60">
        <span className="text-xs text-zinc-400">
          {formattedDate ? `Adicionado em ${formattedDate}` : "Álbum"}
        </span>
        <div onClick={(e) => e.stopPropagation()}>
          <LikeButton />
        </div>
      </div>
    </div>
  );
}

export default PlaylistCard;
