<template>
    <main class="mx-auto max-w-7xl px-6 py-12 lg:py-16 flex flex-col gap-8">
        <div class="flex flex-col items-start gap-3">
            <span class="text-xs font-mono uppercase tracking-wider text-primary border border-primary/20 bg-primary/10 px-2.5 py-1 rounded-md">
                {{ $t('tree.badge') }}
            </span>
            <h1 class="text-3xl sm:text-4xl font-bold tracking-tight text-app-text">
                {{ $t('tree.title') }}
            </h1>
            <p class="text-base text-app-text-secondary">
                {{ $t('tree.subtitle') }}
            </p>
        </div>

        <div class="rounded-2xl border border-app-border bg-app-card/40 p-8 min-h-[360px] flex items-center justify-center text-sm font-mono text-app-text-secondary border-dashed">
            Área de trabalho da ferramenta Tree carregada via Nuxt Layer.
        </div>
    </main>
</template>