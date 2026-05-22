<template>
  <div class="point">
    <h3>
      {{ institution }}
    </h3>
    <h4>
      {{ degree }}
    </h4>
    <p class="text">
      <span class="fa fa-calendar" aria-hidden="true">
        {{ formatDate(startDate) }} - {{ formatDate(endDate) }}
      </span>
    </p>
  </div>
</template>

<script setup>
defineProps({
  institution: {
    type: String,
    required: true,
  },
  degree: {
    type: String,
    required: true,
  },
  startDate: {
    type: String,
    required: true,
  },
  endDate: {
    type: String,
    required: true,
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
