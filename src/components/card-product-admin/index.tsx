import React from "react";
// import img_product from "../../assets/product.png";
import { removeApiProduct } from "./services";
import { getApiMyProducts } from "../../pages/user-products/services";
import { useNavigate } from "react-router-dom";
import { AiOutlineDelete, AiOutlineEdit } from "react-icons/ai";

import type { CardProps } from "./types";

import Modal from "react-modal";
import { useAuthSessionStore } from "../../hooks/use-auth-session";
import { toast } from "react-toastify";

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

export default function CardProductAdmin( props: CardProps) {
  const {token} = useAuthSessionStore();
  const [modalIsOpen, setModalIsOpen] = React.useState(false);

  const navigate = useNavigate();

  async function removeProduct() {
    try {
      await removeApiProduct(props.id, token);
      const response = await getApiMyProducts(token);
      props.setMyProducts(response.data);
      toast.success("Produto foi removido com sucesso");
      setModalIsOpen(false);
    } catch (error) {
      toast.error("Erro ao remover produto");
    }
  }
  
  return (
    <div>
      <button
        className="shadow-md rounded-md p-10 flex flex-col justify-center items-center">
        <h1 className="text-center">{props.name}</h1>

        <img src={props.img} className="w-[100px] mt-2" />

        <div className="flex items-end flex-row">
          <div>
            <p className="w-full mt-3">{props.manufacturer}</p>
            <p className="w-full text-[25px]">R$ {props.price}</p>
          </div>

          <div className="ml-2 flex flex-col gap-1">
            <button onClick={() => navigate(`/form-product-edit/${props.id}`)}>
              <AiOutlineEdit size={25} />
            </button>

            <button onClick={() => setModalIsOpen(true)}>
              <AiOutlineDelete size={25} />
            </button>

          </div>
        </div>
      </button>

      <Modal
        isOpen={modalIsOpen}
        onRequestClose={() => setModalIsOpen(false)}
        style={customStyles}
      >
        <h1 className="text-[20px] font-bold mb-2">Excluir Produto</h1>
        <p className="mb-4">Deseja realmente excluir este produto?</p>
        <div className="flex justify-end gap-4 mt-4">
          <button
            onClick={removeProduct}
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