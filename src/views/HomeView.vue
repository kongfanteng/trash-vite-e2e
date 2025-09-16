<script setup lang="ts">
import { useCounterStore } from '@/stores/counter'
const counterStore = useCounterStore()
</script>

<template>
  <main>
    <button @click="counterStore.increment">计数</button>
  </main>
</template>
