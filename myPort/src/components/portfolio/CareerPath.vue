<script setup>
const careers = [
  { title: 'Designer', period: '2020 ~', description: '웹과 앱의 UI를 Figma로 설계했습니다. 관제 화면, 사내 앱, XR 콘텐츠까지 다뤘습니다.' },
  { title: 'Publisher', period: '2020 ~', description: '직접 디자인한 화면을 HTML, SCSS, Vue로 옮기며 반응형 구현을 익혔습니다.' },
  { title: 'Frontend', period: '2022 ~', description: '안전, ESG, 에너지 분야 업무 시스템의 화면을 Vue와 Vuetify로 개발했습니다.' },
  { title: 'Full-stack', period: '2024 ~', description: 'Spring Boot로 API와 인증을 만들고, 홈페이지 한 곳을 기획부터 배포까지 혼자 맡았습니다.' }
]
</script>

<template>
  <ol class="career-path">
    <li v-for="career in careers" :key="career.title">
      <div>
        <h3>{{ career.title }}</h3>
        <p>{{ career.period }}</p>
      </div>
      <p>{{ career.description }}</p>
    </li>
  </ol>
</template>
