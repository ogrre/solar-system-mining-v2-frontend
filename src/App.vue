<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { ApiError, getBackendVersion, getGame, getSession, login, logout, registerAccount, resendVerification, startGame, type ApiCompany, type ApiGame, type ApiUser } from './lib/api'
import ConnectionStatus from './components/ConnectionStatus.vue'
import SsmButton from './components/SsmButton.vue'
import TextField from './components/TextField.vue'
import './App.css'

type AuthMode = 'register' | 'login'
type ApiState = 'checking' | 'online' | 'offline'

const authMode = ref<AuthMode>('register')
const apiState = ref<ApiState>('checking')
const apiVersion = ref('')
const loading = ref(true)
const busy = ref(false)
const sessionError = ref('')
const notice = ref('')
const session = ref<{ user: ApiUser; company: ApiCompany | null } | null>(null)
const game = ref<ApiGame | null>(null)

const registration = reactive({ name: '', email: '', company_name: '', password: '', password_confirmation: '' })
const credentials = reactive({ email: '', password: '' })

const stage = computed(() => {
  if (loading.value) return 'loading'
  if (!session.value) return 'guest'
  if (!session.value.user.email_verified) return 'verification'
  if (!game.value) return 'ready'
  return 'game'
})

const companyInitials = computed(() => {
  const name = session.value?.company?.name ?? 'SSM'
  return name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
})

function errorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    const firstFieldError = Object.values(error.errors ?? {}).flat()[0]
    return firstFieldError ?? error.message
  }
  return error instanceof Error ? error.message : 'Une erreur inattendue est survenue.'
}

async function refreshSession() {
  const result = await getSession()
  if (!result.authenticated || !result.user) {
    session.value = null
    game.value = null
    return
  }

  session.value = { user: result.user, company: result.company ?? null }
  if (result.user.email_verified) {
    const gameResult = await getGame()
    session.value.company = gameResult.company ?? result.company ?? null
    game.value = gameResult.game
  } else {
    game.value = null
  }
}

async function refreshApi() {
  apiState.value = 'checking'
  try {
    const version = await getBackendVersion()
    apiVersion.value = version.laravel ?? version.version ?? ''
    apiState.value = 'online'
  } catch {
    apiState.value = 'offline'
  }
}

async function submitRegistration() {
  busy.value = true
  sessionError.value = ''
  notice.value = ''
  try {
    await registerAccount(registration)
    await refreshSession()
    notice.value = 'Compte créé. Un lien de confirmation a été envoyé à votre adresse.'
  } catch (error) {
    sessionError.value = errorMessage(error)
  } finally {
    busy.value = false
  }
}

async function submitLogin() {
  busy.value = true
  sessionError.value = ''
  notice.value = ''
  try {
    await login(credentials)
    await refreshSession()
  } catch (error) {
    sessionError.value = errorMessage(error)
  } finally {
    busy.value = false
  }
}

async function sendVerificationAgain() {
  busy.value = true
  sessionError.value = ''
  notice.value = ''
  try {
    await resendVerification()
    notice.value = 'Un nouveau lien de confirmation a été envoyé.'
  } catch (error) {
    sessionError.value = errorMessage(error)
  } finally {
    busy.value = false
  }
}

async function beginGame() {
  busy.value = true
  sessionError.value = ''
  try {
    const result = await startGame()
    game.value = result.game
    notice.value = ''
  } catch (error) {
    sessionError.value = errorMessage(error)
  } finally {
    busy.value = false
  }
}

async function signOut() {
  busy.value = true
  sessionError.value = ''
  try {
    await logout()
    session.value = null
    game.value = null
    notice.value = ''
  } catch (error) {
    sessionError.value = errorMessage(error)
  } finally {
    busy.value = false
  }
}

onMounted(async () => {
  if (new URLSearchParams(window.location.search).has('email_verified')) {
    notice.value = 'Adresse confirmée. Votre entreprise peut maintenant démarrer sa première partie.'
  }
  try {
    await refreshSession()
    apiState.value = 'online'
  } catch {
    apiState.value = 'offline'
  } finally {
    loading.value = false
  }
  await refreshApi()
})
</script>

