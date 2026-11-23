<script setup lang="ts">
useHead({
    titleTemplate: null,
    link: [
        { key: 'favicon-ico', rel: 'icon', type: 'image/x-icon', href: '/tree/favicon.ico' },
        { key: 'favicon-svg', rel: 'icon', type: 'image/svg+xml', href: '/tree/favicon.svg' },
        { key: 'apple-touch-icon', rel: 'apple-touch-icon', href: '/tree/apple-touch-icon.png' }
    ]
})
</script>

<template>
    <div
        class="min-h-screen flex flex-col bg-app-bg text-app-text antialiased selection:bg-primary/20 selection:text-primary">
        <TreeHeader />
        <div class="flex-1 w-full">
            <slot />
        </div>
        <TreeFooter />
    </div>
</template>