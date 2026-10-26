<script setup lang="ts">
const { colorMode, setTheme } = useThemeToggle()

function toggleLightDark() {
    const nextTheme = colorMode.value === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
}
</script>

<template>
    <ClientOnly>
        <button @click="toggleLightDark"
            class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-app-border bg-app-card text-app-text transition-colors duration-300 cursor-pointer active:opacity-60"
            aria-label="Alternar tema">
            <Icon
                :name="colorMode.value === 'dark' ? 'material-symbols-light:moon-stars-outline-rounded' : 'material-symbols-light:sunny-outline-rounded'"
                class="text-xl shrink-0" />
        </button>

        <template #fallback>
            <div class="h-9 w-9 rounded-lg border border-app-border bg-app-card opacity-50"></div>
        </template>
    </ClientOnly>
</template>