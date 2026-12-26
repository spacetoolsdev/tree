// layers/tree/app/composables/useDirectoryTree.ts

/**
 * Manages browser folder selection and builds an ASCII text representation
 * of the file structure, respecting user-defined ignore rules.

 * In practice, it remembers ignored folders/files across visits, rebuilds
 * the tree whenever that list changes, shows a brief loading state, and
 * provides shortcuts to refresh, copy, or download the result as `.txt`.
 */

interface TreeNode {
    [key: string]: TreeNode | null
}

const DEFAULT_IGNORES = ['node_modules', '.git', '.nuxt', '.next', '.nitro', '.data', '.output', 'dist', '.DS_Store', '.cache']
const STORAGE_KEY = 'spacetools_tree_ignores_v2'

export const useDirectoryTree = () => {
    const { t } = useI18n()
    const rawPaths = ref<string[]>([])
    const treeOutput = ref('')
    const copied = ref(false)
    const isLoading = ref(false)
    const totalFilesCount = ref(0)
    const ignoredItems = ref<string[]>([...DEFAULT_IGNORES])

    onMounted(() => {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (saved) {
            try {
                const parsed = JSON.parse(saved)
                if (Array.isArray(parsed)) {
                    ignoredItems.value = parsed
                }
            } catch {
                ignoredItems.value = [...DEFAULT_IGNORES]
            }
        }
    })

    const saveToStorage = () => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(ignoredItems.value))
    }

    /**
     * Builds the in-memory tree from relative paths, applying
     * segment-based ignores and updating `totalFilesCount` with the accepted items.
     */
    const buildTreeObject = (paths: string[], ignores: string[]) => {
        const tree: TreeNode = {}
        let count = 0

        for (const path of paths) {
            const parts = path.split('/')
            const shouldIgnore = parts.some(part => ignores.includes(part.trim()))
            if (shouldIgnore) continue

            count++
            let current: TreeNode = tree
            for (let i = 0; i < parts.length; i++) {
                const part = parts[i]
                if (!part) continue

                const isFile = (i === parts.length - 1)
                if (!current[part]) {
                    current[part] = isFile ? null : {}
                }
                const nextNode = current[part]
                if (!isFile && nextNode) {
                    current = nextNode
                }
            }
        }

        totalFilesCount.value = count
        return tree
    }

    /**
     * Converts a TreeNode into an ASCII tree representation with folders before files,
     * local alphabetical sorting, and recursive connectors.
     */
    const renderAsciiTree = (node: TreeNode, prefix = '') => {
        let output = ''
        const keys = Object.keys(node).sort((a, b) => {
            const itemA = node[a]
            const itemB = node[b]
            const aIsDir = itemA !== null && itemA !== undefined
            const bIsDir = itemB !== null && itemB !== undefined

            if (aIsDir && !bIsDir) return -1
            if (!aIsDir && bIsDir) return 1
            return a.localeCompare(b)
        })

        keys.forEach((name, index) => {
            const isLast = index === keys.length - 1
            const connector = isLast ? '└── ' : '├── '
            const childNode = node[name]
            const isDir = childNode !== null && childNode !== undefined

            output += `${prefix}${connector}${name}${isDir ? '/' : ''}\n`

            if (isDir && childNode) {
                const childPrefix = prefix + (isLast ? '    ' : '│   ')
                output += renderAsciiTree(childNode, childPrefix)
            }
        })

        return output
    }

    const processTree = () => {
        if (!rawPaths.value.length) return

        const treeObj = buildTreeObject(rawPaths.value, ignoredItems.value)
        const rootKey = Object.keys(treeObj)[0]
        const rootNode = rootKey ? treeObj[rootKey] : null

        if (rootKey && rootNode) {
            treeOutput.value = `${rootKey}/\n` + renderAsciiTree(rootNode)
        } else {
            treeOutput.value = renderAsciiTree(treeObj)
        }
    }

    /**
     * Reads `webkitRelativePath`, applies a brief UX delay for `isLoading`,
     * and clears `target.value` to allow selecting the same folder again.
     */
    const handleFolderSelect = async (event: Event) => {
        const target = event.target as HTMLInputElement
        const files = Array.from(target.files || [])
        if (!files.length) return

        isLoading.value = true
        await new Promise(resolve => setTimeout(resolve, 400))

        rawPaths.value = files.map(file => file.webkitRelativePath || file.name)
        processTree()
        isLoading.value = false
        target.value = ''
    }

    const regenerateTree = async () => {
        if (!rawPaths.value.length) return
        isLoading.value = true
        await new Promise(resolve => setTimeout(resolve, 300))
        processTree()
        isLoading.value = false
    }

    const addIgnoredItem = (name: string) => {
        const item = name.trim()
        if (!item || ignoredItems.value.includes(item)) return
        ignoredItems.value.push(item)
        saveToStorage()
        regenerateTree()
    }

    const removeIgnoredItem = (itemToRemove: string) => {
        ignoredItems.value = ignoredItems.value.filter(item => item !== itemToRemove)
        saveToStorage()
        regenerateTree()
    }

    const resetIgnoredItems = () => {
        ignoredItems.value = [...DEFAULT_IGNORES]
        saveToStorage()
        regenerateTree()
    }

    const copyTree = async () => {
        if (!treeOutput.value) return
        await navigator.clipboard.writeText(treeOutput.value)
        copied.value = true
        setTimeout(() => { copied.value = false }, 2000)
    }

    const downloadTxt = () => {
        if (!treeOutput.value) return
        const blob = new Blob([treeOutput.value], { type: 'text/plain;charset=utf-8' })
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = t('tree.download_filename')
        link.click()
        URL.revokeObjectURL(url)
    }

    const resetAll = () => {
        rawPaths.value = []
        treeOutput.value = ''
        totalFilesCount.value = 0
    }

    return {
        rawPaths,
        treeOutput,
        copied,
        isLoading,
        totalFilesCount,
        ignoredItems,
        addIgnoredItem,
        removeIgnoredItem,
        resetIgnoredItems,
        handleFolderSelect,
        regenerateTree,
        copyTree,
        downloadTxt,
        resetAll
    }
}