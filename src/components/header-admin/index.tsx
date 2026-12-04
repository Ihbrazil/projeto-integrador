import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import Modal from "react-modal";
import { useAuthSessionStore } from "../../hooks/use-auth-session";

const customStyles = {
  overlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  content: {
    top: '50%',
    left: '50%',
    right: 'auto',
    bottom: 'auto',
    marginRight: '-50%',
    transform: 'translate(-50%, -50%)',
  },
};

Modal.setAppElement('#root');

export default function HeaderAdmin() {
  const { clearToken } = useAuthSessionStore();
  const navigate = useNavigate();
  const [modalIsOpen, setModalIsOpen] = useState(false);

  async function logout() {
    clearToken();
    navigate("/");
  }

  return (
    <div className="bg-primary flex justify-between items-center p-2">
      <button onClick={() => navigate("/")} >
        <h1 className="text-white text-[30px] font-bold">Unybay</h1>
      </button>

      <ul className="flex gap-5 items-center text-white">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">Quem Somos</Link>
        </li>
        <li>
            <button
              onClick={() => setModalIsOpen(true)}
            >
              Sair
            </button>
        </li>
        <li>
            <button
              onClick={() => navigate("/my-products")}
              className="bg-white
              px-8 py-2 rounded-md transition-all text-secondary"
            >
              Anunciar
            </button>
        </li>
      </ul>

      <Modal
        isOpen={modalIsOpen}
        onRequestClose={() => setModalIsOpen(false)}
        style={customStyles}
      >
        <h1 className="text-[20px] font-bold mb-2">Confirmar Logout</h1>
        <p className="mb-4">Deseja realmente sair?</p>
        <div className="flex justify-end gap-4 mt-4">
          <button
            onClick={logout}
            className="bg-primary text-white px-8 py-2 rounded-lg"
          >
            Sim
          </button>
          <button
            onClick={() => setModalIsOpen(false)}
            className="bg-white text-primary border border-primary px-8 py-2 rounded-lg"
          >
            Não
          </button>
        </div>
      </Modal>
    </div>
  );
}