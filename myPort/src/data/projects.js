import energyImage from '@/assets/images/main/01.png'
import monitoringImage from '@/assets/images/main/07.png'
import platformImage from '@/assets/images/main/10.png'
export const projects = [
  { id: 1, title: 'Energy Insight', type: 'FULL-STACK PLATFORM', summary: '복잡한 에너지 데이터를 누구나 빠르게 이해하고 관리할 수 있도록 재설계한 통합 모니터링 플랫폼입니다.', year: '2024', duration: '8 MONTHS', image: energyImage, color: '#7c5cff', stack: ['Vue 3','TypeScript','Node.js','PostgreSQL'], contributions: [{label:'Design',level:'lead'},{label:'Publishing',level:'lead'},{label:'Frontend',level:'lead'},{label:'Backend',level:'participate'}] },
  { id: 2, title: 'IoT Command Center', type: 'REAL-TIME DASHBOARD', summary: '다양한 센서의 실시간 상태와 이상 징후를 한눈에 파악할 수 있는 관제 대시보드입니다.', year: '2023', duration: '5 MONTHS', image: monitoringImage, color: '#10d9b1', stack: ['Vue.js','SCSS','WebSocket','ECharts'], contributions: [{label:'Design',level:'lead'},{label:'Publishing',level:'lead'},{label:'Frontend',level:'participate'},{label:'Backend',level:'collaborate'}] },
  { id: 3, title: 'Safe Work', type: 'WEB APPLICATION', summary: '현장 업무와 안전 프로세스를 디지털로 연결해 관리 효율과 사용성을 개선한 업무 플랫폼입니다.', year: '2022', duration: '4 MONTHS', image: platformImage, color: '#ff5b8d', stack: ['Figma','Vue.js','Vuetify','REST API'], contributions: [{label:'Design',level:'participate'},{label:'Publishing',level:'lead'},{label:'Frontend',level:'collaborate'},{label:'Backend',level:'none'}] }
]
