<template>
  <article>
    <h2>{{ title }}</h2>
    <p
      v-for="(paragraph, index) in summaryText.split('\n\n')"
      :key="`summary-${index}`"
      class="text"
    >
      {{ paragraph }}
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