<template>
  <div v-if="stage !== 'game'" class="entry-shell">
    <header class="entry-topbar">
      <a class="brand" href="/" aria-label="Solar System Mining">
        <span class="brand-mark" aria-hidden="true"><i /><i /><i /></span>
        <span class="brand-name">SOLAR SYSTEM<span>MINING</span></span>
      </a>
      <ConnectionStatus :state="apiState" :version="apiVersion" />
    </header>

    <main class="entry-main">
      <section class="entry-intro">
        <div class="eyebrow"><span class="eyebrow-line" /> SIMULATION ÉCONOMIQUE · ALPHA 0.1</div>
        <h1>Construisez une entreprise<br>au-delà de la Terre.</h1>
        <p>Développez une activité spatiale, choisissez vos missions et faites grandir vos capacités à partir de données et de technologies réelles.</p>
        <div class="intro-rule"><span /> SYSTÈME SOLAIRE · OPÉRATIONS EN ATTENTE</div>
      </section>

      <section v-if="stage === 'loading'" class="entry-card" aria-live="polite">
        <div class="panel-kicker">INITIALISATION</div><h2>Connexion au centre de commande</h2><p class="muted-copy">Récupération de l’état du compte et de la partie.</p>
      </section>

      <section v-else-if="stage === 'guest'" class="entry-card">
        <div class="panel-heading entry-card-heading">
          <div><div class="panel-kicker">{{ authMode === 'register' ? 'NOUVELLE ENTREPRISE' : 'ACCÈS AU CENTRE' }}</div><h2>{{ authMode === 'register' ? 'Créer un compte' : 'Se connecter' }}</h2></div>
          <span class="step-marker">{{ authMode === 'register' ? '01 / 03' : 'ACCÈS' }}</span>
        </div>

        <div v-if="notice" class="notice-banner" role="status">{{ notice }}</div>
        <div v-if="sessionError" class="error-banner" role="alert">{{ sessionError }}</div>
        <div v-if="apiState === 'offline'" class="error-banner" role="status">Le backend ne répond pas. Vous pouvez remplir le formulaire, mais l’envoi sera impossible tant que l’API est hors ligne.</div>

        <form v-if="authMode === 'register'" class="entry-form" @submit.prevent="submitRegistration">
          <TextField id="register-name" v-model="registration.name" label="Nom du dirigeant" autocomplete="name" placeholder="Votre nom" />
          <TextField id="register-email" v-model="registration.email" label="Adresse e-mail" type="email" autocomplete="email" placeholder="vous@exemple.fr" />
          <TextField id="register-company" v-model="registration.company_name" label="Nom de l’entreprise" autocomplete="organization" placeholder="Ex. Asteria Industries" />
          <div class="form-pair">
            <TextField id="register-password" v-model="registration.password" label="Mot de passe" type="password" autocomplete="new-password" hint="8 caractères minimum" />
            <TextField id="register-password-confirmation" v-model="registration.password_confirmation" label="Confirmer le mot de passe" type="password" autocomplete="new-password" />
          </div>
          <SsmButton class="form-submit" variant="primary" type="submit" :disabled="busy || apiState === 'offline'">{{ busy ? 'CRÉATION EN COURS…' : 'CRÉER MON COMPTE' }} <span aria-hidden="true">→</span></SsmButton>
          <p class="form-legal">Un e-mail de confirmation sera envoyé avant de pouvoir démarrer une partie.</p>
        </form>

        <form v-else class="entry-form" @submit.prevent="submitLogin">
          <TextField id="login-email" v-model="credentials.email" label="Adresse e-mail" type="email" autocomplete="email" placeholder="vous@exemple.fr" />
          <TextField id="login-password" v-model="credentials.password" label="Mot de passe" type="password" autocomplete="current-password" />
          <SsmButton class="form-submit" variant="primary" type="submit" :disabled="busy || apiState === 'offline'">{{ busy ? 'CONNEXION…' : 'SE CONNECTER' }} <span aria-hidden="true">→</span></SsmButton>
        </form>

        <div class="auth-switch"><span>{{ authMode === 'register' ? 'Déjà une entreprise ?' : 'Pas encore de compte ?' }}</span><button type="button" @click="authMode = authMode === 'register' ? 'login' : 'register'; sessionError = ''; notice = ''">{{ authMode === 'register' ? 'Se connecter' : 'Créer un compte' }}</button></div>
      </section>

      <section v-else-if="stage === 'verification'" class="entry-card stage-card">
        <div class="panel-kicker">VÉRIFICATION DE COMPTE · 02 / 03</div>
        <div class="stage-icon" aria-hidden="true">✉</div>
        <h2>Confirmez votre adresse e-mail</h2>
        <p class="muted-copy">Un lien de confirmation a été envoyé à <strong>{{ session?.user.email }}</strong>. Il faudra confirmer cette adresse pour lancer votre partie.</p>
        <div v-if="notice" class="notice-banner" role="status">{{ notice }}</div>
        <div v-if="sessionError" class="error-banner" role="alert">{{ sessionError }}</div>
        <SsmButton variant="primary" :disabled="busy" @click="sendVerificationAgain">{{ busy ? 'ENVOI…' : 'RENVOYER LE LIEN' }}</SsmButton>
        <button class="quiet-action" type="button" :disabled="busy" @click="signOut">Se déconnecter</button>
      </section>

      <section v-else-if="stage === 'ready'" class="entry-card stage-card">
        <div class="panel-kicker">ENTREPRISE VALIDÉE · 03 / 03</div>
        <div class="stage-icon company-stage-icon">{{ companyInitials }}</div>
        <h2>{{ session?.company?.name }}</h2>
        <p class="muted-copy">Votre entreprise est prête. Lancez une partie pour initialiser votre campagne dans le système solaire.</p>
        <div v-if="sessionError" class="error-banner" role="alert">{{ sessionError }}</div>
        <SsmButton variant="primary" :disabled="busy" @click="beginGame">{{ busy ? 'INITIALISATION…' : 'LANCER MA PREMIÈRE PARTIE' }} <span aria-hidden="true">→</span></SsmButton>
        <button class="quiet-action" type="button" :disabled="busy" @click="signOut">Se déconnecter</button>
      </section>
    </main>

    <footer class="entry-footer"><span>SSM · ALPHA LOCALE</span><span>Les données de partie sont enregistrées par le backend.</span></footer>
  </div>

  <div v-else class="game-shell">
    <aside class="game-sidebar">
      <a class="brand" href="/" aria-label="Solar System Mining">
        <span class="brand-mark" aria-hidden="true"><i /><i /><i /></span>
        <span class="brand-name">SOLAR SYSTEM<span>MINING</span></span>
      </a>
      <div class="sidebar-caption">CENTRE DE COMMANDE</div>
      <nav class="game-nav" aria-label="Navigation principale">
        <span class="nav-item is-active"><span class="nav-marker">01</span> Vue générale</span>
        <span class="nav-item is-disabled"><span class="nav-marker">02</span> Missions <small>À VENIR</small></span>
        <span class="nav-item is-disabled"><span class="nav-marker">03</span> Contrats <small>À VENIR</small></span>
        <span class="nav-item is-disabled"><span class="nav-marker">04</span> Recherche <small>À VENIR</small></span>
      </nav>
      <div class="sidebar-spacer" />
      <div class="company-card"><div class="company-emblem">{{ companyInitials }}</div><div class="company-copy"><strong>{{ session?.company?.name }}</strong><span>Entreprise enregistrée</span></div></div>
      <div class="sidebar-foot">ALPHA LOCALE <span>0.1</span></div>
    </aside>

    <main class="game-main">
      <header class="game-topbar">
        <div class="breadcrumb"><span>OPÉRATIONS</span><b>/</b> VUE GÉNÉRALE</div>
        <div class="topbar-right"><ConnectionStatus :state="apiState" :version="apiVersion" /><span class="topbar-divider" /><span class="account-email">{{ session?.user.email }}</span><button class="signout-button" type="button" :disabled="busy" @click="signOut">SORTIR</button></div>
      </header>
      <div class="game-content">
        <section class="game-heading"><div><div class="eyebrow"><span class="eyebrow-line" /> CAMPAGNE INITIALISÉE</div><h1>{{ session?.company?.name }}</h1><p class="page-subtitle">Votre entreprise est active dans le système solaire.</p></div><div class="active-chip"><i /> PARTIE ACTIVE</div></section>
        <div v-if="sessionError" class="error-banner" role="alert">{{ sessionError }}</div>
        <section class="launch-panel">
          <div class="launch-orbit" aria-hidden="true"><span class="orbit orbit-one" /><span class="orbit orbit-two" /><span class="orbit-core" /><i class="orbit-point point-one" /><i class="orbit-point point-two" /></div>
          <div class="launch-copy"><div class="panel-kicker">CAMPAGNE #{{ game?.id }}</div><h2>Bienvenue dans votre centre de commande.</h2><p>Votre partie est enregistrée. Les premières missions, contrats et décisions économiques seront ajoutés dans la prochaine étape de l’alpha.</p><div class="launch-meta"><span>ÉTAT DU SERVEUR</span><strong>{{ game?.status === 'active' ? 'OPÉRATIONNEL' : game?.status }}</strong></div></div>
        </section>
        <section class="empty-systems">
          <article class="system-card"><span class="system-number">01</span><div class="panel-kicker">PROCHAINE ÉTAPE</div><h3>Marché des contrats</h3><p>Des contrats de transport et de prospection ouvriront les premières opérations.</p><span class="system-state">EN CONCEPTION</span></article>
          <article class="system-card"><span class="system-number">02</span><div class="panel-kicker">PROCHAINE ÉTAPE</div><h3>Capacités de lancement</h3><p>La sélection des fournisseurs et le lancement des missions formeront la boucle initiale.</p><span class="system-state">EN CONCEPTION</span></article>
          <article class="system-card"><span class="system-number">03</span><div class="panel-kicker">ANCRAGE SCIENTIFIQUE</div><h3>Données du système solaire</h3><p>Les cibles et contraintes de jeu s’appuieront sur des sources astronomiques documentées.</p><span class="system-state">EN PRÉPARATION</span></article>
        </section>
        <footer class="game-footer"><span>SSM · INTERFACE ALPHA</span><span>Identité, entreprise et partie chargées depuis l’API.</span></footer>
      </div>
    </main>
  </div>
</template>
