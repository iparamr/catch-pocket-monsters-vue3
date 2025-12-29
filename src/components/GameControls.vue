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

        <div class="buttons">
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

.h {
    margin: 0;
    font-size: 1rem;
}

.buttons {
    display: grid;
    grid-template-columns: 1fr;
    gap: 10px;

    @media (min-width: 520px) {
        grid-template-columns: repeat(3, 1fr);
    }
}

.row {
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
    letter-spacing: 0.02em;
    cursor: pointer;
}

.btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.secondary {
    background: rgba(96, 165, 250, 0.12);
}

.danger {
    background: rgba(248, 113, 113, 0.12);
}
</style>
