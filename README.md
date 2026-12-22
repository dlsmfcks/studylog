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

## 10. 프로젝트 구조 설계 이유

프로젝트를 개발하면서 페이지 구성, UI 표현, 데이터 조회 및 인증 로직의 역할을 구분하기 위해 폴더를 분리했습니다.

| 폴더 | 역할 | 분리 이유 |
|---|---|---|
| pages | 라우트별 화면 구성 | 페이지별 기능과 데이터 흐름을 쉽게 파악하기 위해 분리했습니다. |
| components | 재사용 UI 컴포넌트 | 동일한 UI를 반복 작성하지 않고 여러 페이지에서 재사용하기 위해 분리했습니다. |
| hooks | 데이터 조회 및 상태 관리 | 데이터 요청 로직과 화면 렌더링 로직을 분리하기 위해 사용했습니다. |
| lib | Supabase 연결 및 인증 | 데이터베이스 연결 설정과 사용자 인증 기능을 공통으로 관리하기 위해 분리했습니다. |

페이지 컴포넌트는 데이터 조회 결과와 사용자 이벤트를 관리하고, UI 컴포넌트는 전달받은 props에 따라 화면을 표현하도록 구성했습니다.

## 11. 재사용 컴포넌트 설계

동일한 화면 구조가 반복되거나 하나의 UI가 독립적인 역할을 수행하는 경우 컴포넌트로 분리했습니다.

프로젝트에서는 props를 전달받는 재사용 컴포넌트 9개를 구현했습니다.

| 컴포넌트 | 전달받는 props | 분리 기준 및 사용 위치 |
|---|---|---|
| Header | title | 공통 레이아웃에서 서비스명과 메뉴 표시 |
| StudyCard | study | 대시보드와 학습 목록에서 학습 정보 표시 |
| StatusBadge | status | 학습 카드와 상세 페이지에서 상태별 색상 표시 |
| EmptyState | message | 목록, 상세, 수정 페이지 등에서 빈 데이터 처리 |
| StatCard | title, value, color | 대시보드에서 학습 상태별 통계 표시 |
| ProgressBar | progress | 진행률에 따른 막대 길이 표시 |
| Loading | message | 대시보드, 목록, 상세, 수정 페이지의 로딩 처리 |
| ErrorState | message, onRetry | 조회 및 CRUD 요청 실패 처리 |
| StudyForm | initialValues, onSubmit, submitting, submitLabel | 학습 등록 및 수정 폼에서 공통 사용 |

특히 StudyForm은 등록과 수정에서 입력 항목이 동일하므로 하나의 컴포넌트로 분리했습니다. 부모 페이지에서 초기값과 제출 함수를 다르게 전달하여 각 기능에 맞게 동작하도록 구성했습니다.

## 12. Props와 State

Props는 부모 컴포넌트에서 자식 컴포넌트로 전달하는 읽기 전용 데이터이며, State는 컴포넌트 내부에서 변경할 수 있는 상태입니다.

StudyCard는 부모 컴포넌트에서 학습 정보를 study라는 props로 전달받아 화면에 표시합니다.

```jsx
<StudyCard key={study.id} study={study} />
```

StudyForm은 부모 컴포넌트에서 initialValues와 onSubmit 등을 props로 전달받습니다. 이후 사용자가 입력하는 값은 내부의 form state로 관리합니다.

폼 입력값은 사용자가 해당 폼에서 변경하는 데이터이므로 StudyForm 내부에 두었습니다. 반면 등록 및 수정 요청에 따른 submitting 상태는 실제 데이터 요청을 담당하는 부모 페이지에서 관리하고 StudyForm으로 전달하도록 구성했습니다.

| 상태 | 관리 위치 | 관리 이유 |
|---|---|---|
| form | StudyForm | 사용자의 입력값 관리 |
| errors | StudyForm | 입력값 유효성 검사 결과 관리 |
| category | StudyList | 학습 분류 필터링 |
| submitting | StudyCreate, StudyEdit | 등록 및 수정 요청 진행 상태 관리 |
| studies | useStudies | 전체 학습 데이터 조회 결과 관리 |
| study | useStudyDetail | 특정 학습 데이터 조회 결과 관리 |
| loading, error | 커스텀 훅 | 비동기 조회 상태 관리 |
| deleting | StudyDetail | 삭제 진행 상태 관리 |

Props를 이용한 부모에서 자식으로의 데이터 전달과 콜백 함수를 이용한 자식에서 부모로의 이벤트 전달을 구현했습니다.

## 13. 커스텀 훅 및 useEffect

학습 데이터의 조회 로직을 페이지 내부에 반복해서 작성하면 화면 구성과 비동기 요청 코드가 섞이게 됩니다. 이를 해결하기 위해 데이터 조회 및 관련 상태 관리 로직을 커스텀 훅으로 분리했습니다.

### useStudies()

전체 학습 데이터를 조회하며 대시보드와 학습 목록 페이지에서 공통으로 사용합니다.

