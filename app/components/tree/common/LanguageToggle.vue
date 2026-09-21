<script setup lang="ts">
const {
    isOpen,
    dropdownRef,
    languages,
    locale,
    openMenu,
    closeMenu,
    changeLanguage
} = useLanguageSwitcher()
</script>

<template>
    <div ref="dropdownRef" class="relative inline-block text-left" @mouseenter="openMenu" @mouseleave="closeMenu">
        <button @click="isOpen = !isOpen" aria-label="Selecionar idioma"
            class="inline-flex h-9 items-center justify-center gap-1 px-2 rounded-lg transition-colors duration-300 cursor-pointer select-none leading-none border border-app-border bg-app-card text-app-text">
            <Icon name="material-symbols-light:language-outline-rounded" class="text-xl shrink-0" />
            <Icon name="material-symbols-light:keyboard-arrow-down"
                :class="['text-base shrink-0 transition-transform duration-300', isOpen ? 'rotate-180' : '']" />
        </button>

        <Transition enter-active-class="transition duration-150 ease-out" enter-from-class="opacity-0 scale-95"
            enter-to-class="opacity-100 scale-100" leave-active-class="transition duration-100 ease-in"
            leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
            <div v-if="isOpen"
                class="absolute right-0 mt-1 w-36 origin-top-right rounded-2xl border border-app-border bg-app-card p-1 z-50">
                <div class="flex flex-col gap-1">
                    <button v-for="lang in languages" :key="lang.code" @click="changeLanguage(lang.code)" :class="[
                        'w-full flex items-center px-2 py-1 text-sm font-normal rounded-lg text-left cursor-pointer select-none transition-all duration-300 active:opacity-60',
                        locale === lang.code ? 'bg-tree-brand text-white' : 'text-app-text hover:bg-app-bg'
                    ]">
                        {{ lang.label }}
                    </button>
                </div>
            </div>
        </Transition>
    </div>
</template>