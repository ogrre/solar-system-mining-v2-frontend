# Solar System Mining — frontend

Frontend autonome en Vue 3 + TypeScript + Vite. Bun gère les dépendances. Les composants et leurs états de référence sont développés dans Storybook avant de servir à de nouveaux écrans métier.

## Démarrage local

```sh
bun install
cp .env.example .env.local
bun run dev
```

L’application s’ouvre sur `http://localhost:5173` et Storybook sur `http://localhost:6006` :

```sh
bun run storybook
```

Le client utilise `VITE_API_BASE_URL`, défini par défaut à `/api`. Vite relaie ces appels vers `http://127.0.0.1:8000`, ce qui permet de tester l’intégration sans configuration CORS locale. Le backend Laravel Rust doit tourner dans Docker Compose pour que l’état API s’affiche comme connecté.

## Frontend sur Vercel, backend sur Dokploy/VPS

- **Vercel** construit l’application statique avec `bun run build` et sert le répertoire `dist`.
- **Dokploy sur le VPS** construit et exécute l’API Laravel Rust et son worker avec PostgreSQL, Redis et Kafka dans Compose.
- Ajouter `VITE_API_BASE_URL` aux environnements Preview et Production Vercel avec l’adresse HTTPS publique de l’API. Toute variable préfixée `VITE_` est visible par les visiteurs dans le bundle ; ne jamais y placer de secret.
- Le backend doit autoriser l’origine frontend exacte en CORS. Pour les sessions navigateur, choisir des domaines compatibles entre frontend et API ou un proxy same-origin avant de développer l’authentification ; l’adresse technique de production reste à définir.

Importer le dépôt frontend comme projet Vercel avec ce dossier comme racine, la commande `bun install`, la commande de build `bun run build` et la sortie `dist`. Le `vercel.json` inclut le fallback SPA pour les routes profondes. Les changements de variable d’environnement prennent effet au prochain build.

Storybook reste un outil de conception local. Pour publier un catalogue séparé plus tard, le projet Vercel dédié pourra utiliser `bun run build-storybook` et `storybook-static` comme sortie, avec accès limité aux collaborateurs.

## Système d’interface

Les bases sont décrites dans `src/design-system.mdx` et les composants dans `src/components/`. Les stories servent de référence pour les variantes, les états d’erreur et les contrôles des futurs écrans et e-mails transactionnels.
