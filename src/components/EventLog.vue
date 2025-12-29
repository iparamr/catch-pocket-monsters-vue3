<script setup>
defineProps({
    logs: {
        type: Array,
        default: () => []
    }
});
</script>

<template>
    <section class="card log" aria-label="Event log">
        <h2 class="h">Event Log</h2>
        <div
            class="items"
            role="log"
            aria-live="polite"
            aria-relevant="additions"
        >
            <p v-if="logs.length === 0" class="empty">
                No events yet. Try “Find”.
            </p>

            <div v-for="(l, idx) in logs" :key="idx" class="item">
                <span class="time">{{
                    new Date(l.timestamp).toLocaleTimeString()
                }}</span>
                <span class="msg">{{ l.message }}</span>
            </div>
        </div>
    </section>
</template>

<style scoped lang="scss">
.log {
    display: grid;
    gap: 10px;
    min-height: 220px;
}

.h {
    margin: 0;
    font-size: 1rem;
}

.items {
    display: grid;
    gap: 8px;
    max-height: 260px;
    overflow: auto;
    padding-right: 6px;
}

.item {
    display: grid;
    grid-template-columns: 92px 1fr;
    gap: 10px;
    font-size: 0.95rem;
    border-bottom: 1px solid var(--border);
    padding-bottom: 6px;
}

.time {
    color: var(--muted);
    font-variant-numeric: tabular-nums;
}

.empty {
    color: var(--muted);
    margin: 0;
}
</style>
