<script setup lang="ts">
type Ping = { message: string; date: string }

const logs = ref<{ message: string; date: string; ok: boolean }[]>([])
const nextIn = ref(60)
let pollTimer: ReturnType<typeof setInterval> | undefined
let countdownTimer: ReturnType<typeof setInterval> | undefined

const formatDate = (iso: string) =>
  new Date(iso).toLocaleString('tr-TR', { dateStyle: 'medium', timeStyle: 'medium' })

async function ping() {
  nextIn.value = 60
  try {
    const res = await $fetch<Ping>('/api/ping')
    logs.value.unshift({ ...res, ok: true })
  } catch (e) {
    logs.value.unshift({ message: 'Hata', date: new Date().toISOString(), ok: false })
  }
}

onMounted(() => {
  ping()
  pollTimer = setInterval(ping, 60_000)
  countdownTimer = setInterval(() => {
    if (nextIn.value > 0) nextIn.value--
  }, 1000)
})

onBeforeUnmount(() => {
  clearInterval(pollTimer)
  clearInterval(countdownTimer)
})
</script>

<template>
  <main class="container">
    <h1>Nuxt Ping Test</h1>
    <p class="sub">Backend'e dakikada 1 istek atılıyor. Sonraki istek: <b>{{ nextIn }} sn</b></p>
    <button @click="ping">Şimdi istek at</button>

    <ul class="logs">
      <li v-for="(log, i) in logs" :key="i" :class="{ error: !log.ok }">
        <span class="msg">{{ log.ok ? '✅' : '❌' }} {{ log.message }}</span>
        <span class="date">{{ formatDate(log.date) }}</span>
      </li>
    </ul>
    <p v-if="!logs.length" class="sub">Henüz istek yok…</p>
  </main>
</template>

<style>
body { margin: 0; font-family: system-ui, sans-serif; background: #f4f5f7; color: #222; }
.container { max-width: 560px; margin: 48px auto; padding: 24px; background: #fff; border-radius: 12px; box-shadow: 0 2px 12px rgba(0,0,0,.06); }
h1 { margin-top: 0; }
.sub { color: #666; }
button { padding: 8px 16px; border: 0; border-radius: 8px; background: #00dc82; color: #fff; font-weight: 600; cursor: pointer; }
.logs { list-style: none; padding: 0; margin-top: 20px; }
.logs li { display: flex; justify-content: space-between; padding: 10px 12px; border-bottom: 1px solid #eee; }
.logs li.error { color: #c0392b; }
.date { color: #888; font-variant-numeric: tabular-nums; }
</style>
