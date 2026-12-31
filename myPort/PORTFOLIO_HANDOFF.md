# Portfolio 프로젝트 인수인계 문서

이 문서는 다른 AI 또는 개발자가 현재 논의와 구현 상태를 빠르게 이해하고, 같은 방향으로 작업을 이어가기 위한 기준 문서다.

## 최신 구현 및 운영 설정

- 공개 홈에 히어로, 오로라, 경력 및 카드 진입 모션을 적용했다. `prefers-reduced-motion`에서는 이 효과를 끈다.
- 프로젝트 상세는 `/projects/:slug`, 로그인은 `/admin`, 홈 문구 수정은 `/admin/home`에서 홈 화면을 보면서 한다. 관리자로 로그인하면 홈 목록과 상세 화면에 등록, 수정, 삭제 버튼이 보이고 상세 화면과 같은 배치에서 바로 고친다.
- 프로젝트는 Supabase의 `projects` 테이블에 있다. `src/data/projects.js`는 DB에 연결하지 못했을 때만 보이는 예비 데이터다.
- 고객사 이름은 글과 이미지 모두에서 가린다. 새 화면 캡처는 이름, 로고, 주소가 없는지 확인한 뒤 올린다. 처음 옮긴 27개의 캡처는 `public/images/projects`에 있고 DB가 이 주소를 가리키므로 파일 이름을 바꾸지 않는다.
- Supabase 프로젝트에 `supabase/migrations`의 SQL을 이름 순서대로 적용하고 Auth에서 관리자 계정을 만든다. 서버 측 관리 도구에서 해당 계정의 `app_metadata.portfolio_admin`을 JSON 불리언 `true`로 설정한다. 권한을 설정한 뒤 다시 로그인해야 새 토큰에 반영된다.
- `.env.example`의 두 변수를 로컬 환경 및 Vercel에 설정한다. 브라우저에는 Supabase의 publishable 키만 제공한다.
- 프로젝트 이미지는 공개 버킷에 저장된다. 비공개 프로젝트와 삭제된 프로젝트는 목록에서 빠지지만 이미지 URL 자체는 계속 접근할 수 있으므로 공개 가능한 이미지만 업로드한다.
- Vercel 프로젝트 루트는 `myPort`이며 프리셋은 Vite, 빌드 명령은 `npm run build`, 출력 경로는 `dist`다.
- 아래의 목업 상태 및 작업 계획은 초기 설계 기록이다. 실제 Supabase 연동과 배포는 계정 및 프로젝트 설정 후 검증한다.

## 1. 프로젝트 목표

디자이너에서 퍼블리셔, 프론트엔드 개발자, 풀스택 개발자로 확장해 온 경력을 하나의 이야기로 보여주는 개인 포트폴리오를 만든다.

핵심 메시지:

> 보기 좋은 화면을 설계하는 데서 시작해, 사용 가능한 인터페이스를 만들고, 이제는 서비스 전체를 구현합니다.

포트폴리오는 단순한 프로젝트 목록이 아니라 다음 역량이 어떻게 축적됐는지를 보여줘야 한다.

- 디자인 감각과 사용자 경험 설계
- 정교한 퍼블리싱과 반응형 구현
- 재사용 가능한 프론트엔드 구조 설계
- API, 데이터베이스, 인증을 포함한 풀스택 구현

## 2. 확정 기술 스택

- Vue 3 Composition API
- JavaScript 기반의 현재 프로젝트를 유지하되, 신규 핵심 모델은 점진적으로 TypeScript 전환 가능
- Vite
- Vue Router
- Pinia
- SCSS
- Supabase
  - 관리자 인증
  - 프로젝트 데이터베이스
  - 프로젝트 이미지 저장소
- Vercel 배포

단순하고 빠르게 개발하는 것이 우선이다. Next.js나 React로 전환하지 않는다.

## 3. 핵심 설계 원칙

### 중복 최소화

- 버튼, 입력, 모달, 배지 등은 공통 컴포넌트로 구현한다.
- 프로젝트 등록과 수정은 동일한 `ProjectForm`을 사용한다.
- 변형이 필요한 컴포넌트는 복제하지 않고 `variant`, `size`, `status` 등의 props를 사용한다.
- Supabase 호출을 화면 컴포넌트에서 직접 수행하지 않는다.
- 데이터 접근은 service 계층에, 상태와 재사용 로직은 store/composable에 둔다.
- 반복되는 색상, 간격, 타이포그래피, 반응형 기준은 SCSS 변수와 믹스인으로 관리한다.