- studies: 조회한 학습 데이터
- loading: 데이터 조회 진행 여부
- error: 조회 실패 내용
- refetch: 데이터 재조회 함수

### useStudyDetail(id)

라우트에서 전달받은 ID를 기준으로 특정 학습 데이터를 조회합니다. 학습 상세 페이지와 수정 페이지에서 공통으로 사용합니다.

전체 목록 조회와 특정 데이터 조회는 반환하는 데이터 형태 및 요청 조건이 다르므로 두 개의 훅으로 구분했습니다.

### useEffect 실행 조건

useStudies의 useEffect는 컴포넌트가 처음 마운트된 이후 실행되며, requestVersion 상태가 변경되는 경우 다시 실행됩니다.

useStudyDetail은 id와 requestVersion을 의존성으로 설정했습니다.

```jsx
}, [id, requestVersion]);
```

따라서 상세 페이지가 처음 표시될 때 데이터를 요청하고, 조회하려는 학습 ID가 변경되거나 다시 시도 버튼을 누르면 데이터 요청을 다시 수행합니다.

컴포넌트가 사라지거나 이전 요청이 불필요해진 경우에는 cleanup 함수의 cancelled 값을 이용해 이전 요청 결과가 상태에 반영되지 않도록 처리했습니다.

## 14. 비동기 데이터 처리 및 공통 UI

Supabase에 데이터를 요청할 때 발생하는 비동기 상태를 React state로 관리했습니다.

| 상태 | 판단 조건 | 화면 구성 |
|---|---|---|
| 로딩 | loading이 true인 경우 | Loading 컴포넌트 표시 |
| 성공 | 데이터 요청이 성공한 경우 | 학습 카드 및 상세 정보 표시 |
| 실패 | error 값이 존재하는 경우 | ErrorState 컴포넌트 표시 |
| 빈 상태 | 조회 결과가 없거나 필터링 결과가 없는 경우 | EmptyState 컴포넌트 표시 |

대시보드, 학습 목록, 상세 및 수정 페이지에서 Loading과 ErrorState를 공통으로 사용합니다.

EmptyState는 학습 목록의 필터링 결과가 없는 경우, 특정 학습 데이터가 존재하지 않는 경우 등에 재사용됩니다.

데이터 요청에 실패했을 때 다시 시도 버튼을 클릭하면 requestVersion 상태가 변경되고 useEffect가 다시 실행되어 데이터를 조회합니다.

등록 및 수정 폼에서는 학습 제목, 학습 내용, 목표일을 필수 입력값으로 검증합니다. 검증 실패 시 입력 필드 근처에 에러 메시지를 표시하고 제출을 중단합니다.

요청이 진행되는 동안 submitting 상태를 true로 변경하여 버튼을 비활성화하고 저장 중이라는 문구를 표시합니다. 요청 실패 시에는 입력 내용을 유지하면서 ErrorState를 표시합니다.

## 15. 사용자 이벤트와 상태 변경 및 렌더링

사용자 이벤트가 React 상태 변경으로 이어지고, 변경된 상태에 따라 화면이 다시 렌더링되도록 구현했습니다.

| 사용자 이벤트 | 상태 변경 | 화면 변화 |
|---|---|---|
| 학습 제목 입력 | setForm() | 입력 필드 값 변경 |
| 학습 분류 선택 | setCategory() | 선택한 분류의 학습 카드만 표시 |
| 잘못된 폼 제출 | setErrors() | 필수값 검증 에러 메시지 표시 |
| 등록 및 수정 버튼 클릭 | setSubmitting(true) | 제출 버튼 비활성화 및 저장 중 표시 |
| 데이터 조회 성공 | setStudies() 또는 setStudy() | 목록 또는 상세 정보 표시 |
| 다시 시도 버튼 클릭 | setRequestVersion() | 데이터 재조회 및 로딩 화면 표시 |

예를 들어 학습 목록에서 사용자가 자격증 분류를 선택하면 onChange 이벤트가 실행되고 setCategory를 통해 상태가 변경됩니다.

StudyList가 다시 렌더링되면서 filter 함수가 새로운 category 값을 기준으로 실행되고, 필터링된 데이터를 StudyCard의 props로 전달하여 화면에 표시합니다.

## 16. 라우팅부터 렌더링까지의 동작 흐름

### 학습 상세 조회

1. 사용자가 학습 카드의 상세 보기 버튼을 클릭합니다.
2. React Router의 Link를 통해 /studies/:id로 이동합니다.
3. App.jsx에서 StudyDetail 컴포넌트를 렌더링합니다.
4. useParams를 사용하여 URL의 ID를 가져옵니다.
5. useStudyDetail(id)에서 useEffect가 실행됩니다.
6. Supabase에 해당 ID의 데이터를 요청합니다.
7. 요청 결과에 따라 study와 loading 상태가 변경됩니다.
8. 변경된 상태에 따라 상세 정보가 화면에 렌더링됩니다.

