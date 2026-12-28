// 프로젝트 화면 캡처 목록. 파일 이름은 <slug>.webp, <slug>-2.webp, <slug>-3.webp 순서이고 첫 장이 대표 이미지다.
const files = import.meta.glob('@/assets/images/projects/*.webp', { eager: true, import: 'default' })
const urls = Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop(), url]))

const mobile = (caption) => ({ caption, mobile: true })

const captions = {
  'audiovisual-archive': ['포털 첫 화면', '기록물 목록', '관리자 대시보드', '기록물 관리'],
  'ocr-pdf-converter': ['2.0 대시보드', '2.0 새 작업 등록', '2.0 작업 배분', '1.0 변환 화면'],
  'attendance-web-app': ['주요 화면 모음', mobile('출근 전 첫 화면'), mobile('근무 중'), mobile('월별 근무 내역'), mobile('휴대폰 등록')],
  'records-management': ['기록물 검색', '상세 검색', '로그인'],
  'association-website': ['첫 화면', '협회 소개', mobile('모바일 첫 화면')],
  'smart-ship': ['대시보드', '물품 목록', '구매요청 내역', '공급업체 대시보드'],
  'my-energy-charge': ['지역별 전력량 지도', '전력 데이터 관리', '요금 계산 달력'],
  mytrip: ['첫 화면', mobile('모바일 첫 화면')],
  ifems: ['에너지 대시보드'],
  safewiz: ['안전 모니터링', '로그인'],
  ibms: ['업무 화면', '로그인'],
  'safety-environment': ['통합 모니터링'],
  'smart-esg': ['첫 화면'],
  'heat-pump-app': [mobile('세부 항목 이력'), mobile('기기 상태 정보'), mobile('메뉴'), mobile('로그인')],
  'supplies-management': ['비축창고 현황 지도'],
  'iot-monitoring': ['대시보드', '기기 수신 이력', '기기 그룹 등록', '로그인'],
  'mes-pop': ['작업실적', '작업지시', '로그인'],
  'call-taxi-app': [mobile('배차 승인'), mobile('첫 화면'), mobile('메뉴'), mobile('시작 화면')],
  'temperature-monitoring': ['태블릿 모니터링', mobile('모바일 어두운 화면'), mobile('모바일 밝은 화면')],
  'disaster-supplies': ['창고 현황 지도', '창고별 상세 현황', '창고 카메라', '창고 3D 보기'],
  'xr-education': ['차량 선택', '학습 목차', '문제 선택'],
  'location-service': ['위치 관제', mobile('위치 전송 상태'), mobile('전송 완료 알림'), mobile('시작 화면')],
  'robot-management': ['로봇 배치 정보', '전체 대시보드', '유지보수 항목 관리', '유지보수 관리'],
  'token-bank': ['대시보드 시안 1', '대시보드 시안 2', '대시보드 시안 3', '대시보드 시안 4'],
  'smart-contract': ['거래 현황'],
  'casting-company-website': ['첫 화면'],
  'energy-broker': ['견적 확인']
}

export const screensOf = (slug) =>
  (captions[slug] ?? []).map((item, index) => ({
    src: urls[index ? `${slug}-${index + 1}.webp` : `${slug}.webp`],
    ...(typeof item === 'string' ? { caption: item, mobile: false } : item)
  }))
