# AI OFFICE · 나의 AI 연구소 (v1.0)

ChatGPT, Claude 등 기존 대화의 링크를 가상 사무실에 연결하는 개인 업무 포털입니다. AI API 호출, 실제 AI 실행 상태 추적, 대화 내용 수집은 하지 않습니다. 기존 채팅은 원래 서비스에서 로그인하여 이어갑니다.

## 1. 바로 사용
`index.html`을 Chrome/Edge에서 열면 사용 가능합니다. 사무실 선택 → 직원 클릭 → 기존 채팅 URL 붙여넣기 → 저장 → 기존 대화 열기. 대화의 공유 링크 대신 로그인한 상태의 원래 대화 주소를 사용하세요. 상태와 메모는 직접 기록합니다. 브라우저 저장소가 지워질 수 있으므로 백업 메뉴로 JSON을 보관하세요. 실제 대화 내용은 백업에 포함되지 않습니다.

## 2. GitHub + Vercel 배포
1. GitHub에서 `ai-office`라는 새 저장소(Private 권장)를 생성합니다.
2. ZIP을 풀고 `index.html`, `README.md`, `supabase.sql`을 저장소 루트에 업로드하고 커밋합니다.
3. Vercel에서 Add New → Project → 방금 만든 GitHub 저장소를 Import 합니다.
4. Framework Preset = Other, Root Directory = 저장소 루트, Build Command 없음, Output Directory 기본값(루트에 index.html). Deploy를 누릅니다. 정적 사이트이며 별도 서버/빌드/AI API 키가 필요하지 않습니다.
5. 배포된 주소로 접속합니다. 로컬 파일에서 먼저 작업했다면 백업 내보내기 후 새 주소에서 가져오기 해야 합니다(브라우저 저장소는 주소별로 분리됩니다).

## 3. Supabase 연결 (선택)
다른 PC에서도 사무실 정보가 필요할 때 연결하세요. 실제 AI 대화는 기존 서비스에 그대로 남습니다.
1. Supabase에서 새 프로젝트 생성 → SQL Editor에서 `supabase.sql` 실행.
2. Authentication → Users에서 본인 이메일/비밀번호 계정을 생성하고 이메일을 확인된 상태로 설정합니다. 개인용이라면 Authentication 설정에서 공개 신규 가입을 비활성화하는 것을 권장합니다.
3. 프로젝트 Connect 또는 Settings의 API Keys에서 Project URL과 **Publishable key**(또는 기존 anon key)를 확인합니다. secret/service_role 키를 사용하거나 공유하면 안 됩니다.
4. AI OFFICE 화면의 설정에서 URL, 공개 키를 입력하고 연결 설정 저장 → 계정 로그인.
5. 처음에는 클라우드에 저장. 다른 PC에서 동일한 Supabase 설정 및 로그인 후 클라우드 불러오기. 이미 클라우드에 자료가 있다면 먼저 불러온 뒤 편집합니다. 수동 동기화이며 마지막 저장이 기존 내용을 교체합니다. 동시 편집/충돌 병합은 지원하지 않습니다.
6. 배포본에 공개 URL과 publishable key를 기본 입력하려면 index.html 상단 스크립트의 DEFAULT_CLOUD를 변경합니다. RLS는 반드시 유지하세요. 비밀 키를 코드에 넣지 마세요.

## 데이터/보안
- 로그인하지 않아도 로컬 모드로 사용할 수 있고 배포 주소 자체는 공개될 수 있습니다. 개인 데이터는 방문자에게 기본 제공되지 않습니다. Supabase RLS는 로그인 사용자 자신의 행에만 접근하도록 설정합니다.
- 로컬 데이터는 현재 브라우저 프로필에 남고 로그아웃해도 삭제되지 않습니다. 공유 PC에는 저장하지 마세요. 필요 시 백업 후 사이트 데이터 삭제를 하세요.
- 기존 대화 접근 권한은 ChatGPT/Claude가 관리합니다. 앱은 해당 링크만 보관하며 인증 정보를 수집하지 않습니다. Supabase 로그인은 Supabase로 전송됩니다. 업무 정보는 클라우드 저장 시에만 데이터베이스로 전송됩니다.
- 향후 확장: 프로젝트별 여러 링크, 업무 이력, 파일 연결, 자동 동기화, 실제 AI 에이전트 API 연동.
