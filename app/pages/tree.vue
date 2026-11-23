<script setup lang="ts">
definePageMeta({
    layout: 'tree'
})

const { t, locale } = useI18n()
const { site } = useAppConfig()
const ogImageUrl = `${site.url}/tree/og-image.png`

useSeoMeta({
    title: () => t('tree.seo.title'),
    description: () => t('tree.seo.description'),
    ogTitle: () => t('tree.seo.title'),
    ogDescription: () => t('tree.seo.description'),
    ogImage: ogImageUrl,
    ogImageAlt: () => t('tree.seo.ogAlt'),
    twitterTitle: () => t('tree.seo.title'),
    twitterDescription: () => t('tree.seo.description'),
    twitterImage: ogImageUrl,
    twitterImageAlt: () => t('tree.seo.ogAlt')
})

useSchemaOrg([
    defineSoftwareApp({
        '@type': 'WebApplication',
        name: `Tree - ${site.name}`,
        description: () => t('tree.seo.description'),
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        inLanguage: () => locale.value,
        offers: {
            price: 0,
            priceCurrency: 'USD'
        }
    })
])

const {
    treeOutput,
    copied,
    isLoading,
    totalFilesCount,
    ignoredItems,
    addIgnoredItem,
    removeIgnoredItem,
    resetIgnoredItems,
    handleFolderSelect,
    copyTree,
    downloadTxt,
    resetAll
} = useDirectoryTree()

const newIgnoreItem = ref('')

const handleAddTag = () => {
    if (!newIgnoreItem.value.trim()) return
    addIgnoredItem(newIgnoreItem.value)
    newIgnoreItem.value = ''
}
</script>

<template>
    <main class="w-full mx-auto max-w-7xl px-6 py-16 lg:py-24 flex flex-col gap-4 lg:gap-8">
        <header class="w-full flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
                <h1 class="text-2xl sm:text-3xl font-bold tracking-tight text-app-text">
                    {{ $t('tree.title') }}
                </h1>
                <p class="text-sm text-app-text-secondary mt-1">
                    {{ $t('tree.subtitle') }}
                </p>
            </div>


        </header>

        <div class="bg-app-card border border-app-border rounded-xl p-5 space-y-4">
            <label :class="[
                'flex flex-col items-center justify-center p-8 border-2 border-dashed border-app-border rounded-xl transition-colors',
                isLoading ? 'bg-app-bg/80 border-primary/40 cursor-wait pointer-events-none' : 'hover:border-tree-brand bg-app-bg/50 hover:bg-app-bg/80 cursor-pointer group'
            ]">
                <div v-if="isLoading" class="flex flex-col items-center justify-center py-2">
                    <div class="h-8 w-8 rounded-full border-2 border-primary/20 border-t-primary animate-spin mb-3" />
                    <span class="text-sm font-semibold text-app-text">
                        {{ $t('tree.loading') }}
                    </span>
                </div>

                <template v-else>
                    <Icon name="material-symbols-light:folder-open-outline-rounded"
                        class="text-4xl text-app-text-secondary group-hover:text-tree-brand-hover transition-colors mb-2" />
                    <span
                        class="text-sm font-semibold text-app-text group-hover:text-tree-brand-hover transition-colors">
                        {{ $t('tree.dropzoneTitle') }}
                    </span>
                    <span class="text-xs text-app-text-secondary mt-1 text-center">
                        {{ $t('tree.dropzoneDesc') }}
                    </span>
                </template>

                <input type="file" webkitdirectory directory multiple :disabled="isLoading" @change="handleFolderSelect"
                    class="hidden" />
            </label>

            <div class="space-y-3 pt-2 border-t border-app-border">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4">
                    <span class="text-xs font-semibold uppercase tracking-wider text-app-text-secondary">
                        {{ $t('tree.ignoreTitle') }}
                    </span>
                    <button type="button" @click="resetIgnoredItems"
                        class="self-start sm:self-auto text-xs text-app-text-secondary hover:text-tree-brand-hover transition-colors cursor-pointer">
                        {{ $t('tree.restoreDefaults') }}
                    </button>
                </div>

                <div class="flex gap-2">
                    <input type="text" v-model="newIgnoreItem" :disabled="isLoading"
                        @keydown.enter.prevent="handleAddTag"
                        class="flex-1 bg-app-bg border border-app-border rounded-lg px-3 py-2 text-xs text-app-text font-mono focus:outline-none focus:border-tree-brand transition-colors disabled:opacity-50"
                        :placeholder="$t('tree.ignorePlaceholder')" />
                    <button type="button" @click="handleAddTag" :disabled="isLoading || !newIgnoreItem.trim()"
                        class="px-3 py-2 rounded-lg bg-app-card hover:bg-app-bg border border-app-border text-xs font-medium text-app-text disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer flex items-center justify-center">
                        <Icon name="material-symbols-light:add-rounded" class="text-lg" />
                    </button>
                </div>

                <div class="flex flex-wrap gap-1.5 pt-1">
                    <span v-for="item in ignoredItems" :key="item"
                        class="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-app-bg border border-app-border text-xs font-mono text-app-text select-none group">
                        <span>{{ item }}</span>
                        <button type="button" @click="removeIgnoredItem(item)" :disabled="isLoading"
                            class="text-app-text-secondary hover:text-tree-brand-hover rounded transition-colors cursor-pointer disabled:opacity-50"
                            :aria-label="`Remover ${item}`">
                            <Icon name="material-symbols-light:close-rounded" class="text-sm block" />
                        </button>
                    </span>
                </div>
            </div>
        </div>

        <section v-if="treeOutput" class="rounded-xl border border-app-border bg-code-editor overflow-hidden">
            <div
                class="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-app-border bg-app-card/60">
                <h2
                    class="text-xs font-semibold uppercase tracking-wider text-app-text-secondary flex items-center my-auto">
                    {{ $t('tree.resultTitle') }} ({{ totalFilesCount }} {{ $t('tree.itemsCount') }})
                </h2>

                <div class="flex items-center gap-2">
                    <button @click="resetAll"
                        class="h-8 px-2 rounded-lg bg-app-bg hover:bg-app-card font-medium text-xs text-app-text border border-app-border transition-all cursor-pointer flex items-center gap-1.5">
                        {{ $t('tree.clear') }}
                    </button>
                    <button @click="copyTree"
                        class="h-8 px-2 rounded-lg bg-app-bg hover:bg-app-card font-medium text-xs text-app-text border border-app-border transition-all cursor-pointer flex items-center gap-1.5">
                        <Icon
                            :name="copied ? 'material-symbols-light:check-rounded' : 'material-symbols-light:content-copy-outline-rounded'"
                            class="text-xl" />
                        {{ copied ? $t('tree.copied') : $t('tree.copy') }}
                    </button>

                    <button @click="downloadTxt"
                        class="h-8 px-2 rounded-lg bg-app-bg hover:bg-app-card font-medium text-xs text-app-text border border-app-border transition-all cursor-pointer flex items-center gap-1.5">
                        <Icon name="material-symbols-light:download-rounded" class="text-xl" />
                        {{ $t('tree.download') }}
                    </button>
                </div>
            </div>

            <div class="p-4 overflow-x-auto">
                <pre class="font-mono text-xs text-app-text leading-relaxed select-all">{{ treeOutput }}</pre>
            </div>
        </section>
    </main>
</template>