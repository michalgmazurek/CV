<template>
  <div>
    <p class="consent">
      I agree to the processing of personal data provided in this document for
      realising the recruitment process pursuant to the Personal Data Protection
      Act of 10 May 2018 (Journal of Laws 2018, item 1000) and in agreement with
      Regulation (EU) 2016/679 of the European Parliament and of the Council of
      27 April 2016 on the protection of natural persons with regard to the
      processing of personal data and on the free movement of such data, and
      repealing Directive 95/46/EC (General Data Protection Regulation).
    </p>
  </div>
</template>

<script setup>
defineProps({
  printMarginTop: {
    type: Number,
    default: 80,
  },
});
</script>

<style scoped lang="scss">
.consent {
  font-size: 10px;
  line-height: 13px;
  padding-bottom: 36px;
  padding-top: 36px;

  @media print {
    margin-top: v-bind("printMarginTop + 'px'");
    padding-top: 4px;
    padding-bottom: 0;
  }
}
</style>
