import axios from "axios";

const API_BASE_URL = `https://pokeapi.co/api/v2/`;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

//funciones

export async function fetchPokemonList(limit = 151) {
  try {
    const response = await api.get(`pokemon?limit=${limit}`);
    return response.data.results;
  } catch (error) {
    console.error("Error fetching Pokémon list:", error);
    throw error;
  }
}
export async function fetchPokemonDetails(name) {
  if (!name) {
    const err = new Error("fetchPokemonDetails called with empty name");
    console.error(`Error fetching details for ${name}:`, err);
    throw err;
  }
  try {
    const response = await api.get(`pokemon/${name}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching details for ${name}:`, error);
    throw error;
  }
}

export default {
  fetchPokemonList,
  fetchPokemonDetails,
};
