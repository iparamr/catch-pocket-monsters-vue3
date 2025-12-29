<script setup>
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useGameStore } from '@/stores/gameStore';

const router = useRouter();
const game = useGameStore();

const sortKey = ref('id'); // id | name | height | speed
const sortDir = ref('asc'); // asc | desc

// Types present in collection only
const availableTypes = computed(() => {
    const set = new Set();
    Object.values(game.collection).forEach((p) => {
        p.types.forEach((t) => set.add(t));
    });
    return Array.from(set).sort();
});

const activeTypes = ref([]); // array of checked type strings

const allPokemon = computed(() => Object.values(game.collection));

const filtered = computed(() => {
    if (activeTypes.value.length === 0) return allPokemon.value;
    return allPokemon.value.filter((p) =>
        p.types.some((t) => activeTypes.value.includes(t))
    );
});

const sorted = computed(() => {
    const arr = [...filtered.value];
    const dir = sortDir.value === 'asc' ? 1 : -1;

    arr.sort((a, b) => {
        if (sortKey.value === 'name') {
            return a.name.localeCompare(b.name) * dir;
        }
        if (sortKey.value === 'id') {
            return (a.id - b.id) * dir;
        }
        if (sortKey.value === 'height') {
            return (a.height - b.height) * dir;
        }
        if (sortKey.value === 'speed') {
            return (a.speed - b.speed) * dir;
        }
        return 0;
    });

    return arr;
});

const summaryUniqueShown = computed(() => sorted.value.length);
const summaryTotalCaughtShown = computed(() =>
    sorted.value.reduce((sum, p) => sum + (p.count || 0), 0)
);

function toggleType(type) {
    const idx = activeTypes.value.indexOf(type);
    if (idx === -1) activeTypes.value.push(type);
    else activeTypes.value.splice(idx, 1);
}

function clearFilters() {
    activeTypes.value = [];
}

function goBackToGame() {
    router.push({ name: 'game' });
}
</script>

<template>
    <main class="dex">
        <div class="container">
            <header class="top">
                <div>
                    <h1 class="title">Pokédex</h1>
                    <p class="sub">
                        Unique in collection:
                        <strong>{{ game.uniquePokemonCount }}</strong> • Total
                        caught:
                        <strong>{{ game.totalPokemonCaught }}</strong>
                    </p>
                </div>

                <button
                    class="btn secondary"
                    type="button"
                    @click="goBackToGame"
                >
                    Back to Game
                </button>
            </header>

            <section class="panel card" aria-label="Pokédex controls">
                <div class="controlRow">
                    <label class="label">
                        Sort by
                        <select class="select" v-model="sortKey">
                            <option value="name">name</option>
                            <option value="id">id</option>
                            <option value="height">height</option>
                            <option value="speed">speed</option>
                        </select>
                    </label>

                    <label class="label">
                        Direction
                        <select class="select" v-model="sortDir">
                            <option value="asc">asc</option>
                            <option value="desc">desc</option>
                        </select>
                    </label>
                </div>

                <div class="filters">
                    <div class="filtersTop">
                        <h2 class="h">Filter by type</h2>
                        <button
                            class="btn tiny"
                            type="button"
                            @click="clearFilters"
                            :disabled="activeTypes.length === 0"
                        >
                            Clear
                        </button>
                    </div>

                    <p v-if="availableTypes.length === 0" class="muted">
                        You haven’t caught any Pokémon yet.
                    </p>

                    <div
                        v-else
                        class="checks"
                        role="group"
                        aria-label="Type filters"
                    >
                        <label
                            v-for="t in availableTypes"
                            :key="t"
                            class="check"
                        >
                            <input
                                type="checkbox"
                                :checked="activeTypes.includes(t)"
                                @change="toggleType(t)"
                            />
                            <span class="cap">{{ t }}</span>
                        </label>
                    </div>
                </div>
            </section>

            <section class="summary card" aria-label="Pokédex summary">
                <h2 class="h">Summary</h2>
                <p class="muted">
                    Showing <strong>{{ summaryUniqueShown }}</strong> unique
                    Pokémon • Total captured shown:
                    <strong>{{ summaryTotalCaughtShown }}</strong>
                </p>
            </section>

            <section class="list card" aria-label="Pokédex listing">
                <h2 class="h">Listing</h2>

                <p v-if="sorted.length === 0" class="muted">
                    No Pokémon match your current filters.
                </p>

                <div v-else class="grid">
                    <article
                        v-for="p in sorted"
                        :key="p.id"
                        class="item"
                        tabindex="0"
                    >
                        <div class="left">
                            <img class="sprite" :src="p.sprite" :alt="p.name" />
                        </div>

                        <div class="mid">
                            <h3 class="name">
                                <span class="cap">{{ p.name }}</span>
                                <span class="id">#{{ p.id }}</span>
                            </h3>

                            <ul class="meta">
                                <li>
                                    <span class="k">Height:</span>
                                    {{ p.height }}
                                </li>
                                <li>
                                    <span class="k">Speed:</span> {{ p.speed }}
                                </li>
                                <li>
                                    <span class="k">Type:</span>
                                    <span class="cap">{{
                                        p.types.join(', ')
                                    }}</span>
                                </li>
                            </ul>
                        </div>

                        <div class="right">
                            <div class="count">
                                <div class="k2">Caught</div>
                                <div class="v">{{ p.count }}</div>
                            </div>
                        </div>
                    </article>
                </div>
            </section>
        </div>
    </main>
