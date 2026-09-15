<template>
    <div
        class="min-h-screen flex flex-col bg-app-bg text-app-text font-sans antialiased selection:bg-primary/20 selection:text-primary">
        <TreeHeader />
        <div class="flex-1 w-full">
            <slot />
        </div>
        <TreeFooter />
    </div>
</template>