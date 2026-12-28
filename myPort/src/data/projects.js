import associationImage from '@/assets/images/projects/association-website.webp'
import archiveImage from '@/assets/images/projects/audiovisual-archive.webp'
import attendanceImage from '@/assets/images/projects/attendance-web-app.webp'
import callTaxiImage from '@/assets/images/projects/call-taxi-app.webp'
import castingImage from '@/assets/images/projects/casting-company-website.webp'
import disasterImage from '@/assets/images/projects/disaster-supplies.webp'
import energyBrokerImage from '@/assets/images/projects/energy-broker.webp'
import energyImage from '@/assets/images/projects/my-energy-charge.webp'
import esgImage from '@/assets/images/projects/smart-esg.webp'
import femsImage from '@/assets/images/projects/ifems.webp'
import heatPumpImage from '@/assets/images/projects/heat-pump-app.webp'
import ibmsImage from '@/assets/images/projects/ibms.webp'
import iotImage from '@/assets/images/projects/iot-monitoring.webp'
import locationImage from '@/assets/images/projects/location-service.webp'
import mesImage from '@/assets/images/projects/mes-pop.webp'
import mytripImage from '@/assets/images/projects/mytrip.webp'
import ocrImage from '@/assets/images/projects/ocr-pdf-converter.webp'
import recordsImage from '@/assets/images/projects/records-management.webp'
import robotImage from '@/assets/images/projects/robot-management.webp'
import safetyImage from '@/assets/images/projects/safety-environment.webp'
import safewizImage from '@/assets/images/projects/safewiz.webp'
import shipImage from '@/assets/images/projects/smart-ship.webp'
import smartContractImage from '@/assets/images/projects/smart-contract.webp'
import suppliesImage from '@/assets/images/projects/supplies-management.webp'
import temperatureImage from '@/assets/images/projects/temperature-monitoring.webp'
import tokenBankImage from '@/assets/images/projects/token-bank.webp'
import xrImage from '@/assets/images/projects/xr-education.webp'

const lead = (...labels) => labels.map((label) => ({ label, level: 'lead' }))
const participate = (...labels) => labels.map((label) => ({ label, level: 'participate' }))

