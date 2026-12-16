<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { getBackendVersion } from './lib/api'
import ConnectionStatus from './components/ConnectionStatus.vue'
import MetricCard from './components/MetricCard.vue'
import SsmButton from './components/SsmButton.vue'
import './App.css'

const navigation = [
  { label: 'Vue générale', marker: '01' },
  { label: 'Missions', marker: '02', count: '03' },
  { label: 'Contrats', marker: '03' },
  { label: 'Recherche', marker: '04', count: '02' },
  { label: 'Industrie', marker: '05' },
  { label: 'Journal', marker: '06' },
]
const contracts = [
  { client: 'Consortium lunaire', task: 'Cartographie polaire', destination: 'Lune · orbite basse', reward: '420 000 cr', due: '12 j' },
  { client: 'Réseau de relais', task: 'Déploiement de balise', destination: 'Terre · orbite moyenne', reward: '185 000 cr', due: '18 j' },
  { client: 'Institut Kepler', task: 'Retour de données spectrales', destination: 'Lune · région sud', reward: '96 000 cr', due: '24 j' },
]
const events = [
  { time: '09:42', kind: 'success', text: 'Sonde Aster-01 — injection orbitale confirmée' },
  { time: '08:16', kind: 'neutral', text: 'Contrat accepté — cartographie polaire' },
  { time: 'Hier', kind: 'warning', text: 'Maintenance prévue — relais terrestre' },
]
type ApiState = 'checking' | 'online' | 'offline'
const apiState = ref<ApiState>('checking')
const apiVersion = ref('')
const activePage = ref('Vue générale')
const isOverview = computed(() => activePage.value === 'Vue générale')
let controller: AbortController | undefined

async function refreshApi() {
  controller?.abort()
  controller = new AbortController()
  apiState.value = 'checking'
  try {
    const data = await getBackendVersion(controller.signal)
    apiVersion.value = data.laravel ?? data.version ?? ''
    apiState.value = 'online'
  } catch {
    if (!controller.signal.aborted) apiState.value = 'offline'
  }
}

onMounted(refreshApi)
onUnmounted(() => controller?.abort())
</script>

