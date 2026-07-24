<template>
  <article>
    <h2>{{ title }}</h2>
    <p
      v-if="intro"
      class="text"
    >
      {{ intro }}
    </p>
    <ul v-if="points.length">
      <li
        v-for="(point, index) in points"
        :key="`ai-point-${index}`"
      >
        {{ point }}
      </li>
    </ul>
  </article>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: 'AI & Engineering Experience',
  },
  intro: {
    type: String,
    default: '',
  },
  points: {
    type: Array,
    default: () => [],
  },
});
</script>
