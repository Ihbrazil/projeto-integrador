import { Link, useNavigate } from "react-router-dom";
import { useAuthSessionStore } from "../../hooks/use-auth-session";
import { confirmAction } from "../../utils/confirm-action";

export default function Header() {
  const { token, clearToken } = useAuthSessionStore();
  const navigate = useNavigate();
  const isAuthenticated = Boolean(token);

  async function logout() {
    if (!await confirmAction('Confirmar Logout', 'Deseja realmente sair?')) return;
    clearToken();
    navigate("/");
  }

  return (
    <div className="bg-primary flex flex-col items-center gap-2 p-2 sm:flex-row sm:flex-wrap sm:justify-between">
      <button onClick={() => navigate("/")} >
        <h1 className="text-white text-[26px] sm:text-[30px] font-bold">Unybay</h1>
      </button>

      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2 sm:gap-5 items-center text-white text-sm sm:text-base">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">Quem Somos</Link>
        </li>
        <li>
          <Link to="/favorites">Meus Favoritos</Link>
        </li>
        {isAuthenticated ? (
          <>
            <li>
              <Link to="/my-products">Meus Anúncios</Link>
            </li>
            <li>
              <button onClick={logout}>Sair</button>
            </li>
            <li>
              <button
                onClick={() => navigate("/form-product")}
                className="bg-white px-5 sm:px-8 py-2 rounded-md transition-all text-secondary"
              >
                Anunciar
              </button>
            </li>
          </>
        ) : (
          <li>
            <button
              onClick={() => navigate("/login")}
              className="bg-secondary px-5 sm:px-8 py-2 rounded-md transition-all hover:bg-orange-600"
            >
              Entrar
            </button>
          </li>
        )}
      </ul>
    </div>
  );
}