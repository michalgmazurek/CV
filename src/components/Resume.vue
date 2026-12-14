<template>
  <div>
    <section class="page">
      <div class="container">
        <VersionSelector
          v-if="versions.length > 1"
          :versions="versions"
          :active-id="activeVersionId"
          @select="activeVersionId = $event"
        />
        <ContactInfo :general-information-item="currentVersion.generalInfo" />
        <Name :general-information-item="currentVersion.generalInfo" />
        <Summary
          :summary-text="currentVersion.summary"
          :title="currentVersion.summaryTitle"
        />
        <CoreCompetencies
          v-if="currentVersion.coreCompetencies"
          :competencies="currentVersion.coreCompetencies"
        />
        <AiExperience
          v-if="currentVersion.aiExperience"
          :title="currentVersion.aiExperienceTitle"
          :intro="currentVersion.aiExperience.intro"
          :points="currentVersion.aiExperience.points"
        />
        <Experience
          :experience-items="currentVersion.experience"
          :title="currentVersion.experienceTitle"
        />
        <FeaturedProjects
          v-if="currentVersion.projects"
          :projects="currentVersion.projects"
          :title="currentVersion.projectsTitle"
        />
        <TechnicalSkills
          v-if="currentVersion.skillGroups"
          :groups="currentVersion.skillGroups"
        />
        <Education :education-items="currentVersion.education" />
        <Skills
          v-if="!currentVersion.skillGroups"
          :skills-items="currentVersion.skills"
        />
        <Languages :languages-items="currentVersion.languages" />
        <Hobbies
          v-if="currentVersion.hobbies && currentVersion.hobbies.length"
          :hobbies-items="currentVersion.hobbies"
        />
      </div>
      <Consent />
    </section>
  </div>
</template>

<script setup>
import {
  computed,
  ref,
} from 'vue';

import {
  CV_VERSIONS,
  DEFAULT_VERSION_ID,
} from '../data/versions';
import AiExperience from './AiExperience';
import Consent from './Consent';
import ContactInfo from './ContactInfo';
import CoreCompetencies from './CoreCompetencies';
import Education from './Education';
import Experience from './Experience';
import FeaturedProjects from './FeaturedProjects';
import Hobbies from './Hobbies';
import Languages from './Languages';
import Name from './Name';
import Skills from './Skills';
import Summary from './Summary';
import TechnicalSkills from './TechnicalSkills';
import VersionSelector from './VersionSelector';

const versions = CV_VERSIONS;
const activeVersionId = ref(DEFAULT_VERSION_ID);

const currentVersion = computed(
  () => versions.find(v => v.id === activeVersionId.value) || versions[0]
);
</script>

<style lang="scss">
@page {
  size: A4;
  margin: 10mm;
}

.page {
  width: 210mm;
  margin: 10mm auto;
  print-color-adjust: exact;
  -webkit-print-color-adjust: exact;
  position: relative;

  @media print {
    width: auto;
    margin: 0;
  }
}

.container {
  margin-left: 36px;
  margin-right: 36px;

  @media print {
    position: relative;
    z-index: 1;
    padding-bottom: 64px;
    background: #fff;
    background-clip: content-box;
  }
}
</style>
