<template>
  <article>
    <h2>Education</h2>
    <EducationItem
      v-for="educationItem in educationItems"
      :key="`education-${educationItem.id}`"
      :institution="educationItem.institution"
      :degree="educationItem.degree"
      :start-date="educationItem.startDate"
      :end-date="educationItem.endDate"
    />
  </article>
</template>

<script setup>
import EducationItem from './EducationItem';

defineProps({
  educationItems: {
    type: Array,
    required: true,
  },
});
</script>