### 콘텐츠와 UI 분리

- 프로젝트 콘텐츠는 컴포넌트에 하드코딩하지 않는다.
- 카드와 상세 페이지는 하나의 프로젝트 데이터 모델을 공유한다.
- 새 프로젝트를 추가해도 UI 컴포넌트를 복사하지 않도록 한다.
- 최종적으로 관리자 화면에서 등록한 데이터가 공개 포트폴리오에 자동 반영돼야 한다.

### 접근성과 성능

- 모바일에서는 무거운 애니메이션을 축소한다.
- `prefers-reduced-motion` 사용자는 모션을 최소화한다.
- 애니메이션은 콘텐츠 읽기와 조작을 방해하지 않아야 한다.
- 이미지 lazy loading, 적절한 포맷과 크기 최적화를 적용한다.

## 4. 비주얼 콘셉트

전체 콘셉트는 **디자인에서 풀스택까지, 경계를 확장해 온 개발자**다.

- 딥 블랙 또는 딥 네이비 배경
- 퍼플 → 마젠타 → 시안 그라디언트
- 큰 타이포그래피
- 반투명 글래스와 얇은 테두리
- 프로젝트별 고유 포인트 컬러
- 화려하지만 콘텐츠의 위계를 잃지 않는 구성

대표 히어로 카피:

```text
I DESIGN.
I BUILD.
I CONNECT.
```

## 5. 공개 화면 정보 구조

```text
/
├── Hero
├── Career Journey
├── Selected Projects
├── All Projects
└── Contact

/projects/:slug
└── 프로젝트 상세 케이스 스터디

/admin
├── 로그인
├── 프로젝트 목록
└── 프로젝트 등록·수정 폼
```

### Hero

- 이름과 핵심 직무 메시지
- `I DESIGN. I BUILD. I CONNECT.` 대형 타이포그래피
- 프로젝트 섹션 이동 버튼
- 서울 기반 및 프로젝트 가능 상태 등 짧은 메타 정보

### Career Journey

다음 경력 흐름을 스크롤 타임라인으로 보여준다.

```text
Designer → Publisher → Frontend Developer → Full-stack Developer
```

각 단계는 이전 경험이 다음 역량으로 어떻게 연결됐는지 설명한다.

### Projects

- 대표 프로젝트는 대형 케이스 스터디 카드로 노출한다.
- 나머지는 카드 그리드로 노출할 수 있다.
- 전체, UI/UX, 퍼블리싱, 프론트엔드, 풀스택, 개인, 팀 필터를 고려한다.
- 카드에서 프로젝트 이미지, 한 줄 설명, 기간, 기술 스택, 기여도 배지를 보여준다.
- 상세 페이지에서 문제, 판단, 구현, 결과, 회고를 설명한다.

### Contact

- 큰 CTA 문구
- 이메일
- GitHub, Notion 등 외부 링크

## 6. 프로젝트 상세 구성

각 프로젝트는 다음 흐름을 따른다.

1. 대표 이미지 또는 짧은 영상
2. 프로젝트 한 줄 요약
3. 프로젝트 배경
4. 해결하려던 문제
5. 나의 역할과 기여 범위
6. 디자인 및 UX 판단
7. 퍼블리싱과 접근성 구현
8. 프론트엔드 구조와 상태 관리
9. 백엔드, API, 데이터 설계
10. 가장 어려웠던 문제와 해결 과정
11. 성과 또는 개선 결과
12. 아쉬운 점과 다음 개선 방향

## 7. 기여도 배지

퍼센트 대신 다음 참여 수준을 사용한다.

- `주도`: 해당 영역을 주도적으로 설계하고 구현
- `참여`: 주요 구현 또는 의사결정에 직접 참여
- `협업`: 담당자와 협의하거나 연동 작업 수행
- `해당 없음`: 해당 프로젝트에서 직접 참여하지 않음

영역 예시:

- Design
- Publishing
- Frontend
- Backend
- DevOps

시각적 규칙:

