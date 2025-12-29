<script setup>
import { didThrowFail, randomGen1Id, shouldRunAway } from '@/utils/gameLogic';
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useGameStore } from '@/stores/gameStore';
import { fetchPokemonById } from '@/services/pokeApi';

import ViewFinder from '@/components/ViewFinder.vue';
import GameControls from '@/components/GameControls.vue';
import EventLog from '@/components/EventLog.vue';

const router = useRouter();
const game = useGameStore();

// Control state derived from encounter presence
const canFind = computed(() => game.encounter === null);
const canIgnore = computed(() => game.encounter !== null);
const canThrow = computed(() => game.encounter !== null);

const isQuitOpen = ref(false);
const isLoading = ref(false);

async function onFind() {
    try {
        isLoading.value = true;

        const id = randomGen1Id();
        const pokemon = await fetchPokemonById(id);

        game.startEncounter(pokemon);
        game.log(`A wild ${pokemon.name} appeared!`);
    } catch (e) {
        game.log(
            'Something went wrong while finding a Pokémon. Please try again.'
        );
    } finally {
        isLoading.value = false;
    }
}

function onIgnore() {
    if (!game.encounter) return;
    game.log(`You ignored ${game.encounter.name}.`);
    game.clearEncounter();
}

function onThrow() {
    if (!game.encounter) return;

    const p = game.encounter;
    game.log(`${game.trainerName} throws a ball at ${p.name}.`);

    // 1 in 3 chance of failure (=> 2/3 success)
    const didFail = didThrowFail();

    if (!didFail) {
        game.log(`Success! You caught ${p.name}.`);
        game.catchPokemon(p);
        game.clearEncounter();
        return;
    } else {
        game.registerFailure();
        game.log(`Oh no! ${p.name} broke free.`);

        if (shouldRunAway(game.encounterFailures)) {
            game.log(`${p.name} ran away!`);
            game.clearEncounter();
        }
    }

    // failed throw
    game.registerFailure();
    game.log(`Oh no! ${p.name} broke free.`);

    // if 2nd failure in a row same encounter, runs away
    if (game.encounterFailures >= 2) {
        game.log(`${p.name} ran away!`);
        game.clearEncounter();
    }
}

function onPokedex() {
    router.push({ name: 'collection' });
}

function onQuit() {
    isQuitOpen.value = true;
}

function closeQuit() {
    isQuitOpen.value = false;
}

function confirmQuit() {
    // Save "important data": trainerName already in localStorage via store setter
    // (We are not persisting full game state in this version—trainer is required per README)
    game.log('Progress saved. Returning to title screen.');
    closeQuit();
    router.push({ name: 'home' });
}
</script>

<template>
    <main class="game">
        <div class="container">
            <header class="top">
                <div>
                    <h1 class="title">Game</h1>
                    <p class="sub">
                        Trainer:
                        <strong>{{ game.trainerName || 'Unknown' }}</strong>
                        <span v-if="isLoading" class="loading">
                            • Finding…</span
                        >
                    </p>
                </div>
            </header>

            <section class="layout">
                <ViewFinder :pokemon="game.encounter" />

                <div class="rightCol">
                    <GameControls
                        :canFind="canFind && !isLoading"
                        :canIgnore="canIgnore && !isLoading"
                        :canThrow="canThrow && !isLoading"
                        :dexCount="game.uniquePokemonCount"
                        @find="onFind"
                        @ignore="onIgnore"
                        @throw="onThrow"
                        @pokedex="onPokedex"
                        @quit="onQuit"
                    />

                    <EventLog :logs="game.logs" />
                </div>
            </section>

            <!-- Quit modal -->
            <div
                v-if="isQuitOpen"
                class="modalOverlay"
                role="dialog"
                aria-modal="true"
                aria-label="Quit confirmation"
            >
                <div class="modal card">
                    <h2 class="mh">Quit game?</h2>
                    <p class="mm">
                        Do you want to return to the title screen? Your trainer
                        name will be saved.
                    </p>

                    <div class="mActions">
                        <button class="btn" type="button" @click="confirmQuit">
                            Yes
                        </button>
                        <button
                            class="btn secondary"
                            type="button"
                            @click="closeQuit"
                        >
                            No
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </main>
</template>

<style scoped lang="scss">
.game {
    min-height: 100vh;
    padding: 24px 0;
}

.top {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-bottom: 16px;
}

.title {
    margin: 0;
}

.sub {
    margin: 4px 0 0;
    color: var(--muted);
}

.loading {
    color: var(--text);
    font-weight: 650;
}

.layout {
    display: grid;
    gap: 14px;

    @media (min-width: 920px) {
        grid-template-columns: 1.1fr 0.9fr;
        align-items: start;
    }
}

.rightCol {
    display: grid;
    gap: 14px;
}

/* Modal */
.modalOverlay {
    position: fixed;
    inset: 0;
    background: var(--overlay);
    display: grid;
    place-items: center;
    padding: 16px;
}

.modal {
    width: min(520px, 100%);
    display: grid;
    gap: 12px;
    background: var(--panel-solid);
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
}

.mh {
    margin: 0;
}

.mm {
    margin: 0;
    color: var(--muted);
}

.mActions {
    display: grid;
    gap: 10px;

    @media (min-width: 520px) {
        grid-template-columns: 1fr 1fr;
    }
}

.btn {
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 10px 12px;
    background: rgba(255, 255, 255, 0.06);
    color: var(--text);
    font-weight: 750;
    cursor: pointer;
}

.secondary {
    background: rgba(96, 165, 250, 0.12);
}
</style>
