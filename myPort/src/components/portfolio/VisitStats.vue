<script setup>
import { computed, onMounted, ref, shallowRef } from 'vue'
import { fetchVisitStats } from '@/services/visits'
import { projectStore, loadProjects } from '@/services/projects'

const ranges = [
  { label: '7일', days: 7, step: 1 },
  { label: '30일', days: 30, step: 1 },
  { label: '12주', days: 84, step: 7 },
  { label: '전체' }
]
const range = shallowRef(ranges[1])
const stats = ref(null)
const shown = ref(null) // 지금 화면의 통계를 불러온 기간과 오늘 날짜
const busy = ref(false)
const error = ref('')

// 날짜는 DB와 같이 한국 시간으로 센다.
const koreanToday = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' })
const addDays = (day, count) => {
  const date = new Date(`${day}T00:00:00Z`)
  date.setUTCDate(date.getUTCDate() + count)
  return date.toISOString().slice(0, 10)
}

let latest = 0
async function load(next = range.value) {
  const turn = ++latest
  range.value = next
  busy.value = true
  error.value = ''
  const today = koreanToday()
  try {
    const loaded = await fetchVisitStats(next.days ? addDays(today, 1 - next.days) : null)
    if (turn !== latest) return
    stats.value = loaded
    shown.value = { ...next, today }
  } catch (cause) {
    if (turn === latest) error.value = cause.message
  } finally {
    if (turn === latest) busy.value = false
  }
}

const number = (value) => value.toLocaleString('ko-KR')
const shortDay = (day) => `${Number(day.slice(5, 7))}.${Number(day.slice(8))}`
const sum = (rows, name) => rows.reduce((total, row) => total + row[name], 0)

const totals = computed(() => ({
  visits: sum(stats.value.days, 'visits'),
  views: sum(stats.value.days, 'views'),
  today: sum(stats.value.days.filter(({ day }) => day === shown.value.today), 'visits')
}))

// 방문이 없던 날도 빈자리로 보이게 기간 전체를 채운다.
const bars = computed(() => {
  const { days: count, step, today } = shown.value
  const { days } = stats.value
  const bar = (label, rows) => ({ label, visits: sum(rows, 'visits'), views: sum(rows, 'views') })
  if (count) {
    return Array.from({ length: count / step }, (_, index) => {
      const start = addDays(today, 1 - count + index * step)
      const end = addDays(start, step - 1)
      return bar(step === 1 ? shortDay(start) : `${shortDay(start)}~${shortDay(end)}`, days.filter(({ day }) => day >= start && day <= end))
    })
  }
  const list = []
  for (let month = (days[0]?.day ?? today).slice(0, 7); month <= today.slice(0, 7); month = addDays(`${month}-01`, 31).slice(0, 7)) {
    list.push(bar(month.replace('-', '.'), days.filter(({ day }) => day.startsWith(month))))
  }
  return list
})

// 세로축 끝값은 1, 2, 5 단위로 올림한다.
const top = computed(() => {
  const most = Math.max(2, ...bars.value.map(({ visits }) => visits))
  const unit = 10 ** Math.floor(Math.log10(most))
  return [1, 2, 4, 10].find((times) => times * unit >= most) * unit
})

const pageName = (path) => {
  if (path === '/') return '홈'
  return projectStore.list.find(({ slug }) => path === `/projects/${slug}`)?.title ?? path
}

onMounted(() => {
  loadProjects() // 주소 대신 프로젝트 이름을 보여주기 위해 불러온다.
  load()
})
</script>

<template>
  <section class="visit-stats" aria-labelledby="visit-stats-title">
    <div class="visit-stats__head">
      <h2 id="visit-stats-title">방문 통계</h2>
      <div class="visit-stats__ranges" role="group" aria-label="기간">
        <button v-for="item in ranges" :key="item.label" type="button" :aria-pressed="item === range" @click="load(item)">{{ item.label }}</button>
      </div>
    </div>
    <p v-if="error" role="alert">방문 통계를 불러오지 못했습니다. {{ error }} <button type="button" @click="load()">다시 불러오기</button></p>
    <p v-if="!stats && !error" role="status">방문 통계를 불러오는 중입니다.</p>
    <div v-if="stats" class="visit-stats__body" :class="{ 'is-busy': busy }" :aria-busy="busy">
      <dl class="visit-stats__totals">
        <div><dt>방문</dt><dd>{{ number(totals.visits) }}</dd></div>
        <div><dt>화면 조회</dt><dd>{{ number(totals.views) }}</dd></div>
        <div><dt>오늘 방문</dt><dd>{{ number(totals.today) }}</dd></div>
      </dl>

      <h3>{{ shown.step === 1 ? '날짜별' : shown.step ? '주별' : '월별' }} 방문</h3>
      <div class="visit-chart">
        <div class="visit-chart__axis" aria-hidden="true"><span>{{ number(top) }}</span><span>{{ number(top / 2) }}</span><span>0</span></div>
        <ol class="visit-chart__plot">
          <li v-for="(bar, index) in bars" :key="bar.label" tabindex="0" :class="{ 'is-late': index >= bars.length / 2 }" :aria-label="`${bar.label} 방문 ${number(bar.visits)}, 조회 ${number(bar.views)}`">
            <span class="visit-chart__bar" :style="{ height: `${(bar.visits / top) * 100}%` }" />
            <span class="visit-chart__tip" aria-hidden="true"><strong>방문 {{ number(bar.visits) }}</strong>조회 {{ number(bar.views) }}<br />{{ bar.label }}</span>
          </li>
        </ol>
        <div class="visit-chart__dates" aria-hidden="true"><span>{{ bars[0].label }}</span><span v-if="bars.length > 1">{{ bars.at(-1).label }}</span></div>
      </div>

      <div class="visit-stats__tables">
        <table>
          <caption>많이 본 화면</caption>
          <thead><tr><th scope="col">화면</th><th scope="col">조회</th></tr></thead>
          <tbody>
            <tr v-for="row in stats.pages" :key="row.path"><td>{{ pageName(row.path) }}</td><td>{{ number(row.views) }}</td></tr>
            <tr v-if="!stats.pages.length"><td colspan="2">아직 기록이 없습니다.</td></tr>
          </tbody>
        </table>
        <table>
          <caption>들어온 경로</caption>
          <thead><tr><th scope="col">사이트</th><th scope="col">방문</th></tr></thead>
          <tbody>
            <tr v-for="row in stats.referrers" :key="row.referrer"><td>{{ row.referrer || '직접 방문 또는 알 수 없음' }}</td><td>{{ number(row.visits) }}</td></tr>
            <tr v-if="!stats.referrers.length"><td colspan="2">아직 기록이 없습니다.</td></tr>
          </tbody>
        </table>
      </div>
      <p class="visit-stats__note">같은 탭에서 여러 화면을 봐도 방문은 한 번으로 셉니다. 관리자로 로그인한 동안은 세지 않습니다.</p>
    </div>
  </section>
</template>
