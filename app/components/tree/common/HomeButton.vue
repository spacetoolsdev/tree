<script setup lang="ts">
const localePath = useLocalePath()
</script>

<template>
    <NuxtLink :to="localePath('/')"
        class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-app-border bg-app-card text-app-text hover:bg-app-bg transition-colors duration-300 cursor-pointer select-none active:opacity-60"
        aria-label="Voltar para a Home">
        <Icon name="material-symbols-light:home-outline-rounded" class="text-xl shrink-0" />
    </NuxtLink>
</template>