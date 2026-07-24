<template>
  <article>
    <h2>{{ title }}</h2>
    <div
      v-for="project in projects"
      :key="`featured-${project.id}`"
      class="point"
    >
      <h3>
        {{ project.name }}
      </h3>
      <h4 v-if="project.subtitle">
        {{ project.subtitle }}
      </h4>
      <p class="text">
        {{ project.description }}
      </p>
      <ul v-if="project.highlights && project.highlights.length">
        <li
          v-for="(highlight, index) in project.highlights"
          :key="`${project.id}-highlight-${index}`"
        >
          {{ highlight }}
        </li>
      </ul>
      <p
        v-if="project.stack && project.stack.length"
        class="stack-text"
      >
        {{ project.stack.join(' · ') }}
      </p>
    </div>
  </article>
</template>

<script setup>
defineProps({
  projects: {
    type: Array,
    required: true,
  },
  title: {
    type: String,
    default: 'Selected Projects',
  },
});
</script>

<style scoped lang="scss">
.stack-text {
  font-size: 11px;
  color: #888;
  margin-top: 4px;
  line-height: 16px;
}
</style>
