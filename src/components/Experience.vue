<template>
  <article>
    <h2>{{ title }}</h2>
    <ExperienceItem
      v-for="experienceItem in experienceItems"
      :key="`experience-${experienceItem.id}`"
      :company-name="experienceItem.companyName"
      :position="experienceItem.position"
      :start-date="experienceItem.startDate"
      :end-date="experienceItem.endDate"
      :stack="experienceItem.stack || []"
      :achievements="experienceItem.achievements || []"
    />
  </article>
</template>

<script setup>
import ExperienceItem from './ExperienceItem';

defineProps({
  experienceItems: {
    type: Array,
    required: true,
  },
  title: {
    type: String,
    default: 'Experience',
  },
});
</script>
