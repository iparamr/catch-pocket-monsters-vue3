<script setup>
defineProps({
    pokemon: {
        type: Object,
        default: null
    }
});
</script>

<template>
    <section class="stats" v-if="pokemon" aria-label="Encounter stats">
        <h3 class="name">
            {{ pokemon.name }} <span class="id">#{{ pokemon.id }}</span>
        </h3>

        <dl class="grid">
            <div>
                <dt>Type</dt>
                <dd>{{ pokemon.types.join(', ') }}</dd>
            </div>

            <div>
                <dt>Height</dt>
                <dd>{{ pokemon.height }}</dd>
            </div>

            <div>
                <dt>Speed</dt>
                <dd>{{ pokemon.speed }}</dd>
            </div>
        </dl>
    </section>
</template>

<style scoped lang="scss">
.stats {
    display: grid;
    gap: 10px;
}

.name {
    margin: 0;
    text-transform: capitalize;
    font-size: 1.05rem;
}

.id {
    color: var(--muted);
    font-weight: 600;
}

.grid {
    display: grid;
    gap: 8px;
    margin: 0;

    dt {
        color: var(--muted);
        font-size: 0.85rem;
    }

    dd {
        margin: 0;
        font-weight: 650;
        text-transform: capitalize;
    }
}
</style>