</template>

<style scoped lang="scss">
.dex {
    min-height: 100vh;
    padding: 24px 0;
}

.top {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    gap: 12px;
    margin-bottom: 16px;
}

.title {
    margin: 0;
}

.sub {
    margin: 4px 0 0;
    color: var(--muted);
}

.panel {
    display: grid;
    gap: 14px;
    margin-bottom: 14px;
}

.controlRow {
    display: grid;
    gap: 10px;

    @media (min-width: 640px) {
        grid-template-columns: 1fr 1fr;
    }
}

.label {
    display: grid;
    gap: 6px;
    font-weight: 700;
}

.select {
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 10px 12px;
    background: rgba(0, 0, 0, 0.25);
    color: var(--text);
}

.filters {
    display: grid;
    gap: 10px;
}

.filtersTop {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
}

.h {
    margin: 0;
    font-size: 1rem;
}

.checks {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}

.check {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 10px;
    border: 1px solid var(--border);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.04);
}

.cap {
    text-transform: capitalize;
}

.summary {
    margin-bottom: 14px;
}

.list {
    display: grid;
    gap: 12px;
}

.grid {
    display: grid;
    gap: 12px;
}

.item {
    display: grid;
    gap: 12px;
    grid-template-columns: 80px 1fr;
    padding: 12px;
    border: 1px solid var(--border);
    border-radius: 14px;
    background: rgba(255, 255, 255, 0.03);
    outline: none;

    @media (min-width: 760px) {
        grid-template-columns: 90px 1fr 120px;
        align-items: center;
    }
}

.item:focus-visible {
    outline: 3px solid var(--focus);
    outline-offset: 3px;
}

.left {
    display: grid;
    place-items: center;
    background: rgba(0, 0, 0, 0.18);
    border-radius: 14px;
    padding: 10px;
}

.sprite {
    width: 72px;
    height: 72px;
    image-rendering: pixelated;
}

.name {
    margin: 0;
    display: flex;
    gap: 8px;
    align-items: baseline;
}

.id {
    color: var(--muted);
    font-weight: 650;
}

.meta {
    margin: 6px 0 0;
    padding: 0;
    list-style: none;
    display: grid;
    gap: 4px;
    color: var(--muted);
}

.k {
    color: var(--text);
    font-weight: 650;
    margin-right: 6px;
}

.right {
    display: grid;
    justify-items: start;

    @media (min-width: 760px) {
        justify-items: end;
    }
}

.count {
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 10px 12px;
    background: rgba(0, 0, 0, 0.18);
    text-align: center;
    min-width: 96px;
}

.k2 {
    color: var(--muted);
    font-size: 0.9rem;
}

.v {
    font-size: 1.35rem;
    font-weight: 850;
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

.tiny {
    padding: 6px 10px;
    border-radius: 999px;
    font-size: 0.95rem;
}

.btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.muted {
    color: var(--muted);
    margin: 0;
}
</style>
