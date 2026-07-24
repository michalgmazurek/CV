<template>
  <article>
    <h2>Core Competencies</h2>
    <div class="tag-container">
      <Tag
        v-for="(competency, index) in competencies"
        :key="`competency-${index}`"
        :text="competency"
      />
    </div>
  </article>
</template>

<script setup>
import Tag from './Tag';

defineProps({
  competencies: {
    type: Array,
    required: true,
  },
});
</script>
