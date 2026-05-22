<template>
  <article>
    <h1>
      {{ generalInformationItem.name }}
      &nbsp;
      {{ generalInformationItem.surname }}
    </h1>
    <h2 class="header-position">
      {{ generalInformationItem.position }}
    </h2>
  </article>
</template>

<script setup>
defineProps({
  generalInformationItem: {
    type: Object,
    required: true,
  },
});
</script>

<style lang="scss" scoped>
.header-position {
  font-size: 15px;
  margin-bottom: 8px;
  line-height: 20px;
  margin-top: 0;
  padding-bottom: 0;
}
</style>
