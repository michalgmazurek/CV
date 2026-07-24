<template>
  <div :class="tagClass">
    {{ text }}
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  text: {
    type: String,
    required: true,
  },
  wider: Boolean,
});

const tagClass = computed(() => (props.wider ? 'tag tag--wider' : 'tag'));
</script>

<style lang="scss" scoped>
.tag {
  padding: 0 12px;
  height: 26px;
  border-radius: 8px;
  text-align: center;
  line-height: 26px;
  font-weight: 600;
  font-size: 11px;
  background-color: #eeeeee;
  margin: 4px;
  display: block;
  white-space: nowrap;

  &--wider {
    padding: 0 20px;
  }
}
</style>
