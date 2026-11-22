<script setup lang="ts">
const colorMode = useColorMode()
const localePath = useLocalePath()
const isSearchOpen = useState('isGlobalSearchOpen', () => false)
</script>

<template>
    <header class="sticky top-0 z-50 w-full border-b border-app-border/20 bg-app-bg">
        <div class="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">

            <div class="flex items-center gap-3">
                <NuxtLink :to="localePath('/tree')" class="flex items-center gap-2 cursor-pointer select-none"
                    :aria-label="$t('breadcrumbs.home')">
                    <img src="/tree/logo.svg" alt="Tree - Space Tools" class="h-6 sm:h-7 w-auto" />
                </NuxtLink>
            </div>

            <div class="md:flex items-center gap-4">
                <div class="flex items-center gap-2">
                    <TreeCommonLanguageToggle />
                    <TreeCommonThemeToggle />
                    <TreeCommonHomeButton />
                    <TreeCommonGithubButton />
                </div>
            </div>
        </div>
    </header>
</template>