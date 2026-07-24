<template>
  <article>
    <h2>Technical Skills</h2>
    <div
      v-for="group in groups"
      :key="`skill-group-${group.id}`"
      class="skill-group"
    >
      <p class="skill-group__label">
        {{ group.category }}
      </p>
      <div class="tag-container">
        <Tag
          v-for="(item, index) in group.items"
          :key="`${group.id}-skill-${index}`"
          :text="item"
        />
      </div>
    </div>
  </article>
</template>

<script setup>
import Tag from './Tag';

defineProps({
  groups: {
    type: Array,
    required: true,
  },
});
</script>

<style scoped lang="scss">
.skill-group {
  margin-bottom: 8px;
  page-break-inside: avoid;
  break-inside: avoid;

  &__label {
    font-size: 11px;
    font-weight: 700;
    color: #444;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 2px;
  }
}
</style>
