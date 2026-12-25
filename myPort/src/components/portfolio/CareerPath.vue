<script setup>
const careers = [
  { number: '01', title: 'Designer', description: '브랜드와 사용자의 시선을 이해하고, 시각적 언어로 경험을 설계했습니다.' },
  { number: '02', title: 'Publisher', description: '디자인을 브라우저 위에 정교하게 구현하며 접근성과 반응형을 익혔습니다.' },
  { number: '03', title: 'Frontend', description: '컴포넌트와 상태를 설계해 더 빠르고 일관된 사용자 경험을 만들었습니다.' },
  { number: '04', title: 'Full-stack', description: 'API와 데이터베이스까지 연결하며 서비스 전체를 바라보게 되었습니다.' }
]
</script>
<template><ol class="career-path"><li v-for="career in careers" :key="career.number"><span class="career-path__number">{{ career.number }}</span><div class="career-path__icon">✦</div><div><h3>{{ career.title }}</h3><p>{{ career.description }}</p></div></li></ol></template>
