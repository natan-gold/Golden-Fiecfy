import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import Sidebar from "./components/Sidebar";
import Player from "./components/Player";
import PlaylistCard from "./components/PlaylistCard";
import SongRow from "./components/SongRow";
import CardSkeleton from "./components/CardSkeleton";
import Navbar from "./components/Navbar";
import { useAuth } from "./contexts/AuthContext";
import { usePlayer } from "./contexts/PlayerContext";
import api from "./services/api";
import fallbackTracks from "./data/tracks";

function App() {
  const { user } = useAuth();
  const { currentTrack, isPlaying, playSong } = usePlayer();

  const [albums, setAlbums] = useState([]);
  const [songs, setSongs] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [deezerChart, setDeezerChart] = useState([]);
  const [deezerTracks, setDeezerTracks] = useState([]);
  const [isSearchingDeezer, setIsSearchingDeezer] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedPlaylistId, setSelectedPlaylistId] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [reloadTick, setReloadTick] = useState(0);

  const searchInputRef = useRef(null);

  useEffect(() => {
    let ignore = false;

    async function loadCatalog() {
      try {
        const [albumsRes, songsRes, playlistsRes, deezerRes] = await Promise.all([
          api.get("/albums"),
          api.get("/musicas"),
          api.get("/playlists"),
          api.get("/deezer/chart").catch(() => ({ data: { data: [] } })),
        ]);

        if (ignore) return;
        const chartList = deezerRes.data?.data || [];
        setAlbums(albumsRes.data?.data || []);
        setSongs(songsRes.data?.data || []);
        setPlaylists(playlistsRes.data?.data || []);
        setDeezerChart(chartList);
        setErrorMsg("");
      } catch (error) {
        if (ignore) return;
        console.error("Erro ao carregar dados da API:", error);
        const msg = "Não foi possível conectar com o servidor. Verifique se o Back-end está ligado.";
        setErrorMsg(msg);
        toast.error(msg);
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    loadCatalog();

    return () => {
      ignore = true;
    };
  }, [reloadTick]);

  useEffect(() => {
    const query = searchTerm.trim();

    if (!query) {
      return;
    }

    let ignore = false;
    const timer = setTimeout(async () => {
      try {
        setIsSearchingDeezer(true);
        const response = await api.get("/deezer/search", { params: { q: query } });
        if (!ignore) {
          setDeezerTracks(response.data?.data || []);
        }
      } catch {
        if (!ignore) {
          setDeezerTracks([]);
        }
      } finally {
        if (!ignore) {
          setIsSearchingDeezer(false);
        }
      }
    }, 400);

    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [searchTerm]);

  function handleRetry() {
    setIsLoading(true);
    setErrorMsg("");
    setReloadTick((prev) => prev + 1);
  }

  async function handleCreatePlaylist(name) {
    try {
      const response = await api.post("/playlists", { name });
      const created = response.data?.data || response.data;
      setPlaylists((prev) => [created, ...prev]);
      toast.success(`Playlist "${created.name}" criada!`);
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Erro ao criar playlist.");
      return false;
    }
  }

  async function handleDeletePlaylist(id) {
    try {
      await api.delete(`/playlists/${id}`);
      setPlaylists((prev) => prev.filter((item) => item.id !== id));
      if (selectedPlaylistId === id) {
        setSelectedPlaylistId(null);
      }
      toast.success("Playlist movida para a lixeira.");
    } catch {
      toast.error("Não foi possível excluir a playlist.");
    }
  }

  async function handleAddSongToPlaylist(playlistId, songId) {
    try {
      const response = await api.post(`/playlists/${playlistId}/songs`, { song_id: songId });
      const updated = response.data?.data || response.data;
      setPlaylists((prev) => prev.map((pl) => (pl.id === playlistId ? updated : pl)));
      toast.success(`Música adicionada à playlist "${updated.name}"!`);
    } catch {
      toast.error("Erro ao adicionar música na playlist.");
    }
  }

  function handlePlayAlbum(album, index) {
    const albumSongs = album.songs || [];
    if (albumSongs.length > 0) {
      const songWithAlbum = {
        ...albumSongs[0],
        album: { title: album.title, cover_img: album.cover_img, artist: album.artist },
      };
      playSong(songWithAlbum, albumSongs.map((s) => ({ ...s, album })));
      return;
    }

    const fallback = fallbackTracks[index % fallbackTracks.length];
    playSong({
      id: `album-${album.id}`,
      title: album.title,
      artist: album.artist?.name || fallback.artist,
      coverUrl: album.cover_img || fallback.coverUrl,
      audioUrl: fallback.audioUrl,
    });
  }

  const selectedPlaylist = playlists.find((pl) => pl.id === selectedPlaylistId) || null;
  const visibleSongs = selectedPlaylist ? selectedPlaylist.songs || [] : songs;

  const query = searchTerm.trim().toLowerCase();
  const visibleDeezerTracks = query ? deezerTracks : deezerChart;

  const filteredAlbums = albums.filter(
    (album) =>
      album.title.toLowerCase().includes(query) ||
      (album.artist?.name || "").toLowerCase().includes(query)
  );

  const filteredSongs = visibleSongs.filter(
    (song) =>
      song.title.toLowerCase().includes(query) ||
      (song.album?.artist?.name || "").toLowerCase().includes(query)
  );

  return (
    <div className="flex flex-col bg-black h-screen text-white overflow-hidden">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          playlists={playlists}
          isLoading={isLoading}
          onCreatePlaylist={handleCreatePlaylist}
          onDeletePlaylist={handleDeletePlaylist}
          onSelectPlaylist={setSelectedPlaylistId}
          selectedPlaylistId={selectedPlaylistId}
          onSearchClick={() => searchInputRef.current?.focus()}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <main className="flex-1 bg-zinc-900 rounded-lg m-2 p-4 sm:p-6 overflow-y-auto">
          <Navbar
            activeFilter={activeFilter}
            onChangeFilter={setActiveFilter}
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
          />

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <h1 className="text-2xl font-bold">Boa tarde, {user?.name || "Usuário"}</h1>

            <input
              ref={searchInputRef}
              className="bg-zinc-800 px-4 py-2 rounded-full w-full sm:max-w-xs text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              type="text"
              placeholder="Buscar álbum, música ou artista..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {errorMsg ? (
            <div className="bg-zinc-800/80 border border-zinc-700 rounded-xl p-8 text-center my-6">
              <p className="text-lg font-semibold text-white mb-2">Ops! Algo deu errado</p>
              <p className="text-sm text-zinc-400 mb-5">{errorMsg}</p>
              <button
                type="button"
                onClick={handleRetry}
                className="bg-green-500 hover:bg-green-400 text-black font-bold px-5 py-2 rounded-full cursor-pointer transition-colors"
              >
                Tentar novamente
              </button>
            </div>
          ) : isLoading ? (
            <div className="flex flex-col gap-8">
              <CardSkeleton count={4} />
              <div className="flex flex-col gap-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={i} className="h-12 bg-zinc-800/70 rounded-lg animate-pulse" />
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-8">
              {(activeFilter === "all" || activeFilter === "deezer") && !selectedPlaylist && (
                <section>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-xl font-bold text-white">
                      {query ? `Resultados na Deezer para "${searchTerm.trim()}"` : "Em alta na Deezer (Prévia 30s)"}
                    </h2>
                    {isSearchingDeezer && (
                      <span className="text-xs text-green-400">Buscando...</span>
                    )}
                  </div>

                  {visibleDeezerTracks.length > 0 ? (
                    <div className="flex flex-col gap-1">
                      {visibleDeezerTracks.map((track, index) => (
                        <SongRow
                          key={track.id}
                          song={track}
                          index={index}
                          isCurrent={currentTrack?.id === track.id}
                          isPlaying={isPlaying}
                          onPlay={() => playSong(track, visibleDeezerTracks)}
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="text-zinc-400 text-sm">
                      {isSearchingDeezer ? "Buscando faixas..." : "Nenhuma música encontrada na Deezer."}
                    </p>
                  )}
                </section>
              )}

              {(activeFilter === "all" || activeFilter === "albums") && !selectedPlaylist && (
                <section>
                  <h2 className="text-xl font-bold text-white mb-4">Álbuns em destaque</h2>

                  {filteredAlbums.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                      {filteredAlbums.map((album, index) => (
                        <PlaylistCard
                          key={album.id}
                          title={album.title}
                          artist={album.artist?.name}
                          releaseYear={album.release_year}
                          coverUrl={
                            album.cover_img || fallbackTracks[index % fallbackTracks.length].coverUrl
                          }
                          createdAt={album.created_at}
                          onPlay={() => handlePlayAlbum(album, index)}
                        />
                      ))}
                    </div>
                  ) : (
                    <p className="text-zinc-400 text-sm">Nenhum álbum encontrado.</p>
                  )}
                </section>
              )}

              {(activeFilter === "all" || activeFilter === "songs" || selectedPlaylist) && (
                <section>
                  <div className="flex items-center justify-between mb-3">
                    <h2 className="text-xl font-bold text-white">
                      {selectedPlaylist ? `Playlist: ${selectedPlaylist.name}` : "Músicas do catálogo"}
                    </h2>
                    {selectedPlaylist && (
                      <button
                        type="button"
                        onClick={() => setSelectedPlaylistId(null)}
                        className="text-xs text-green-400 hover:underline cursor-pointer"
                      >
                        Ver todas as músicas
                      </button>
                    )}
                  </div>

                  {filteredSongs.length > 0 ? (
                    <div className="flex flex-col gap-1">
                      {filteredSongs.map((song, index) => (
                        <SongRow
                          key={song.id}
                          song={song}
                          index={index}
                          isCurrent={currentTrack?.id === song.id}
                          isPlaying={isPlaying}
                          onPlay={() => playSong(song, filteredSongs)}
                          playlists={playlists}
                          onAddToPlaylist={handleAddSongToPlaylist}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="bg-zinc-800/50 rounded-lg p-6 text-center text-zinc-400 text-sm">
                      Nenhuma música encontrada.
                    </div>
                  )}
                </section>
              )}
            </div>
          )}
        </main>
      </div>

      <Player />
    </div>
  );
}

export default App;
