<template>
  <div class="version-selector">
    <button
      v-for="version in versions"
      :key="version.id"
      :class="['version-btn', { 'version-btn--active': version.id === activeId }]"
      type="button"
      @click="$emit('select', version.id)"
    >
      {{ version.name }}
    </button>
  </div>
</template>

<script setup>
defineProps({
  versions: {
    type: Array,
    required: true,
  },
  activeId: {
    type: String,
    required: true,
  },
});

defineEmits(['select']);
</script>

<style scoped lang="scss">
.version-selector {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 16px 0 20px;

  @media print {
    display: none;
  }
}

.version-btn {
  white-space: nowrap;
  padding: 9px 18px;
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0.2px;
  border: 1px solid #e2e2e2;
  border-radius: 999px;
  background: #fff;
  color: #555;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    border-color: #2ecc71;
    color: #2ecc71;
  }

  &--active {
    background: #2ecc71;
    border-color: #2ecc71;
    color: #fff;
    box-shadow: 0 2px 8px rgba(46, 204, 113, 0.35);

    &:hover {
      background: #27ae60;
      border-color: #27ae60;
      color: #fff;
    }
  }
}
</style>