### 학습 등록

1. /studies/new 경로로 이동합니다.
2. StudyCreate에서 StudyForm 컴포넌트를 렌더링합니다.
3. 사용자의 입력에 따라 form state가 변경됩니다.
4. 등록 버튼을 누르면 필수 입력값을 검사합니다.
5. 검증에 성공하면 onSubmit으로 전달받은 handleCreate 함수를 호출합니다.
6. submitting 상태를 변경하고 Supabase에 데이터 등록을 요청합니다.
7. 등록에 성공하면 navigate를 이용해 해당 학습 상세 페이지로 이동합니다.
8. 요청에 실패하면 에러 메시지를 표시합니다.

이 과정에서 라우팅, 컴포넌트, 상태, 이벤트 및 렌더링이 연결되는 React의 동작 방식을 확인했습니다.

## 17. Supabase 선택 이유 및 문제 해결 경험

이번 프로젝트의 핵심 목표는 백엔드 서버 구축보다 React의 상태 관리와 컴포넌트 설계를 학습하는 것이었습니다.

Supabase는 PostgreSQL 기반 데이터베이스와 API, 인증 등의 기능을 제공하므로 별도의 백엔드 서버를 개발하지 않고 React에서 원격 데이터 CRUD를 구현할 수 있다는 점에서 선택했습니다.

개발 과정에서 다음과 같은 문제를 경험했습니다.

첫째, 로컬 임시 데이터에서 원격 데이터로 변경하면서 요청 결과가 즉시 반환되지 않는 비동기 처리 과정을 고려하게 되었습니다. 이를 해결하기 위해 loading, error, studies 상태를 분리하고 커스텀 훅을 구현했습니다.

둘째, 데이터 등록 과정에서 익명 인증이 비활성화되어 요청이 실패하는 문제가 발생했습니다. Supabase의 Anonymous Sign-Ins 기능을 활성화하고, RLS 정책을 이용하여 사용자가 자신이 등록한 데이터만 수정하거나 삭제할 수 있도록 구성했습니다.

셋째, Vercel 배포 후 대시보드가 표시되지 않는 문제가 발생했습니다. 개발자 도구의 Console을 통해 undefined 상태에서 category에 접근하는 오류를 확인했습니다. StatCard 컴포넌트에 잘못 작성된 코드를 수정하고 GitHub에 다시 업로드하여 문제를 해결했습니다.

이러한 과정을 통해 데이터베이스 연동뿐만 아니라 비동기 상태 처리, 접근 권한 설정 및 컴포넌트 간 props 전달의 중요성을 확인했습니다.

## 18. 배포 환경 기능 검증

테스트 환경: Vercel 배포 서비스

### 학습 대시보드

![대시보드](docs/screenshots/1.dashboard.png)

### 학습 목록 조회

![학습 목록](docs/screenshots/2.study-list.png)

### 학습 등록 및 상세 조회

![등록 폼](docs/screenshots/3.study-create.png)

![등록 결과](docs/screenshots/4.study-detail.png)

### 학습 수정

![수정 폼](docs/screenshots/5.study-edit.png)

![수정 결과](docs/screenshots/6.update-result.png)

### 학습 삭제

![삭제 확인](docs/screenshots/7.delete-confirm.png)

![삭제 결과](docs/screenshots/8.delete-result.png)

### 유효성 검사 및 빈 상태

![유효성 검사](docs/screenshots/9.validation.png)

![빈 상태](docs/screenshots/10.empty-state.png)

### 배포 환경 API 동작 로그

Vercel 배포 환경에서 Chrome 개발자 도구의
Network 탭을 활용하여 Supabase API 요청 및
응답 상태를 확인했습니다.

#### 조회 (GET)
![조회 로그](docs/screenshots/11.network-read.png)

#### 등록 (POST)
![등록 로그](docs/screenshots/12.network-create.png)

#### 수정 (PATCH)
![수정 로그](docs/screenshots/13.network-update.png)

#### 삭제 (DELETE)
![삭제 로그](docs/screenshots/14.network-delete.png)

### 배포 환경 CRUD 테스트 결과

Vercel에 배포된 서비스에서 직접 CRUD 기능을
테스트하여 정상 동작을 확인했습니다.

| 테스트 항목 | 확인 결과 | 판정 |
|---|---|---|
| 목록 조회 | 학습 데이터 정상 출력 | PASS |
| 상세 조회 | 선택한 학습 정보 정상 출력 | PASS |
| 등록 | 신규 데이터 저장 및 목록 반영 | PASS |
| 수정 | 변경된 학습 정보 정상 반영 | PASS |
| 삭제 | 선택한 데이터 삭제 및 목록 갱신 | PASS |
| 유효성 검증 | 필수값 누락 시 에러 표시 | PASS |
| 빈 상태 | 데이터가 없을 때 안내 표시 | PASS |