# EcoStock - Frontend Vue.js

Un gestionnaire d'inventaire léger et moderne développé avec Vue.js et Vite. Ce projet fournit une interface pour gérer les produits et les entrepôts, avec une architecture claire et des services modulaires pour appeler une API backend.
---

## Aperçu

EcoStock est la partie frontend d'une application de gestion de stock. Elle fournit des vues pour :

- Visualiser les KPI et le tableau de bord.
- Gérer les produits (liste, création, édition).
- Gérer les entrepôts (liste, détail, formulaire).

L'application est construite avec Vue 3 (composition API), Vite pour le bundling, et une couche de services JS pour communiquer avec l'API backend.

## Fonctionnalités

- Tableau de bord avec indicateurs clés.
- Authentification basique (flux prévu via `src/services/auth.js`).
- CRUD pour les produits et entrepôts via `src/services/product.js` et `src/services/warehouse.js`.
- Components réutilisables pour UI (cartes, formulaires, dialogues de confirmation).

## Stack technique

- Framework : Vue 3
- Bundler : Vite
- Langage : JavaScript (ES modules)
- Styling : CSS dans `src/assets`

## Prérequis

- Node.js (>= 16 recommandé)
- npm ou yarn

## Installation

1. Cloner le dépôt.
2. Installer les dépendances :

```bash
npm install
# ou
yarn install
```

## Lancement en développement

Lancer le serveur de développement (Vite) :

```bash
npm run dev
# ou
yarn dev
```

Ouvrir ensuite http://localhost:5173 (ou l'URL indiquée par Vite).

## Construction pour production

```bash
npm run build
# ou
yarn build

# pour prévisualiser le build
npm run preview
```

## Structure du projet

Arborescence principale (sélection) :

- `index.html` : point d'entrée HTML.
- `src/main.js` : bootstrap de l'application.
- `src/App.vue` : composant racine.
- `src/router/index.js` : définition des routes.
- `src/pages/` : vues de haut niveau (`Dashboard.vue`, `ProductView.vue`, `WarehouseView.vue`, `LoginView.vue`).
- `src/components/` : composants réutilisables organisés par domaine (`product`, `warehouse`, `layout`, `ui`).
- `src/services/` : wrappers pour les appels API (`api.js`, `auth.js`, `product.js`, `warehouse.js`).

Exemples de fichiers importants :

- `src/services/api.js` : configuration de l'instance fetch/axios.
- `src/services/auth.js` : gestion de l'authentification et tokens.
- `src/router/index.js` : protéger les routes si nécessaire.


## Bonnes pratiques & conventions

- Respecter la séparation `services` (API) / `components` (UI).
- Utiliser des composants petits et réutilisables.
- Placer le CSS global dans `src/assets` et préférer des classes utilitaires pour la composition.
 
## Développeur

- **Nom :** Ndeye Fassa Samb
---

