<script setup lang="ts">
const currentYear = new Date().getFullYear()
</script>

<template>
    <footer class="w-full mt-auto">
        <div
            class="mx-auto max-w-7xl px-6 py-6 flex flex-col sm:flex-row items-center justify-center gap-4 text-xs text-app-text-secondary">
            <div class="flex items-center gap-2">
                <span>© {{ currentYear }}</span>
                <span>Tree - {{ $t('tree.footer') }}</span>
            </div>
        </div>
    </footer>
</template>