// 고객사 이름은 글과 이미지 모두에서 가린다. (예: ○○군청)
// details의 제목은 관리자 화면(PortfolioAdmin.vue)의 입력 항목과 같아야 한다.
const featured = [
  {
    slug: 'audiovisual-archive',
    title: '시청각 기록물 아카이브 재구축',
    type: '회사 프로젝트',
    summary: '문서가 거의 남지 않은 시스템을 분석하고, 포털과 관리자 화면을 새로 만들고 있습니다.',
    year: '2026',
    duration: '2026.04 ~ 진행 중',
    image: archiveImage,
    stack: ['Vue 3', 'TypeScript', 'Vite', 'Pinia', 'KRDS', 'ECharts', 'Spring Boot'],
    contributions: [...lead('Publishing', 'Frontend'), ...participate('Backend')],
    details: {
      '배경과 문제': '처음 개발한 인력이 없어 구조를 아는 사람이 없었습니다. 기능과 데이터부터 조사해 무엇을 다시 만들지 정했습니다.',
      '설계와 구현':
        '포털의 검색과 상세 화면, 관리자의 대시보드, 통계, 권한 관리 화면을 만들었습니다. 포털과 관리자는 별도 앱으로 나누고, 양쪽에 중복된 코드는 공통 모듈로 합쳤습니다.\n\n' +
        '표, 검색, 확인 창을 공통 컴포넌트로 정리했습니다. PDF, 이미지, 음성, 영상을 브라우저에서 바로 보는 뷰어와 엑셀 일괄 등록도 만들었습니다. 화면에 필요한 API와 정기 작업 일부는 백엔드에서 직접 구현했습니다.',
      '결과와 회고':
        '조회가 겹치면 늦게 온 응답이 화면을 덮는 문제가 있었습니다. 마지막 요청만 반영하도록 고쳤습니다.\n\n' +
        '검색 자동완성과 뷰어는 키보드만으로도 쓸 수 있습니다. 엑셀 수식 삽입 공격도 막았습니다.'
    }
  },
  {
    slug: 'ocr-pdf-converter',
    title: 'OCR PDF Converter',
    type: '회사 프로젝트',
    summary: '스캔한 문서를 검색 가능한 PDF로 바꾸고, 문서 종류별로 분류하고 묶는 솔루션입니다.',
    year: '2026',
    duration: '1.0 2025.02 ~ 2025.07, 2.0 2026.10 ~ 2026.12',
    image: ocrImage,
    stack: ['Java 17', 'Spring Boot', 'Vue', 'Python', 'Flask', 'PaddleOCR (1.0)', 'Tesseract (2.0)', 'PostgreSQL'],
    contributions: lead('Frontend', 'Backend'),
    details: {
      '배경과 문제': '스캔한 문서는 글자를 검색할 수 없고, 여러 문서가 한 묶음으로 섞여 있어 사람이 하나씩 나누고 분류해야 했습니다.',
      '설계와 구현':
        '1.0은 Spring Boot와 Flask를 연결해 여러 파일을 한꺼번에 변환했습니다. 작업이 끊겨도 이어서 변환할 수 있습니다.\n\n' +
        '2.0은 Tesseract 기반으로 새로 만들었습니다. 한국어 인식 모델을 추가로 학습하고, 학습부터 채점과 채택 판정까지 자동화했습니다. 줄 수정, 병합, 실행취소가 되는 검수 화면과 작업 배분, 반려, 대시보드도 만들었습니다.',
      '결과와 회고':
        '1.0은 이미지 2,921장으로 안정성을 시험했습니다.\n\n' +
        '2.0에서는 표의 선을 지울 때 제목 글자까지 사라지는 문제가 있었습니다. 글자 높이를 기준으로 선을 판정하도록 바꿔 해결했습니다.'
    }
  },
  {
    slug: 'attendance-web-app',
    title: '현장 출퇴근 모바일 웹앱',
    type: '회사 프로젝트',
    summary: '현장 근무자가 휴대폰으로 출퇴근을 등록하고, 관리자가 승인하면 사내 출근부에 반영되는 웹앱입니다.',
    year: '2026',
    duration: '2026.12',
    image: attendanceImage,
    stack: ['Vue 3', 'TypeScript', 'Vite', 'SCSS', 'PWA'],
    contributions: lead('Design', 'Frontend'),
    details: {
      '배경과 문제': '현장은 프로젝트마다 바뀌고 근무자도 자주 옮겨 다닙니다. 앱을 설치하지 않고 휴대폰에서 바로 출퇴근을 등록할 방법이 필요했습니다.',
      '설계와 구현':
        'QR로 휴대폰을 한 번 등록하면 다음부터는 비밀번호 네 자리로 들어갑니다. 휴대폰 등록, 로그인, 출퇴근, 내 근태 화면을 만들고 사내 시스템의 API와 연결했습니다.\n\n' +
        '출퇴근은 사업장 반경 안에서만 됩니다. 앱은 10초 안에서 오차가 가장 작은 위치를 골라 보내고, 판정은 서버가 합니다.',
      '결과와 회고':
        '사내 시스템에 합쳐 운영 서버에 배포했습니다.\n\n' +
        '아이폰은 전체 화면으로 연 앱과 Safari의 쿠키가 달라, 열 때마다 다시 등록해야 할 수 있었습니다. 홈 화면 아이콘도 브라우저로 열리게 해서 등록이 유지되도록 했습니다.'
    }
  },
  {
    slug: 'records-management',
    title: '비전자 기록물 관리시스템 고도화',
    type: '회사 프로젝트',
    summary: '기록물의 인수부터 폐기까지 다루는 업무 시스템의 화면 구조를 컴포넌트 중심으로 바꿨습니다.',
    year: '2026',
    duration: '2026.05 완료',
    image: recordsImage,
    stack: ['Java', 'Spring Boot', 'Thymeleaf', 'QueryDSL', 'JavaScript', 'SCSS', 'TUI Grid', 'PDF.js'],
    contributions: [...lead('Publishing', 'Frontend'), ...participate('Backend')],
    details: {
      '배경과 문제': '화면마다 코드가 흩어져 있어 같은 수정을 여러 번 해야 했습니다.',
      '설계와 구현':
        '그리드, 검색 조건, 팝업, 트리 표를 공통 컴포넌트로 만들어 전체 화면에 적용했습니다. 약 3,500줄의 CSS는 SCSS 모듈 28개로 나눴습니다.\n\n' +
        '원문 PDF 미리보기, 테마와 글자 크기 설정, 권한별 메뉴, 관리자 대시보드를 추가했습니다.',
      '결과와 회고': '단위테스트 계획서를 쓰고 전체 기능을 시험해 오류를 우선순위대로 고쳤습니다.'
    }
  },
  {
    slug: 'association-website',
    title: '○○협회 홈페이지',
    type: '회사 프로젝트',
    summary: '상담 문의를 받고 관리하는 홈페이지를 기획부터 배포까지 혼자 맡았습니다.',
    year: '2026',
    duration: '2026.10',
    image: associationImage,
    stack: ['Vue 3', 'Vite', 'SCSS', 'Spring Boot 3.5', 'Spring Security', 'JPA', 'Flyway', 'MariaDB', 'Nginx'],
    contributions: lead('Publishing', 'Frontend', 'Backend', 'DevOps'),
    details: {
      '배경과 문제': '메일 발송이 실패하면 상담 문의를 놓칠 수 있습니다. 문의가 어떤 경우에도 남는 구조가 필요했습니다.',
      '설계와 구현':
        '홈페이지와 관리자 화면, 문의 API를 만들고 서버 배포, 도메인 연결, 검색엔진 등록까지 했습니다.\n\n' +
        '문의는 DB에 먼저 저장하고 메일 발송 결과를 따로 기록합니다. 보유 기간 1년이 지난 문의는 매일 자동으로 삭제합니다.',
      '결과와 회고': '2026년 10월 19일에 공개했습니다. 문의 접수, 로그인 잠금, 자동 삭제 등을 테스트 35개로 확인합니다.'
    }
  },
  {
    slug: 'smart-ship',
    title: 'Smart Ship',
    type: '교육 과정 팀 프로젝트',
    summary: '선박, 해운선사, 공급업체가 함께 쓰는 선용품 발주 관리 시스템입니다. 4명이 함께 만들었습니다.',
    year: '2024',
    duration: '2024.08 ~ 2024.10',
    image: shipImage,
    stack: ['Java 17', 'Spring Boot', 'Spring Security', 'JPA', 'MySQL', 'React', 'Flask'],
    contributions: [...participate('Design'), ...lead('Backend')],
    links: [
      { label: 'GitHub', url: 'https://github.com/xixeo/SmartShip' },
      { label: '시연 영상', url: 'https://www.youtube.com/watch?v=drF5rMgZzB0' }
    ],
    details: {
      '설계와 구현': 'JWT 로그인과 역할별 권한, 장바구니, 주문, 발주, 공지 API를 만들었습니다.',
      '결과와 회고': '예측한 리드타임으로 알맞은 발주일을 계산합니다. 입고일을 맞출 수 없는 상품에는 대체 상품을 추천합니다.'
    }
  },
  {
    slug: 'my-energy-charge',
    title: '나의 전력량',
    type: '교육 과정 팀 프로젝트',
    summary: '지역별 날씨와 전력 사용량을 지도로 보여주고 전기 요금을 계산하는 서비스입니다.',
    year: '2024',
    duration: '2024.07 ~ 2024.08',
    image: energyImage,
    stack: ['React', 'JavaScript', 'SCSS', '카카오맵 API', 'ECharts'],
    contributions: lead('Design', 'Frontend'),
    links: [{ label: 'GitHub', url: 'https://github.com/xixeo/MyEnergyCharge' }],
    details: {
      '설계와 구현':
        '행정구역을 나눠 그린 지도, 기간별 차트, 요금 달력, 데이터 편집 표를 만들었습니다. 한국전력공사와 기상청의 공공 데이터를 썼습니다.'
    }
  }
]

