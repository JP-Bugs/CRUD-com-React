import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  adicionarNumero,
  editarNumero,
  excluirNumero
} from "./redux/numerosSlice";

import styles from "./App.module.css";

function App() {
  const [valor, setValor] = useState("");
  const [editando, setEditando] = useState(null);

  const numeros = useSelector((state) => state.numeros);
  const dispatch = useDispatch();

  // CREATE e UPDATE
  function salvarNumero(e) {
    e.preventDefault();

    if (valor.trim() === "") {
      alert("Digite um número!");
      return;
    }

    if (editando !== null) {
      dispatch(
        editarNumero({
          id: editando,
          valor: valor
        })
      );

      setEditando(null);
    } else {
      dispatch(
        adicionarNumero({
          id: Date.now(),
          valor: valor
        })
      );
    }

    setValor("");
  }

  // Preparar edição
  function iniciarEdicao(numero) {
    setValor(numero.valor);
    setEditando(numero.id);
  }

  // DELETE
  function removerNumero(id) {
    dispatch(excluirNumero(id));
  }

  // Cancelar edição
  function cancelarEdicao() {
    setValor("");
    setEditando(null);
  }

  return (
    <div className={styles.container}>
      <h1>CRUD de Números</h1>

      <form onSubmit={salvarNumero} className={styles.formulario}>
        <input
          type="number"
          placeholder="Digite um número"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
        />

        <button type="submit">
          {editando !== null ? "Salvar edição" : "Cadastrar"}
        </button>

        {editando !== null && (
          <button type="button" onClick={cancelarEdicao}>
            Cancelar
          </button>
        )}
      </form>

      <h2>Lista de números</h2>

      <div className={styles.lista}>
        {numeros.length === 0 ? (
          <p>Nenhum número cadastrado.</p>
        ) : (
          numeros.map((numero) => (
            <div key={numero.id} className={styles.item}>
              <span>{numero.valor}</span>

              <div className={styles.botoes}>
                <button onClick={() => iniciarEdicao(numero)}>
                  Editar
                </button>

                <button onClick={() => removerNumero(numero.id)}>
                  Excluir
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;