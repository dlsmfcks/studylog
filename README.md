# StudyLog

## 1. 프로젝트 소개

StudyLog는 과목별 학습 계획을 등록하고 진행 상태를 관리할 수 있는 React 기반 학습 관리 서비스입니다.

Codyssey React SPA 미션을 진행하면서 컴포넌트 설계, 라우팅, 상태 관리 및 비동기 데이터 처리 흐름을 학습하기 위해 개발했습니다.

## 2. 주요 기능

- 학습 계획 등록, 조회, 수정, 삭제 (CRUD)
- 학습 분류별 필터링
- 학습 현황 및 진행률 확인
- 입력값 유효성 검사
- 로딩, 에러, 빈 상태 처리
- 익명 인증 기반 사용자별 데이터 관리
- 반응형 UI

## 3. 기술 스택

- Frontend: React, JavaScript, CSS
- Build Tool: Vite
- Routing: React Router
- Backend & Database: Supabase, PostgreSQL
- Authentication: Supabase Anonymous Auth
- Deployment: Vercel 
- Version Control: Git, GitHub

## 4. 프로젝트 구조

```text
src/
├── components/    # 재사용 UI 컴포넌트
├── pages/         # 라우트별 페이지
├── hooks/         # 데이터 조회 커스텀 훅
├── lib/           # Supabase 연결 및 인증 유틸리티
├── App.jsx        # 라우팅 설정
├── main.jsx       # 애플리케이션 진입점
└── index.css      # 공통 스타일
```

## 5. 실행 방법

### 패키지 설치

```bash
npm install
```

### 환경변수 설정

프로젝트 최상위 폴더에 `.env` 파일을 생성하고 다음 환경변수를 설정합니다. Supabase에는 `studies` 테이블과 RLS 정책, 익명 인증 설정이 필요합니다.

```env
VITE_SUPABASE_URL=your_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
```

### 개발 서버 실행

```bash
npm run dev
```

### 빌드 및 코드 검사

```bash
npm run build
npm run lint
```

## 6. 페이지 구성

| 경로 | 기능 |
| --- | --- |
| `/` | 학습 대시보드 |
| `/studies` | 학습 목록 |
| `/studies/:id` | 학습 상세 |
| `/studies/new` | 학습 등록 |
| `/studies/:id/edit` | 학습 수정 |
| `*` | Not Found |

## 7. React 구현 내용

- 학습 카드, 상태 표시, 입력 폼 등의 UI를 재사용 컴포넌트로 분리했습니다.
- useState를 사용하여 폼 입력, 필터링, 로딩 및 에러 상태를 관리했습니다.
- useEffect와 커스텀 훅을 활용하여 Supabase의 데이터를 비동기적으로 조회했습니다.
- 등록 및 수정 페이지에서 StudyForm 컴포넌트를 재사용했습니다.
- 사용자 이벤트에 따른 상태 변경과 화면 렌더링 흐름을 구현했습니다.

## 8. 데이터 접근 및 보안

Supabase RLS를 이용해 사용자가 자신이 등록한 학습 데이터만 수정하거나 삭제하도록 구현했습니다. 공용 예시 데이터는 조회만 가능합니다.

익명 인증의 특성상 브라우저 세션이 삭제되면 기존 데이터에 대한 관리 권한을 잃을 수 있습니다.

환경변수 파일은 .gitignore에 등록하여 GitHub에 업로드되지 않도록 설정했습니다.

## 9. 테스트

- 학습 계획 CRUD 동작 확인
- 입력값 유효성 검사 및 에러 메시지 확인
- 학습 분류별 필터링 확인
- 잘못된 경로 접근 시 Not Found 확인
- npm run build 성공
- npm run lint 오류 없음

## 서비스 접속

- 배포 URL: https://studylog-liard-two.vercel.app
- GitHub: https://github.com/dlsmfcks/studylog