- `주도`: 강한 퍼플 그라디언트
- `참여`: 시안 계열 포인트
- `협업`: 아웃라인 또는 점선
- `해당 없음`: 카드에서는 숨기고 상세 또는 관리자 화면에서는 표시 가능

데이터 모델 예시:

```ts
type ContributionLevel = 'lead' | 'participate' | 'collaborate' | 'none'

interface Contribution {
  area: 'design' | 'publishing' | 'frontend' | 'backend' | 'devops'
  level: ContributionLevel
  description: string[]
}
```

## 8. 프로젝트 데이터 모델

```ts
interface Project {
  id: string
  slug: string
  title: string
  summary: string
  description: string
  type: string
  thumbnail: string
  gallery: string[]
  technologies: string[]
  contributions: Contribution[]
  role: string
  periodStart: string
  periodEnd: string
  highlights: string[]
  challenges: ContentBlock[]
  results: ContentBlock[]
  retrospective: ContentBlock[]
  githubUrl?: string
  demoUrl?: string
  accentColor: string
  featured: boolean
  published: boolean
  sortOrder: number
  status: 'planned' | 'in-progress' | 'completed'
  deletedAt?: string
  createdAt: string
  updatedAt: string
}
```

프로젝트 설명은 장문과 이미지를 자유롭게 조합할 수 있도록 최종적으로 블록 기반 콘텐츠 구조를 고려한다.

## 9. 관리자 화면과 CRUD

GitHub Pages가 아닌 Vercel과 Supabase 조합을 사용한다.

관리자는 `/admin`에서 다음 기능을 사용할 수 있어야 한다.

- 이메일 로그인
- 프로젝트 등록
- 프로젝트 수정
- 프로젝트 삭제
- 대표 이미지 및 갤러리 업로드
- 기술 스택 관리
- 영역별 기여 수준과 상세 내용 입력
- 대표 프로젝트 지정
- 공개·비공개 전환
- 프로젝트 표시 순서 변경
- 공개 전 미리보기

보안 원칙:

- `/admin` 주소를 숨기는 것만으로 보안을 처리하지 않는다.
- Supabase Auth로 인증한다.
- 방문자는 공개된 프로젝트만 조회할 수 있다.
- 인증된 관리자만 등록, 수정, 삭제할 수 있도록 RLS 정책을 설정한다.
- Supabase service role 키를 브라우저에 포함하지 않는다.
- 삭제는 `deleted_at`을 사용하는 소프트 삭제를 기본으로 한다.

## 10. 권장 컴포넌트 구조

```text
src/
├── assets/
│   └── style/
│       ├── abstracts/
│       ├── base/
│       ├── components/
│       ├── layouts/
│       └── pages/
├── components/
│   ├── base/
│   │   ├── BaseButton.vue
│   │   ├── BaseInput.vue
│   │   ├── BaseModal.vue
│   │   └── BaseConfirm.vue
│   ├── layout/
│   └── portfolio/
│       ├── CareerPath.vue
│       ├── ContributionBadge.vue
│       ├── ProjectCard.vue
│       ├── ProjectGrid.vue
│       └── ProjectForm.vue
├── composables/
│   ├── useAuth.ts
│   ├── useProjects.ts
│   ├── useImageUpload.ts
│   └── useMotion.ts
├── data/
├── router/
├── services/
│   └── supabase/
├── stores/
├── types/
└── views/
    ├── portfolio/
    └── admin/
```

## 11. 애니메이션 계획

애니메이션은 화려하게 구성하되 CSS와 Vue Transition을 우선 사용하고, 복잡한 스크롤 연출만 GSAP을 사용한다.

### Hero

- `DESIGN`, `BUILD`, `CONNECT`가 마스크 안에서 순차적으로 등장
- 글자별 stagger 효과
- 확대와 블러가 함께 풀리는 진입 효과
- 배경 오로라와 그라디언트가 천천히 이동
- 마우스 위치에 따라 배경 조명이 반응
- 프로젝트 이동 버튼에 마그네틱 호버 적용

### Career Journey

- 스크롤 진입 시 단계가 순차적으로 활성화
- 연결선이 스크롤 진행률에 맞춰 그려짐
- 현재 단계의 색상과 설명이 강조
- 직무 전환 시 배경 또는 포인트 컬러가 자연스럽게 전환

### Projects

