<script setup lang="ts">
  const emit = defineEmits(['close-drawer']);
  const route = useRoute();

  const active = (r: string) => {
    return route.path === r ? 'border-b-2' : '';
  }
  const handleLinkClick = () => {
    emit('close-drawer');
  }
</script>
<template>
  <div>
    <NuxtLink to="/about" @click="handleLinkClick" :class="active('/about')" class="p-2 courier-prime-regular">About</NuxtLink>
  </div>
  <div>
    <NuxtLink to="/book" @click="handleLinkClick" :class="active('/book')" class="p-2 courier-prime-regular">Book with us</NuxtLink>
  </div>
  <div>
    <NuxtLink to="/questions" @click="handleLinkClick" :class="active('/questions')" class="p-2 courier-prime-regular">Questions</NuxtLink>
  </div>
</template>
