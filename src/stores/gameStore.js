import { defineStore } from 'pinia';

export const useGameStore = defineStore('game', {
    state: () => ({
        trainerName: localStorage.getItem('trainerName') || '',

        encounter: null,
        encounterFailures: 0,

        logs: JSON.parse(localStorage.getItem('logs') || '[]'),

        collection: JSON.parse(localStorage.getItem('collection') || '{}')
    }),

    getters: {
        hasTrainer: (state) => Boolean(state.trainerName),
        uniquePokemonCount: (state) => Object.keys(state.collection).length,
        totalPokemonCaught: (state) =>
            Object.values(state.collection).reduce((sum, p) => sum + p.count, 0)
    },

    actions: {
        setTrainer(name) {
            this.trainerName = name;
            localStorage.setItem('trainerName', name);
        },

        log(message) {
            this.logs.push({
                message,
                timestamp: new Date().toISOString()
            });
        },

        startEncounter(pokemon) {
            this.encounter = pokemon;
            this.encounterFailures = 0;
        },

        clearEncounter() {
            this.encounter = null;
            this.encounterFailures = 0;
        },

        registerFailure() {
            this.encounterFailures++;
        },

        catchPokemon(pokemon) {
            if (!this.collection[pokemon.id]) {
                this.collection[pokemon.id] = {
                    ...pokemon,
                    count: 1
                };
            } else {
                this.collection[pokemon.id].count++;
            }
        },

        resetGame() {
            this.trainerName = '';
            this.encounter = null;
            this.encounterFailures = 0;
            this.logs = [];
            this.collection = {};

            localStorage.removeItem('trainerName');
        }
    }
});