const vueStack = ['Vue', 'Vuetify', 'DevExtreme']

// 기록에 설명이 없는 프로젝트는 이름, 기간, 맡은 영역, 도구만 싣는다.
const others = [
  { slug: 'mytrip', title: 'MYTRIP 여행 일정 관리', type: '개인 프로젝트', summary: '여행 일정을 관리하는 개인 프로젝트입니다. 전체를 혼자 만들었습니다.', year: '2026', duration: '2026.11', image: mytripImage, stack: ['JavaScript', 'Supabase'], contributions: lead('Design', 'Frontend') },
  { slug: 'ifems', title: 'iFEMS 공장 에너지 관리', type: '반응형 웹', summary: '프론트엔드와 반응형 퍼블리싱을 맡았습니다.', year: '2023', duration: '2023.06 ~ 2023.12', image: femsImage, stack: vueStack, contributions: participate('Publishing', 'Frontend') },
  { slug: 'safewiz', title: 'SafeWiz 위험성평가', type: '반응형 웹', summary: '프론트엔드와 반응형 퍼블리싱을 맡았습니다.', year: '2023', duration: '2023.05 ~ 2023.11', image: safewizImage, stack: vueStack, contributions: participate('Publishing', 'Frontend') },
  { slug: 'ibms', title: 'iBMS 사업관리', type: '반응형 웹', summary: '프론트엔드와 반응형 퍼블리싱을 맡았습니다.', year: '2023', duration: '2022.11 ~ 2023.01', image: ibmsImage, stack: vueStack, contributions: participate('Publishing', 'Frontend') },
  { slug: 'safety-environment', title: '스마트 안전환경 관리', type: '반응형 웹', summary: '프론트엔드와 퍼블리싱을 맡았습니다.', year: '2022', duration: '2022.04 ~ 2022.10', image: safetyImage, stack: vueStack, contributions: participate('Publishing', 'Frontend') },
  { slug: 'smart-esg', title: '스마트 ESG 통합플랫폼', type: '반응형 웹', summary: '프론트엔드와 반응형 퍼블리싱을 맡았습니다.', year: '2022', duration: '2022.03 ~ 2022.06', image: esgImage, stack: vueStack, contributions: participate('Publishing', 'Frontend') },
  { slug: 'heat-pump-app', title: '히트펌프 모니터링 앱', type: '모바일 앱', summary: 'UI/UX 디자인을 맡았습니다.', year: '2022', duration: '2022.02 ~ 2022.03', image: heatPumpImage, stack: ['Figma'], contributions: participate('Design') },
  { slug: 'supplies-management', title: '스마트 물자관리', type: '반응형 웹', summary: '디자인, 프론트엔드, 반응형 퍼블리싱을 맡았습니다.', year: '2022', duration: '2022.01 ~ 2022.02', image: suppliesImage, stack: ['Vue', 'Vuetify', 'Figma'], contributions: participate('Design', 'Publishing', 'Frontend') },
  { slug: 'iot-monitoring', title: '○○대학교 IoT 모니터링', type: '웹', summary: '디자인, 퍼블리싱, 프론트엔드를 맡았습니다.', year: '2021', duration: '2021.09 ~ 2021.10', image: iotImage, stack: ['Vue', 'Vuetify', 'Figma'], contributions: participate('Design', 'Publishing', 'Frontend') },
  { slug: 'mes-pop', title: '생산 현장 MES 화면', type: '현장용 화면', summary: '화면 디자인을 맡았습니다.', year: '2021', duration: '2021.09 ~ 2021.10', image: mesImage, stack: ['Figma', 'Photoshop'], contributions: participate('Design') },
  { slug: 'call-taxi-app', title: '○○중공업 사내 콜택시 앱', type: '모바일 앱', summary: 'UI/UX 디자인을 맡았습니다.', year: '2021', duration: '2021.08 ~ 2021.09', image: callTaxiImage, stack: ['Figma'], contributions: participate('Design') },
  { slug: 'temperature-monitoring', title: '○○군청 체온 모니터링', type: '모바일 앱', summary: '화면 디자인을 맡았습니다.', year: '2021', duration: '2021.08', image: temperatureImage, stack: ['Figma'], contributions: participate('Design') },
  { slug: 'disaster-supplies', title: '○○군청 방재 물품 관리 2.0', type: '웹', summary: '디자인, 퍼블리싱, 프론트엔드를 맡았습니다.', year: '2021', duration: '2021.06 ~ 2021.10', image: disasterImage, stack: ['Vue', 'Vuetify'], contributions: participate('Design', 'Publishing', 'Frontend') },
  { slug: 'xr-education', title: '미래자동차 교육 XR 콘텐츠', type: 'XR', summary: 'UI 디자인을 맡았습니다.', year: '2021', duration: '2021.06 ~ 2021.10', image: xrImage, stack: ['Figma', 'Photoshop'], contributions: participate('Design') },
  { slug: 'location-service', title: '○○군청 위치정보 서비스', type: '웹, 모바일 앱', summary: '디자인과 퍼블리싱을 맡았습니다.', year: '2021', duration: '2021.05 ~ 2021.08', image: locationImage, stack: ['Vue', 'Vuetify', 'Figma'], contributions: participate('Design', 'Publishing') },
  { slug: 'robot-management', title: '산업용 로봇 관리 시스템', type: '웹', summary: '디자인과 퍼블리싱을 맡았습니다.', year: '2021', duration: '2020.12 ~ 2021.03', image: robotImage, stack: ['Vue', 'Figma'], contributions: participate('Design', 'Publishing') },
  { slug: 'token-bank', title: 'Token Bank 플랫폼', type: '웹', summary: '디자인과 퍼블리싱을 맡았습니다.', year: '2020', duration: '2020.11 ~ 2020.12', image: tokenBankImage, stack: ['Figma', 'SCSS'], contributions: participate('Design', 'Publishing') },
  { slug: 'smart-contract', title: '○○연구원 스마트계약 화면', type: '웹', summary: '디자인과 퍼블리싱을 맡았습니다.', year: '2020', duration: '2020.11', image: smartContractImage, stack: ['Figma', 'SCSS'], contributions: participate('Design', 'Publishing') },
  { slug: 'casting-company-website', title: '주조 기업 ○○ 홈페이지', type: '웹', summary: '디자인과 프론트엔드를 맡았습니다.', year: '2020', duration: '2020.10', image: castingImage, stack: ['HTML', 'CSS', 'JavaScript'], contributions: participate('Design', 'Frontend') },
  { slug: 'energy-broker', title: '○○연구원 중개사업자 화면', type: '웹', summary: '디자인과 퍼블리싱을 맡았습니다.', year: '2020', duration: '2020.09 ~ 2020.10', image: energyBrokerImage, stack: ['Figma', 'SCSS'], contributions: participate('Design', 'Publishing') }
]

export const projects = [
  ...featured.map((project) => ({ ...project, featured: true })),
  ...others
].map((project) => ({ ...project, id: project.slug }))
