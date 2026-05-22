<template>
  <div class="point">
    <h3>
      {{ companyName }}
    </h3>
    <h4>
      {{ position }}
    </h4>
    <p class="text">
      <span class="fa fa-calendar" aria-hidden="true">
        {{ formatDate(startDate) }} - {{ endDate ? formatDate(endDate) : 'Present' }}
      </span>
    </p>
    <p
      v-if="stack.length"
      class="stack-text"
    >
      {{ stack.join(' · ') }}
    </p>
    <ul v-if="achievements.length">
      <li
        v-for="(achievement, index) in achievements"
        :key="`${companyName}-achievement-${index}`"
      >
        {{ achievement }}
      </li>
    </ul>
  </div>
</template>

<script setup>
defineProps({
  companyName: {
    type: String,
    required: true,
  },
  position: {
    type: String,
    required: true,
  },
  startDate: {
    type: String,
    required: true,
  },
  endDate: {
    type: String,
    default: null,
  },
  stack: {
    type: Array,
    default: () => [],
  },
  achievements: {
    type: Array,
    default: () => [],
  },
});

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function formatDate(dateStr) {
  const [
    year,
    month,
  ] = dateStr.split('-');

  return `${MONTHS[parseInt(month, 10) - 1]} ${year}`;
}
</script>

<style scoped lang="scss">
.stack-text {
  font-size: 11px;
  color: #888;
  margin-top: 4px;
  line-height: 16px;
}
</style>
