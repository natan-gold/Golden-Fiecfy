import { ChevronLeft, ChevronRight, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "../contexts/AuthContext";

function Navbar({ activeFilter = "all", onChangeFilter, onOpenMobileMenu }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    toast.info("Você saiu da conta.");
    navigate("/login");
  }

  const initial = user?.name ? user.name.charAt(0).toUpperCase() : "U";

  const filters = [
    { key: "all", label: "Todos" },
    { key: "albums", label: "Álbuns" },
    { key: "songs", label: "Músicas" },
    { key: "deezer", label: "Deezer" },
  ];

  return (
    <header className="w-full bg-zinc-900/90 backdrop-blur-md pb-4 flex flex-col gap-4 font-semibold">
      <div className="flex justify-between items-center w-full">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Abrir menu"
            className="lg:hidden w-8 h-8 cursor-pointer rounded-full bg-black/70 flex items-center justify-center text-white"
          >
            <Menu className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Voltar"
            className="w-8 h-8 cursor-pointer rounded-full bg-black/70 hidden sm:flex items-center justify-center text-zinc-400 hover:text-white"
          >
            <ChevronLeft />
          </button>

          <button
            type="button"
            onClick={() => navigate(1)}
            aria-label="Avançar"
            className="w-8 h-8 cursor-pointer rounded-full bg-black/70 hidden sm:flex items-center justify-center text-zinc-400 hover:text-white"
          >
            <ChevronRight />
          </button>
        </div>

        <div className="flex gap-2 items-center">
          <button
            type="button"
            className="h-8 cursor-pointer px-4 py-1 rounded-2xl hidden md:block text-black font-bold bg-white hover:scale-105 transition-transform text-sm"
          >
            Seja Premium
          </button>
          <div
            title={user?.name}
            className="bg-green-500 text-black font-bold w-8 h-8 rounded-full flex items-center justify-center"
          >
            {initial}
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="h-8 cursor-pointer bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-semibold px-3 py-1 rounded-full transition-colors"
          >
            Sair
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {filters.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => onChangeFilter?.(item.key)}
            className={`px-4 py-1 text-sm rounded-full cursor-pointer transition-colors ${
              activeFilter === item.key
                ? "bg-white text-black"
                : "bg-black text-white hover:bg-zinc-800"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </header>
  );
}

export default Navbar;
