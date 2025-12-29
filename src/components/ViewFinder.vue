<script setup>
import EncounterStats from './EncounterStats.vue';

defineProps({
    pokemon: {
        type: Object,
        default: null
    }
});
</script>

<template>
    <section class="card vf" aria-label="Viewfinder">
        <h2 class="h">Viewfinder</h2>

        <div
            v-if="!pokemon"
            class="blank"
            aria-label="No Pokémon encountered yet"
        >
            <p>
                Nothing here yet. Click <strong>Find</strong> to encounter a
                Pokémon.
            </p>
        </div>

        <div v-else class="content">
            <div class="spriteWrap">
                <img class="sprite" :src="pokemon.sprite" :alt="pokemon.name" />
            </div>
            <EncounterStats class="stats" :pokemon="pokemon" />
        </div>
    </section>
</template>

<style scoped lang="scss">
.vf {
    display: grid;
    gap: 10px;
    border: 2px solid rgba(243, 244, 246, 0.25); // required visible border
}

.h {
    margin: 0;
    font-size: 1rem;
}

.blank {
    color: var(--muted);
}

.content {
    display: grid;
    gap: 12px;
}

.spriteWrap {
    display: grid;
    place-items: center;
    background: rgba(0, 0, 0, 0.18);
    border-radius: 14px;
    padding: 18px;
    min-height: 170px;
}

.sprite {
    width: 140px;
    height: 140px;
    image-rendering: pixelated;
}

@media (min-width: 760px) {
    .content {
        grid-template-columns: 1fr 1fr;
        align-items: center;
    }
}
</style>
