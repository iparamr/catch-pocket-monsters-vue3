<script setup>
import { onMounted, ref, watch } from 'vue';

const theme = ref(localStorage.getItem('theme') || 'dark');

function applyTheme(value) {
    document.documentElement.setAttribute('data-theme', value);
}

function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark';
}

onMounted(() => {
    applyTheme(theme.value);
});

watch(theme, (value) => {
    localStorage.setItem('theme', value);
    applyTheme(value);
});
</script>

<template>
    <div class="appShell">
        <header class="appHeader">
            <button
                class="btn themeBtn"
                type="button"
                @click="toggleTheme"
                :aria-label="`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`"
            >
                {{ theme === 'dark' ? '☀️ Light' : '🌙 Dark' }}
            </button>
        </header>

        <router-view />
    </div>
</template>

<style scoped>
.appHeader {
    position: sticky;
    top: 0;
    z-index: 10;
    display: flex;
    justify-content: flex-end;
    padding: 10px 16px;
    background: var(--bg);
}

.themeBtn {
    font-size: 0.9rem;
}
</style>
