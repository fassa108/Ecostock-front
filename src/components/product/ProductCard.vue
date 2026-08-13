<script setup>
defineProps({
  produit: { type: Object, required: true },
})
defineEmits(['edit', 'delete', 'move'])
</script>

<template>
  <tr class="text-dark">
    <td>{{ produit.name }}</td>
    <td class="eco-mono">{{ produit.quantity }}</td>
    <td class="eco-mono">{{ produit.expiration_date }}</td>
    <td>
      <span
        class="badge"
        :class="{
          'text-success': produit.status === 'AVAILABLE',
          'text-warning': produit.status === 'RESERVED',
          'text-danger': produit.status === 'EXPIRED',
        }"
      >
        {{ produit.status }}
      </span>
    </td>
    <td class="text-end">
      <button
        class="btn btn-sm btn-outline-info me-1"
        title="Transférer"
        @click="$emit('move', produit)"
      >
        <i class="fa-solid fa-right-left"></i>
      </button>
      <button
        class="btn btn-sm btn-outline-secondary me-1"
        title="Modifier"
        @click="$emit('edit', produit)"
      >
        <i class="fa-solid fa-pen"></i>
      </button>
      <button
        class="btn btn-sm btn-outline-danger"
        title="Supprimer"
        @click="$emit('delete', produit)"
      >
        <i class="fa-solid fa-trash"></i>
      </button>
    </td>
  </tr>
</template>

<style scoped>
.eco-mono { font-family: 'IBM Plex Mono', monospace; }
</style>