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

<style scoped lang="scss">
.consent {
  font-size: 10px;
  line-height: 13px;
  margin: 0 36px;
  padding-bottom: 36px;
  padding-top: 36px;

  @media print {
    position: fixed;
    bottom: 0;
    left: 36px;
    right: 36px;
    margin: 0;
    padding: 0;
  }
}
</style>
