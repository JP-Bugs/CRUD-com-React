import { createSlice } from "@reduxjs/toolkit";

const numerosSlice = createSlice({
  name: "numeros",

  initialState: [],

  reducers: {
    // CREATE
    adicionarNumero: (state, action) => {
      state.push(action.payload);
    },

    // UPDATE
    editarNumero: (state, action) => {
      const { id, valor } = action.payload;

      const numero = state.find((item) => item.id === id);

      if (numero) {
        numero.valor = valor;
      }
    },

    // DELETE
    excluirNumero: (state, action) => {
      return state.filter((item) => item.id !== action.payload);
    }
  }
});

export const {
  adicionarNumero,
  editarNumero,
  excluirNumero
} = numerosSlice.actions;

export default numerosSlice.reducer;