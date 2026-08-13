<script setup>
import { ref } from 'vue'
import { useAuth } from '../services/auth'

const username = ref('')
const password = ref('')

const { login, authError } = useAuth()

function handleSubmit() {
  login(username.value, password.value)
}
</script>

<template>
  <div class="d-flex vh-100 eco-login d-flex ">
    <!-- Panneau de marque (masqué sur petit écran) -->
    <div class="d-none d-lg-flex flex-column w-50 text-white justify-content-between eco-brand-panel p-5">
      <div>
        <h1 class="eco-brand-title mb-0">eco</h1>
        <h1 class="eco-brand-title eco-accent mb-4">STOCK</h1>
        <p class="eco-tagline mb-0">La logistique du don alimentaire,</p>
        <p class="eco-tagline">avant qu'il ne soit trop tard.</p>
      </div>

      <p class="eco-stamp mb-0">ENTREPÔT #04 — DAKAR, SN</p>
    </div>

    <!-- Panneau de formulaire -->
    <div class="flex-grow-1 d-flex align-items-center justify-content-center eco-form-panel px-3">
      <div style="width: 100%; max-width: 400px">
        <h2 class="eco-title mb-1">Connexion</h2>
        <p class="eco-subtitle mb-4">Accédez à la gestion de stock Eco-Stock</p>

        <form @submit.prevent="handleSubmit">
          <div class="mb-3">
            <label class="form-label eco-label">Nom d'utilisateur</label>
            <input
              v-model="username"
              type="text"
              class="form-control eco-input"
              placeholder="fatou.sagna"
              required
            />
          </div>

          <div class="mb-2">
            <label class="form-label eco-label">Mot de passe</label>
            <input
              v-model="password"
              type="password"
              class="form-control eco-input"
              placeholder="••••••••"
              required
            />
          </div>

          

          <div v-if="authError" class="alert eco-alert py-2 px-3 mb-3 small">
            {{ authError }}
          </div>

          <button type="submit" class="btn btn-success w-100 eco-btn-primary py-2 fw-semibold">
            Se connecter
          </button>
        </form>

        <p class="text-center eco-footnote mt-4 mb-0">
          Connexion sécurisée ·. Token JWT
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>

.eco-brand-panel{
  background: linear-gradient(
    135deg,
    rgba(0, 0, 0, 1),
    rgba(0, 0, 0, 0.35),url('/public/image.png')
  );
  z-index: 1;
  box-shadow: 8px 0 20px rgba(0, 0, 0, 0.35);
  font-family: 'Courier New', Courier, monospace;
}

.eco-brand-title{
  font-size: 96;
  font-family: 'Courier New', Courier, monospace;
  letter-spacing: 10px;
  font-weight: bolder;
}
</style>