<template>
  <article>
    <h2>{{ title }}</h2>
    <p class="text">
      {{ summaryText }}
    </p>
  </article>
</template>

<script setup>
defineProps({
  summaryText: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    default: 'Summary',
  },
});
</script>