- 이미지 마스크 리빌
- 프로젝트 이미지의 가벼운 패럴랙스
- 데스크톱 환경에서 카드 3D 틸트
- 카드 진입 시 텍스트와 배지가 stagger로 등장
- 기여도 배지는 가벼운 spring 또는 bounce 효과
- 프로젝트별 포인트 컬러가 배경에 확산
- 상세 페이지 진입 시 컬러 레이어가 화면을 덮는 전환

### 공통 인터랙션

- 커스텀 커서와 약한 잔상
- 링크 밑줄 또는 글자 전환 모션
- 버튼 마그네틱 효과
- 페이지 전환 애니메이션

### 모션 제한

- 모바일에서는 3D 틸트와 잔상 효과를 비활성화하거나 축소한다.
- `prefers-reduced-motion: reduce`에서는 핵심 상태 변화만 즉시 표시한다.
- 애니메이션 때문에 클릭이나 스크롤이 지연되지 않도록 한다.
- GSAP ScrollTrigger는 필요한 섹션에만 사용하고 컴포넌트 해제 시 정리한다.

## 12. 현재 구현 상태

현재 저장소 경로:

```text
/workspace/Portfolio/myPort
```

구현된 목업:

- 흑백과 포인트 컬러 1색, 큰 글자와 얇은 선을 쓰는 밝은 화면 (2026-12-25 전면 개편)
- `I design. I build. I connect.` 카피
- 경력 전환 목록
- 역할 필터가 있는 연도별 아코디언 프로젝트 목록
- `주도`, `참여`, `협업` 기여도 표
- 실제 프로젝트 데이터 분리 (대표 6개, 그 밖의 22개)
- 반응형 SCSS
- Contact CTA

주요 파일:

```text
src/views/Home.vue
src/components/portfolio/CareerPath.vue
src/components/portfolio/ContributionTable.vue
src/components/portfolio/ProjectList.vue
src/data/projects.js
src/assets/style/pages/portfolio.scss
```

검증된 명령:

```sh
cd /workspace/Portfolio/myPort
npm ci --cache /workspace/.npm-cache
npm run build
npm run dev -- --host 0.0.0.0 --port 3000 --strictPort
```

현재 목업 전체 캡처:

```text
/workspace/Portfolio/portfolio-mockup.png
```

## 13. 아직 구현하지 않은 범위

- 애니메이션 실제 적용
- 프로젝트 상세 페이지
- 프로젝트 필터
- 관리자 로그인 화면
- 관리자 프로젝트 목록 및 폼
- Supabase 프로젝트 생성 및 연동
- 데이터베이스 스키마와 RLS 정책
- 이미지 업로드
- Vercel 배포 설정
- SEO 및 Open Graph 메타데이터
- 테스트 자동화

## 14. 권장 다음 작업 순서

1. 기존 목업의 불필요한 Vuetify 및 레거시 전역 스타일 의존성 정리
2. 디자인 토큰과 SCSS 믹스인 분리
3. Hero 애니메이션 구현
4. Career Journey 스크롤 애니메이션 구현
5. ProjectCard 리빌, 패럴랙스, 배지 애니메이션 구현
6. 프로젝트 상세 라우트 및 상세 컴포넌트 구현
7. Supabase 스키마, Storage, Auth, RLS 구성
8. 관리자 로그인과 프로젝트 CRUD 구현
9. 실제 콘텐츠 교체
10. 성능, 접근성, 모바일, 브라우저 호환성 검증
11. Vercel 배포

## 15. 다른 AI를 위한 주의사항

- 현재 확정된 Vue 3 + Vite + SCSS 방향을 임의로 React 또는 다른 프레임워크로 변경하지 않는다.
- 2026-12-25에 개편한 현재 디자인을 기준으로 발전시키며, 전체 디자인을 새로 교체하지 않는다.
- 프로젝트 콘텐츠를 화면 컴포넌트에 하드코딩하지 않는다.
- 새 컴포넌트를 만들기 전에 기존 공통 컴포넌트로 처리할 수 있는지 확인한다.
- 사용자의 기존 변경사항과 저장소 파일을 보존한다.
- 관리자 보안은 Supabase Auth와 RLS로 처리한다.
- 화려한 애니메이션을 적용하되 모바일 성능과 reduced motion을 반드시 지원한다.
- 구현 후 `npm run build`와 실제 브라우저 렌더링을 확인한다.
