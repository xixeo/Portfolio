// 홈에 보이는 문구의 기본값. 문구 수정 화면(/admin/home)에서 고친 문구가 있으면 그 문구가 대신 보인다.
// 키는 DB에 저장되는 이름이므로 바꾸면 저장된 문구와 연결이 끊긴다.
// multiline은 줄을 바꿀 수 있는 문구이고, type은 형식을 확인할 입력 칸이다.
const career = (number, title, period, description) => ({
  [`career${number}Title`]: { label: `경력 ${number}단계 이름`, value: title },
  [`career${number}Period`]: { label: `경력 ${number}단계 기간`, value: period },
  [`career${number}Description`]: { label: `경력 ${number}단계 설명`, value: description }
})

export const contentFields = {
  brand: { label: '이름', value: 'YISEO' },
  heroTitle: { label: '큰 제목', value: 'I design.\nI build.\nI connect.' },
  heroIntro: { label: '소개', value: '화면을 디자인하는 일에서 시작해 퍼블리싱과 프론트엔드를 거쳐, 지금은 서버와 배포까지 맡는 개발자입니다.' },
  heroLink: { label: '프로젝트로 가는 버튼', value: '프로젝트 보기' },
  heroRole: { label: '직무 한 줄', value: 'Design-sensitive full-stack developer' },
  journeyTitle: { label: '경력 소개 제목', value: '경계를 넘어,\n가능성을 넓히다.', multiline: true },
  journeyBody: {
    label: '경력 소개 본문',
    value:
      '2025년 2월부터 쇼우테크 기업부설연구소 전임연구원으로 일하며, 프론트엔드를 중심으로 풀스택 개발을 합니다.\n' +
      '주로 쓰는 기술은 Vue 3, TypeScript, SCSS, Java, Spring Boot, Python, Figma입니다.'
  },
  ...career(1, 'Designer', '2020 ~', '웹과 앱의 UI를 Figma로 설계했습니다. 관제 화면, 사내 앱, XR 콘텐츠까지 다뤘습니다.'),
  ...career(2, 'Publisher', '2020 ~', '직접 디자인한 화면을 HTML, SCSS, Vue로 옮기며 반응형 구현을 익혔습니다.'),
  ...career(3, 'Frontend', '2022 ~', '안전, ESG, 에너지 분야 업무 시스템의 화면을 Vue와 Vuetify로 개발했습니다.'),
  ...career(4, 'Full-stack', '2024 ~', 'Spring Boot로 API와 인증을 만들고, 홈페이지 한 곳을 기획부터 배포까지 혼자 맡았습니다.'),
  projectsTitle: { label: '프로젝트 제목', value: '프로젝트로 증명하는 확장의 과정.', multiline: true },
  contactTitle: { label: '연락처 제목', value: '좋은 아이디어를\n함께 현실로.', multiline: true },
  email: { label: '이메일', value: 'rud3419@naver.com', type: 'email' },
  github: { label: 'GitHub 주소', value: 'https://github.com/xixeo', type: 'url' },
  copyright: { label: '저작권 표기', value: '© 2026 YISEO BAEK' }
}

export const defaultContent = Object.fromEntries(
  Object.entries(contentFields).map(([name, { value }]) => [name, value])
)
