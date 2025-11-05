import { createSlice, configureStore, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


export const fetchProducts = createAsyncThunk("products/fetchProducts", async () => {
  const response = await axios.get("https://api.escuelajs.co/api/v1/products");
  return response.data;
});

export const fetchCategories = createAsyncThunk("products/fetchCategories", async () => {
  const response = await axios.get("https://api.escuelajs.co/api/v1/categories");
  return response.data;
});


const productsSlice = createSlice({
  name: "products",
  initialState: {
    products: [],
    categories: [],
    panier: [],
    search: "",
    selectedCategory: "",
  },
  reducers: {
    addToPanier: (state, action) => {
      const existing = state.panier.find(p => p.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.panier.push({ ...action.payload, quantity: 1 });
      }
    },
    removeFromPanier: (state, action) => {
      state.panier = state.panier.filter(p => p.id !== action.payload);
    },
    setSearch: (state, action) => { state.search = action.payload },
    setSelectedCategory: (state, action) => { state.selectedCategory = action.payload },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchProducts.fulfilled, (state, action) => { state.products = action.payload })
      .addCase(fetchCategories.fulfilled, (state, action) => { state.categories = action.payload });
  },
});


export const { addToPanier, removeFromPanier, setSearch, setSelectedCategory } = productsSlice.actions;


export const store = configureStore({ reducer: { products: productsSlice.reducer } });
