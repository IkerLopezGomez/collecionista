<script setup>
import { useFavoritesStore } from '../favorites/favorites';
import { ref, onMounted, watch } from "vue";

const router = useRouter();
const favoritesStore = useFavoritesStore();
</script>

<template>
  <div>
    <h1>Mi Equipo Pokémon</h1>
    
    <ul>
      <li 
        v-for="pokemon in favoritesStore.favorites" 
        :key="pokemon.id"
        @click="handleSelectPokemon(pokemon)" 
        :class="{ 'is-selected': pokemon.name === selectedPokemonName }"
      >
        <span>{{ pokemon.name.toUpperCase() }}</span>
      </li>
    </ul>

    <div v-if="selectedPokemonName" class="ai-response-box">
      <h3 v-if="!isGenerating">
          {{ aiResponse }}
      </h3>
      <p v-if="isGenerating">
        Pensando...
      </p>
    </div>
    
    <button @click="router.push('/')">Volver a Buscar</button>
  </div>
</template>
<style scoped>
div { 
  max-width: 500px;
  margin: 0 auto;
  text-align: center;
  font-family: Arial, sans-serif;
}

h1 {
  margin-bottom: 20px;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  background: #f2f2f2;
  padding: 10px;
  margin-bottom: 8px;
  border-radius: 6px;
  font-size: 18px;
  cursor: pointer; /* Indica que es clickeable */
  transition: background-color 0.2s;
}

li:hover {
  background: #e0e0e0;
}

.is-selected {
  background-color: #ffcc00; /* Color de selección (Amarillo Pikachu) */
  font-weight: bold;
  border: 2px solid #333;
}

.ai-response-box {
    margin-top: 25px;
    padding: 15px;
    border: 1px solid #ddd;
    border-radius: 8px;
    background-color: #fffacd; /* Amarillo claro */
}

.ai-response-box h3 {
    margin-top: 0;
    color: #36454F;
}

.ai-response-box p {
    font-size: 1.2em;
    color: #333;
    font-weight: bold;
}

button {
  margin-top: 15px;
  padding: 10px 20px;
  border: none;
  background-color: #4CAF50;
  color: white;
  border-radius: 6px;
  cursor: pointer;
  font-size: 16px;
}

button:hover {
  background-color: #45a049;
}
</style>