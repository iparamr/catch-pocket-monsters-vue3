<script setup>
import { computed, nextTick, onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useGameStore } from '@/stores/gameStore';

const router = useRouter();
const game = useGameStore();

const trainerName = ref(game.trainerName || '');
const isAnimating = ref(false);

const canContinue = computed(() => Boolean(game.trainerName));
const startLabel = computed(() => (canContinue.value ? 'Continue' : 'Start'));

const nameInputRef = ref(null);

onMounted(async () => {
    // If no stored name, focus input for keyboard users
    if (!game.trainerName) {
        await nextTick();
        nameInputRef.value?.focus();
    }
});

function validateName() {
    return trainerName.value.trim().length > 0;
}

async function handleStart() {
    if (!canContinue.value) {
        if (!validateName()) {
            // keep it simple, accessible feedback via alert for now
            window.alert("Please enter your trainer's name.");
            nameInputRef.value?.focus();
            return;
        }
        game.setTrainer(trainerName.value.trim());
    }

    // trigger animation before routing
    isAnimating.value = true;

    // small delay so animation is perceptible
    window.setTimeout(() => {
        router.push({ name: canContinue.value ? 'game' : 'game' });
    }, 450);
}
</script>

<template>
    <main class="home">
        <div class="container">
            <section
                class="hero"
                :class="{ 'hero--started': isAnimating || canContinue }"
                aria-labelledby="page-title"
            >
                <h1 id="page-title" class="title">Capture Pocket Monsters!</h1>

                <p class="subtitle">
                    Enter your trainer name to begin. Use your keyboard —
                    everything is navigable.
                </p>

                <form
                    class="card form"
                    @submit.prevent="handleStart"
                    aria-label="Trainer setup"
                >
                    <label class="label" for="trainerName">Trainer name</label>

                    <input
                        id="trainerName"
                        ref="nameInputRef"
                        v-model="trainerName"
                        class="input"
                        type="text"
                        autocomplete="nickname"
                        inputmode="text"
                        :disabled="canContinue"
                        :aria-disabled="canContinue ? 'true' : 'false'"
                        :aria-describedby="
                            canContinue ? 'continue-hint' : undefined
                        "
                    />

                    <p v-if="canContinue" id="continue-hint" class="hint">
                        We found a saved trainer name:
                        <strong>{{ game.trainerName }}</strong
                        >. You can continue.
                    </p>

                    <button class="button" type="submit">
                        {{ startLabel }}
                    </button>
                </form>
            </section>
        </div>
    </main>
</template>

<style scoped lang="scss">
.home {
    min-height: 100vh;
    display: grid;
    place-items: center;
}

.hero {
    display: grid;
    gap: 16px;
    justify-items: center;
    text-align: center;
    padding: 32px 0;
    transition: padding 450ms ease;
}

.title {
    font-size: clamp(2rem, 5vw, 3.25rem);
    line-height: 1.05;
    margin: 0;
    transition:
        transform 450ms ease,
        font-size 450ms ease,
        opacity 450ms ease;
}

.subtitle {
    margin: 0;
    color: var(--muted);
    max-width: 52ch;
}

.form {
    width: min(520px, 100%);
    display: grid;
    gap: 12px;
    text-align: left;
}

.label {
    font-weight: 600;
}

.input {
    width: 100%;
    padding: 10px 12px;
    border-radius: 12px;
    border: 1px solid var(--border);
    background: rgba(0, 0, 0, 0.25);
    color: var(--text);
}

.hint {
    margin: 0;
    color: var(--muted);
    font-size: 0.95rem;
}

.button {
    border: 0;
    border-radius: 12px;
    padding: 10px 14px;
    background: rgba(96, 165, 250, 0.95);
    color: #071225;
    font-weight: 700;
    cursor: pointer;
}

.button:active {
    transform: translateY(1px);
}

.hero--started {
    padding-top: 8px;
    padding-bottom: 8px;
}

.hero--started .title {
    font-size: clamp(1.4rem, 3vw, 2rem);
    transform: translateY(-22vh);
}
</style>
