<template>
  <article>
    <h2>Summary</h2>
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
});
</script>
