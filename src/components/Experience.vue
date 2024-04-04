<template>
  <article style="page-break-inside: always; position: relative;">
    <h2>Experience</h2>
    <div
      v-for="(experienceItem, index) in experienceItems"
      :key="`experience-${experienceItem.id}`"
    >
      <ExperienceItem
        :company-name="experienceItem.companyName"
        :position="experienceItem.position"
        :start-date="experienceItem.startDate"
        :end-date="experienceItem.endDate"
        :responsibilities="experienceItem.responsibilities"
      />
      <div :class="{ 'page-break': index === 5 }" />
    </div>
  </article>
</template>

<script setup>
import ExperienceItem from './ExperienceItem';

defineProps({
  experienceItems: {
    type: Array,
    required: true,
  },
});
</script>

<style scoped lang="scss">
    .page-break {
        page-break-before: always;

        @media print {
          padding-top: 16mm;
        }
    }
</style>
