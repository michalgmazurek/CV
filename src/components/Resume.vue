<template>
  <div>
    <section class="page">
      <div class="container">
        <ContactInfo :general-information-item="generalInformationItem" />
        <Name :general-information-item="generalInformationItem" />
        <Summary :summary-text="summaryText" />
        <Experience :experience-items="experienceItems" />
        <Education :education-items="educationItems" />
        <Skills :skills-items="skillsItems" />
        <Languages :languages-items="languagesItems" />
        <Hobbies :hobbies-items="hobbiesItems" />
        <Consent />
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue';

import { EDUCATION } from '../data/education';
import { EXPERIENCE } from '../data/experience';
import { GENERAL_INFORMATION } from '../data/generalInfo';
import { HOBBIES } from '../data/hobbies';
import { LANGUAGES } from '../data/languages';
import { SKILLS } from '../data/skills';
import { SUMMARY } from '../data/summary';
import Consent from './Consent';
import ContactInfo from './ContactInfo';
import Education from './Education';
import Experience from './Experience';
import Hobbies from './Hobbies';
import Languages from './Languages';
import Name from './Name';
import Skills from './Skills';
import Summary from './Summary';

const educationItems = computed(() => EDUCATION);
const experienceItems = computed(() => EXPERIENCE);
const hobbiesItems = computed(() => HOBBIES);
const skillsItems = computed(() => SKILLS);
const languagesItems = computed(() => LANGUAGES);
const generalInformationItem = computed(() => GENERAL_INFORMATION);
const summaryText = computed(() => SUMMARY);
</script>

<style lang="scss">
.page {
  width: 210mm;
  margin: 10mm auto;
  print-color-adjust: exact;
  -webkit-print-color-adjust: exact;
  position: relative;
  page-break-inside: always;

  @media print {
    margin: 10mm;
  }
}

.container {
  margin-left: 36px;
  margin-right: 36px;
}
</style>
