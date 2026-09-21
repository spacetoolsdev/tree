<script setup lang="ts">
const colorMode = useColorMode()
const localePath = useLocalePath()
const isSearchOpen = useState('isGlobalSearchOpen', () => false)
</script>

<template>
    <header class="sticky top-0 z-50 w-full border-b border-app-border/80 bg-app-bg">
        <div class="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">

            <div class="flex items-center gap-3">
                <NuxtLink :to="localePath('/tree')" class="flex items-center gap-2 cursor-pointer select-none"
                    :aria-label="$t('breadcrumbs.home')">
                    <img src="/tree/logo.svg" alt="Tree - Space Tools" class="h-7 w-auto" />
                </NuxtLink>
            </div>

            <div class="md:flex items-center gap-4">
                <div class="flex items-center gap-3">
                    <TreeCommonLanguageToggle/>
                    <CommonThemeToggle />

                    <a href="https://github.com/spacetoolsdev/tree" target="_blank" rel="noopener"
                        class="inline-flex h-10 w-8 items-center justify-center text-app-text-secondary hover:text-app-text transition-all active:opacity-60 duration-300 cursor-pointer"
                        aria-label="GitHub Tree Tool">
                        <Icon name="iconoir:github" class="text-xl" aria-hidden="true" />
                    </a>
                </div>
            </div>
        </div>
    </header>
</template>