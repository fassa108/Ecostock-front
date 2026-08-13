<script setup>
import { computed } from 'vue'

const props = defineProps({
  activeRoute: {
    type: String,
    default: 'produits',
  },
  userName: {
    type: String,
    default: 'Utilisateur',
  },
})

const emit = defineEmits(['navigate', 'logout'])

const navItems = [
  { key: 'produits', label: 'Produits' },
  { key: 'entrepots', label: 'Entrepôts' },
]

const userInitials = computed(() =>
  props.userName
    .split(' ')
    .map((part) => part.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('')
)

function handleNavClick(key) {
  emit('navigate', key)
}

function handleLogout() {
  emit('logout')
}
</script>

<template>
  <aside class="d-flex flex-column justify-content-between vh-100 text-dark eco-sidebar">
    <!-- Brand -->
    <div class="eco-sidebar__brand">
      <div class="d-flex align-items-center gap-2 px-3">
        <div class="eco-sidebar__logo">ES</div>
        <div class="d-flex flex-column lh-1">
          <span class="eco-sidebar__brand-name">Eco Stock</span>
          <span class="eco-sidebar__brand-tagline">Gestion de stock</span>
        </div>
      </div>
    </div>

    <!-- Nav -->
    <nav class="eco-sidebar__nav flex-grow-1">
      <button
        v-for="item in navItems"
        :key="item.key"
        type="button"
        class="eco-sidebar__link"
        :class="{ 'eco-sidebar__link--active': item.key === activeRoute }"
        @click="handleNavClick(item.key)"
      >
        <span class="eco-sidebar__icon">
          <i v-if="item.key === 'produits'" class="fa-solid fa-box"></i>
          <i v-else class="fa-solid fa-warehouse"></i>
        </span>
        <span class="eco-sidebar__label">{{ item.label }}</span>
      </button>
    </nav>

    <!-- Footer -->
    <div class="eco-sidebar__footer">
      <div class="d-flex align-items-center gap-2 mb-3">
        <div class="eco-sidebar__avatar">{{ userInitials }}</div>
        <span class="eco-sidebar__user-name text-truncate">{{ userName }}</span>
      </div>
      <button type="button" class="eco-sidebar__logout" @click="handleLogout">
        <i class="fa-solid fa-right-from-bracket"></i>
        Déconnexion
      </button>
    </div>
  </aside>
</template>

<style scoped>
.eco-sidebar {
  width: 220px;
  /* background-color: #fff;
  border-right: 1px solid #2a3532; */
  /* color: #f1f3ec; */
  font-family: 'IBM Plex Sans', 'Segoe UI', sans-serif;
}

/* --- Brand --- */
.eco-sidebar__brand {
  height: 72px;
  display: flex;
  align-items: center;
  /* border-bottom: 1px solid #2a3532; */
}

.eco-sidebar__logo {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background-color: #7fb069;
  /* color: #12181a; */
  font-family: 'Barlow Condensed', 'Arial Narrow', sans-serif;
  font-weight: 700;
  font-size: 14px;
  flex-shrink: 0;
}

.eco-sidebar__brand-name {
  font-family: 'Barlow Condensed', 'Arial Narrow', sans-serif;
  font-weight: 700;
  font-size: 16px;
  letter-spacing: 0.01em;
  /* color: #f1f3ec; */
}

.eco-sidebar__brand-tagline {
  font-size: 10.5px;
  /* color: #6e7a73; */
  letter-spacing: 0.03em;
  text-transform: uppercase;
  margin-top: 2px;
}

/* --- Nav --- */
.eco-sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 20px 12px;
}

.eco-sidebar__link {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 40px;
  padding: 0 12px;
  border: none;
  border-left: 3px solid transparent;
  border-radius: 0 8px 8px 0;
  background-color: transparent;
  /* color: #a9b5ac; */
  font-size: 14px;
  text-align: left;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.eco-sidebar__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  flex-shrink: 0;
  opacity: 0.85;
  font-size: 15px;
}

.eco-sidebar__link:hover {
  background-color: rgba(127, 176, 105, 0.06);
  /* color: #f1f3ec; */
}

.eco-sidebar__link--active {
  border-left-color: #7fb069;
  background-color: rgba(127, 176, 105, 0.09);
  /* color: #f1f3ec; */
  font-weight: 600;
}

.eco-sidebar__link--active .eco-sidebar__icon {
  color: #7fb069;
  opacity: 1;
}

/* --- Footer --- */
.eco-sidebar__footer {
  padding: 16px 20px 24px;
  /* border-top: 1px solid #2a3532; */
}

.eco-sidebar__avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #283330;
  color: #f1f3ec;
  font-size: 12px;
  flex-shrink: 0;
}

.eco-sidebar__user-name {
  font-size: 13px;
  /* color: #a9b5ac; */
}

.eco-sidebar__logout {
  display: flex;
  align-items: center;
  gap: 6px;
  background: transparent;
  border: none;
  padding: 0;
  font-size: 13px;
  color: #6e7a73;
  cursor: pointer;
  transition: color 0.15s ease;
}

.eco-sidebar__logout:hover {
  color: #c1584a;
}
</style>