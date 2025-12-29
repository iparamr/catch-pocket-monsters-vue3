<script setup>
defineProps({
    canFind: Boolean,
    canIgnore: Boolean,
    canThrow: Boolean,
    dexCount: Number
});

const emit = defineEmits(['find', 'ignore', 'throw', 'pokedex', 'quit']);
</script>

<template>
    <section class="card controls" aria-label="Game controls">
        <h2 class="h">Controls</h2>

        <div class="btn">
            <button
                class="btn"
                type="button"
                :disabled="!canFind"
                @click="emit('find')"
            >
                FIND
            </button>

            <button
                class="btn"
                type="button"
                :disabled="!canIgnore"
                @click="emit('ignore')"
            >
                IGNORE
            </button>

            <button
                class="btn"
                type="button"
                :disabled="!canThrow"
                @click="emit('throw')"
            >
                THROW
            </button>
        </div>

        <div class="row">
            <button
                class="btn secondary"
                type="button"
                @click="emit('pokedex')"
            >
                POKÉDEX ({{ dexCount }})
            </button>

            <button class="btn danger" type="button" @click="emit('quit')">
                QUIT
            </button>
        </div>
    </section>
</template>

<style scoped lang="scss">
.controls {
    display: grid;
    gap: 12px;
}
.buttons {
    display: grid;
    gap: 10px;
}
.row {
    display: grid;
    gap: 10px;
}

@media (min-width: 520px) {
    .buttons {
        grid-template-columns: repeat(3, 1fr);
    }
    .row {
        grid-template-columns: 1fr 1fr;
    }
}
</style>
