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

                    <button class="btn" type="submit">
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
    gap: 14px;
    justify-items: center;
    text-align: center;
}

.title {
    margin: 0;
    font-size: clamp(2rem, 5vw, 3.25rem);
    transition:
        transform 450ms ease,
        font-size 450ms ease;
}

.hero--started .title {
    font-size: clamp(1.4rem, 3vw, 2rem);
    transform: translateY(-22vh);
}

.form {
    width: min(520px, 100%);
    display: grid;
    gap: 12px;
    text-align: left;
}
</style>