<template>
  <div class="app-shell">
    <aside class="sidebar">
      <a class="brand" href="#overview" aria-label="Solar System Mining, accueil">
        <span class="brand-mark" aria-hidden="true"><i /><i /><i /></span>
        <span class="brand-name">SOLAR SYSTEM<span>MINING</span></span>
      </a>
      <div class="sidebar-caption">CENTRE DE COMMANDE</div>
      <nav class="main-nav" aria-label="Navigation principale">
        <button v-for="item in navigation" :key="item.label" class="nav-item" :class="{ 'is-active': activePage === item.label }" type="button" @click="activePage = item.label">
          <span class="nav-marker">{{ item.marker }}</span><span>{{ item.label }}</span><span v-if="item.count" class="nav-count">{{ item.count }}</span>
        </button>
      </nav>
      <div class="sidebar-spacer" />
      <div class="company-card"><div class="company-emblem">SM</div><div class="company-copy"><strong>Nouvelle société</strong><span>Profil de départ à définir</span></div><span class="company-menu" aria-hidden="true">···</span></div>
      <div class="sidebar-foot">ALPHA LOCALE <span>0.1</span></div>
    </aside>

    <main class="main-area">
      <header class="topbar">
        <div class="breadcrumb"><span>OPÉRATIONS</span><b>/</b>{{ activePage.toUpperCase() }}</div>
        <div class="topbar-right">
          <button class="connection-control" type="button" aria-label="Vérifier la connexion à l’API" @click="refreshApi"><ConnectionStatus :state="apiState" :version="apiVersion" /></button>
          <span class="topbar-divider" /><span class="cycle-label">CYCLE <strong>001</strong></span><button class="avatar" type="button" aria-label="Profil de la société">SM</button>
        </div>
      </header>

      <div class="page-content">
        <section class="page-heading">
          <div><div class="eyebrow"><span class="eyebrow-line" /> TABLEAU DE BORD <span class="demo-tag">DONNÉES FICTIVES</span></div><h1>{{ activePage }}</h1><p class="page-subtitle">Vue synthétique de votre activité et des opérations en cours.</p></div>
          <button class="text-button" type="button" @click="refreshApi"><span aria-hidden="true">↻</span> Actualisé à l’instant</button>
        </section>

        <template v-if="isOverview">
          <section class="metric-grid" aria-label="Indicateurs de la société">
            <MetricCard label="TRÉSORERIE" value="2 480 000" unit="CR" detail="+ 185 000 cr" note="ce cycle" icon="¤" tone="positive" />
            <MetricCard label="MISSIONS ACTIVES" value="03" unit="/ 05" detail="2 en transit" note="1 en préparation" icon="⌁" />
            <MetricCard label="RÉPUTATION" value="12.8" unit="PTS" detail="Opérateur émergent" note="↗" icon="◇" />
            <MetricCard label="RECHERCHE" value="02" unit="PROJETS" detail="Prochain résultat" note="dans 4 j" icon="⌬" tone="accent" />
          </section>

          <section class="content-grid">
            <article class="panel contracts-panel">
              <div class="panel-heading"><div><div class="panel-kicker">MARCHÉ</div><h2>Contrats disponibles</h2></div><button class="panel-link" type="button" @click="activePage = 'Contrats'">TOUS LES CONTRATS <span>→</span></button></div>
              <div class="table-wrap"><table><thead><tr><th>CLIENT / MISSION</th><th>DESTINATION</th><th>RÉCOMPENSE</th><th>DÉLAI</th><th /></tr></thead><tbody>
                <tr v-for="(contract, index) in contracts" :key="contract.task"><td><span class="contract-client">{{ contract.client }}</span><span class="contract-task">{{ contract.task }}</span></td><td class="muted-cell">{{ contract.destination }}</td><td class="reward-cell">{{ contract.reward }}</td><td class="muted-cell">{{ contract.due }}</td><td><button class="row-action" type="button">{{ index === 0 ? 'ÉTUDIER' : 'OUVRIR' }}</button></td></tr>
              </tbody></table></div><div class="panel-footnote"><span class="footnote-dot" /> Offre limitée · renouvellement dans 2 cycles</div>
            </article>
            <article class="panel mission-panel">
              <div class="panel-heading"><div><div class="panel-kicker">SUIVI DE VOL</div><h2>Mission prioritaire</h2></div><span class="live-label"><i /> EN COURS</span></div>
              <div class="mission-route"><div class="route-node"><span class="planet earth" /><span>TERRE</span><small>LEO · 400 km</small></div><div class="route-line"><span class="route-ship">◆</span><span class="route-progress" /></div><div class="route-node destination"><span class="planet moon" /><span>LUNE</span><small>PÔLE SUD</small></div></div>
              <div class="mission-name"><strong>Aster-01 · Prospection</strong><span>ROBOTIQUE / CLASSE A</span></div><div class="progress-meta"><span>TRANSIT VERS ORBITE LUNAIRE</span><span>68%</span></div><div class="progress-track"><span style="width: 68%" /></div><div class="mission-bottom"><span>ARRIVÉE ESTIMÉE</span><strong>2 j 14 h</strong><button class="icon-button" type="button" aria-label="Détails mission">↗</button></div>
            </article>
            <article class="panel activity-panel"><div class="panel-heading"><div><div class="panel-kicker">FLUX SYSTÈME</div><h2>Journal d’activité</h2></div><button class="panel-link" type="button" @click="activePage = 'Journal'">JOURNAL COMPLET <span>→</span></button></div><div class="event-list"><div v-for="event in events" :key="event.time + event.text" class="event-row"><span class="event-marker" :class="event.kind" /><span class="event-time">{{ event.time }}</span><span class="event-text">{{ event.text }}</span><span class="event-arrow">›</span></div></div></article>
            <article class="panel research-panel"><div class="panel-heading"><div><div class="panel-kicker">DÉVELOPPEMENT</div><h2>Recherche en cours</h2></div><span class="research-symbol">⌬</span></div><div class="research-item"><div class="research-top"><strong>Cartographie spectrale</strong><span>72%</span></div><div class="progress-track"><span style="width: 72%" /></div><div class="research-meta"><span>EXPLORATION &amp; PROSPECTION</span><span>4 J RESTANTS</span></div></div><div class="research-item"><div class="research-top"><strong>Réseau de communication autonome</strong><span>31%</span></div><div class="progress-track muted-track"><span style="width: 31%" /></div><div class="research-meta"><span>SYSTÈMES NUMÉRIQUES</span><span>11 J RESTANTS</span></div></div></article>
          </section>
        </template>
        <section v-else class="empty-panel"><div class="empty-mark">{{ navigation.find((item) => item.label === activePage)?.marker }}</div><div class="panel-kicker">MODULE EN PRÉPARATION</div><h2>{{ activePage }}</h2><p>Cette vue sera reliée aux règles de jeu et aux données du backend pendant la conception de l’alpha.</p><SsmButton @click="activePage = 'Vue générale'">← Revenir au tableau de bord</SsmButton></section>
        <footer class="page-footer"><span>SSM · INTERFACE DE CONCEPTION</span><span>Les indicateurs affichés sont des données de démonstration.</span></footer>
      </div>
    </main>
  </div>
</template>
