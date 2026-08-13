<script setup>
defineProps({
  label: {
    type: String,
    required: true,
  },
  value: {
    type: [Number, String],
    required: true,
  },
  variant: {
    type: String,
    default: 'default', // 'default' | 'amber' | 'clay'
    validator: (v) => ['default', 'amber', 'clay'].includes(v),
  },
})
</script>

<template>
  <div class="eco-kpi shadow-sm">
    <p class="eco-kpi__label mb-1">{{ label }}</p>
    <p class="eco-kpi__value mb-0" :class="`eco-kpi__value--${variant}`">{{ value }}</p>
  </div>
</template>

<style scoped>
.eco-kpi {
  /* background-color: #212b28; */
  /* border: 1px solid #33403c; */
  border-radius: 10px;
  padding: 16px 20px;
  flex: 1;
  min-width: 0;
}

.eco-kpi__label {
  font-family: 'IBM Plex Sans', 'Segoe UI', sans-serif;
  font-size: 12px;
  /* color: #a9b5ac; */
}

.eco-kpi__value {
  font-family: 'IBM Plex Mono', 'Courier New', monospace;
  font-size: 30px;
  /* color: #f1f3ec; */
}

.eco-kpi__value--amber {
  color: #e3a34e;
}

.eco-kpi__value--clay {
  color: #c1584a;
}
</style>