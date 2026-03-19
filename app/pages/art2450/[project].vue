<script setup lang="ts">
import { computed } from 'vue';
import { use2450Albums } from '~/composables/useAlbums';

const route = useRoute();
const { all2450Albums } = use2450Albums();

const albumData = computed(() => all2450Albums[(route.params.project as string).toLowerCase()])
const albumName = computed(() => albumData.value?.name ?? '')
const images = computed(() => albumData.value?.images ?? [])
const summary = computed(() => albumData.value?.summary ?? '')
const error = computed(() => !albumData.value ? `The project "${route.params.project}" was not found.` : null)

useHead(() => ({
  title: albumName.value ? `${albumName.value} — Davis Pictures` : 'ART 2450 — Davis Pictures'
}))

useSeoMeta({
  description: albumName.value ? `${albumName.value} — a photography project by Ty Davis.` : '',
  ogTitle: albumName.value ? `${albumName.value} — Davis Pictures` : 'ART 2450 — Davis Pictures',
  ogDescription: albumName.value ? `${albumName.value} — a photography project by Ty Davis.` : '',
  ogImage: images.value[0]?.url ?? 'https://blob.davispics.com/couple_6-20-2025_small/couple_6-20-2025-1952-small.webp',
  ogUrl: `https://davispics.com/art2450/${route.params.project}`,
})
</script>

<template>
    <div class="max-w-screen-lg mx-auto">
        <div v-if="error" class="bg-red-200 rounded-md border-red-500 border p-2">
            {{ error }}
        </div>

        <h2 class="text-2xl font-semibold px-2"> {{ albumName }} </h2>
        <div v-html="summary" class="flex flex-col gap-4 my-4 px-2"></div>

        <div class="max-w-full">
            <template v-for="(image, index) in images">
                <div class="mx-auto mb-16 flex justify-center">
                    <div class="flex flex-col items-center">
                        <Image :src="image.url" preview :data-index="index" class="mx-auto image-container" imageClass="responsive-image"/>
                        <div>
                            <span> Image #{{ index + 1 }}<span v-if="image.caption">: </span> {{ image.caption }} </span>
                        </div>
                    </div>
                </div>
            </template>
        </div>
    </div>
</template>

<style scoped>
.image-container :deep(img) {
    max-width: 300px;
    max-height: 300px;
    object-fit: contain;
}

@media (min-width: 768px) {
    .image-container :deep(img) {
        max-width: 800px;
        max-height: 800px;
    }
}
</style>
