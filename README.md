<div align="center">

# 🎮 Game Upgrade Leaderboard

### 실시간 리더보드 기능을 갖춘 인크리멘탈 RPG 게임

[![Backend](https://img.shields.io/badge/Backend-Koa%202-6B4FD3?style=for-the-badge&logo=node.js&logoColor=white)](https://koajs.com/)
[![Frontend](https://img.shields.io/badge/Frontend-Vue%202-42B883?style=for-the-badge&logo=vue.js&logoColor=white)](https://vuejs.org/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

**강화 시스템** • **던전 탐험** • **실시간 랭킹** • **이벤트 밸런싱**

[시작하기](#-빠른-시작) • [API 문서](#-api-한눈에-보기) • [배포 가이드](#-배포-팁)

---

</div>

## 📋 목차

- [프로젝트 소개](#-프로젝트-소개)
- [주요 기능](#-주요-기능)
- [기술 스택](#-기술-스택)
- [프로젝트 구조](#-프로젝트-구조)
- [빠른 시작](#-빠른-시작)
- [API 문서](#-api-한눈에-보기)
- [환경 변수](#-환경-변수)
- [개발 가이드](#-개발-가이드)
- [배포 가이드](#-배포-팁)
- [문제 해결](#-문제-해결)

---

## 🎯 프로젝트 소개

**Game Upgrade Leaderboard**는 Koa 2 기반의 백엔드 API와 Vue 2로 구현된 프론트엔드를 통합한 인크리멘탈 RPG 게임입니다.
플레이어는 던전을 탐험하고, 장비를 강화하며, 다른 플레이어들과 랭킹을 겨루게 됩니다.

### 💡 특징

- 🇰🇷 **완전한 한글 지원** - 모든 UI와 메시지가 한글로 제공됩니다
- ⚡ **빠른 개발 환경** - 최소한의 설정으로 즉시 시작 가능
- 🎨 **이벤트 모드** - 손쉬운 밸런스 조정으로 이벤트 진행에 최적화
- 📊 **실시간 리더보드** - 인메모리 방식의 빠른 랭킹 시스템

---

## 🚀 주요 기능

### 게임 시스템
- **💎 장비 강화 시스템** - 확률 기반의 강화 메커니즘
- **🗺️ 던전 탐험** - 다양한 난이도의 던전 콘텐츠
- **⚔️ 전투 시스템** - 자동 전투 및 실시간 피드백
- **🎁 아이템 획득** - 등급별 아이템 드랍 시스템

### 리더보드 API
- **📝 점수 등록** - 플레이어 기록 업서트 방식 저장
- **🏆 순위 조회** - 다중 정렬 기준의 랭킹 시스템
- **🔄 데이터 초기화** - 이벤트 전후 리셋 기능
- **💚 헬스체크** - 서버 상태 모니터링

### 캐릭터 관리
- **👤 캐릭터 생성** - 한글/영문/숫자 검증
- **📊 정보 조회** - 플레이어 데이터 관리
- **🕐 로그인 추적** - 최종 접속 시간 갱신

---

## 🛠 기술 스택

<div align="center">

### Backend

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Koa](https://img.shields.io/badge/Koa%202-6B4FD3?style=for-the-badge)
![Sequelize](https://img.shields.io/badge/Sequelize-52B0E7?style=for-the-badge&logo=sequelize&logoColor=white)

### Frontend

![Vue.js](https://img.shields.io/badge/Vue.js%202-42B883?style=for-the-badge&logo=vue.js&logoColor=white)
![Vuex](https://img.shields.io/badge/Vuex-42B883?style=for-the-badge&logo=vue.js&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=for-the-badge&logo=axios&logoColor=white)

</div>

---

## 🗂 프로젝트 구조

```
game_upgrade/
├── 📁 backend/                  # Koa 2 백엔드 서버
│   ├── app.js                   # 서버 엔트리 포인트
│   ├── 📁 app/
│   │   ├── 📁 api/v1/          # API 라우터
│   │   │   ├── leaderboard.js  # 리더보드 엔드포인트
│   │   │   ├── character.js    # 캐릭터 관리
│   │   │   └── userInfo.js     # 사용자 정보
│   │   ├── 📁 middlewares/     # Koa 미들웨어
│   │   └── 📁 models/          # Sequelize 모델
│   ├── 📁 core/                # 초기화 관리자
│   └── 📁 config/              # 환경 설정
│
├── 📁 frontend/                # Vue 2 클라이언트
│   ├── 📁 src/
│   │   ├── 📁 api/             # API 래퍼
│   │   │   └── leaderboard.js  # 리더보드 API
│   │   ├── 📁 assets/          # 정적 자원
│   │   ├── 📁 components/      # Vue 컴포넌트
│   │   ├── 📁 config/          # 게임 설정
│   │   │   └── eventBalance.js # 이벤트 밸런싱
│   │   ├── 📁 store/           # Vuex 상태 관리
│   │   └── 📁 views/           # 페이지 컴포넌트
│   └── 📁 dist/                # 빌드 결과물
│
├── 📁 web-bundles/             # 배포 번들 (gitignore)
├── .gitignore
└── README.md                    # 프로젝트 문서
```

---

## ⚙️ 빠른 시작

### 📋 사전 요구사항

- **Node.js** 14.x 이상
- **npm** 6.x 이상
- (선택) MySQL 5.7+ (영속 저장소 사용 시)

### 🔧 설치 및 실행

#### 1️⃣ Backend 서버 시작

```bash
# 백엔드 디렉터리로 이동
cd backend

# 의존성 설치
npm install

# 서버 시작 (기본 포트: 3000)
npm start

# 또는 포트 지정
PORT=3000 npm start
```

서버가 정상적으로 시작되면:
```
[leaderboard] 서버가 포트 3000에서 실행 중입니다.
```

#### 2️⃣ Frontend 개발 서버 시작

```bash
# 프론트엔드 디렉터리로 이동
cd frontend

# 의존성 설치
npm install --legacy-peer-deps --ignore-scripts

# 개발 서버 시작 (http://localhost:8080)
npm run serve
```

#### 3️⃣ Production 빌드

```bash
cd frontend

# 프로덕션 빌드 생성
npm run build

# dist/ 폴더에 빌드 결과물이 생성됩니다
```

### ✅ 동작 확인

```bash
# 백엔드 헬스체크
curl http://localhost:3000/api/leaderboard/health

# 응답 예시
{"status":"ok","message":"Leaderboard service is running"}
```

---

## 📡 API 한눈에 보기

### 리더보드 API

| Method | Endpoint | 설명 | Request Body |
|--------|----------|------|--------------|
| `POST` | `/api/leaderboard/score` | 점수 기록 업서트 | `{ nickname, bestFloor, maxEnhanceLevel, bestItemName, bestItemTier, bestItemPower }` |
| `GET` | `/api/leaderboard/list` | 랭킹 목록 조회 | Query: `?limit=20` |
| `POST` | `/api/leaderboard/reset` | 랭킹 초기화 | - |
| `GET` | `/api/leaderboard/health` | 상태 확인 | - |

### 캐릭터 API

| Method | Endpoint | 설명 | Request Body |
|--------|----------|------|--------------|
| `POST` | `/api/character/create` | 캐릭터 생성/로그인 | `{ name }` |
| `GET` | `/api/character/info/:name` | 캐릭터 정보 조회 | - |

### 🧪 API 테스트 예제

```bash
# 1. 점수 기록
curl -X POST http://localhost:3000/api/leaderboard/score \
  -H 'Content-Type: application/json' \
  -d '{
    "nickname": "용사",
    "bestFloor": 50,
    "maxEnhanceLevel": 20,
    "bestItemName": "전설의 검",
    "bestItemTier": "전설",
    "bestItemPower": 15000
  }'

# 2. 상위 10명 조회
curl 'http://localhost:3000/api/leaderboard/list?limit=10'

# 3. 랭킹 초기화
curl -X POST http://localhost:3000/api/leaderboard/reset

# 4. 캐릭터 생성
curl -X POST http://localhost:3000/api/character/create \
  -H 'Content-Type: application/json' \
  -d '{"name": "테스터"}'
```

---

## 🔩 환경 변수

### Backend (.env)

| 변수 | 설명 | 기본값 |
|------|------|--------|
| `PORT` | 백엔드 서버 포트 (충돌 시 자동 +1 재시도) | `3000` |
| `DB_NAME` | MySQL 데이터베이스 이름 | `idleGame` |
| `DB_USER` | 데이터베이스 사용자명 | `root` |
| `DB_PASSWORD` | 데이터베이스 비밀번호 | `root` |
| `DB_HOST` | 데이터베이스 호스트 | `localhost` |
| `DB_PORT` | 데이터베이스 포트 | `3306` |

### Frontend (.env.local)

| 변수 | 설명 | 기본값 |
|------|------|--------|
| `VUE_APP_BACKEND_URL` | 백엔드 API 기본 URL | `http://localhost:3000` |

**예시 (.env.local):**
```bash
VUE_APP_BACKEND_URL=http://localhost:3000
```

---

## 💻 개발 가이드

### 🎨 이벤트 밸런싱 조정

게임의 밸런스를 조정하려면 `frontend/src/config/eventBalance.js` 파일을 수정하세요:

```javascript
export const EVENT_MULTIPLIERS = {
  GOLD: 2.0,        // 골드 획득량 2배
  EXP: 1.5,         // 경험치 1.5배
  DROP_RATE: 1.3,   // 아이템 드랍률 1.3배
  ENHANCE: 1.2      // 강화 성공률 1.2배
}

export const DUNGEON_UNLOCK_LEVEL = 5  // 무한던전 언락 레벨
```

### 🔌 백엔드 아키텍처

- **자동 라우터 등록**: `backend/core/init.js`가 `app/api` 하위의 모든 라우터를 자동 탐색
- **포트 충돌 처리**: 최대 5회까지 자동으로 다음 포트 시도
- **글로벌 예외 처리**: `app/middlewares/exceptions.js`에서 일관된 오류 응답 제공
- **CORS 설정**: 모든 origin 허용 (프로덕션에서는 수정 필요)

### 🎮 프론트엔드 구조

- **Vuex Store**: `src/store.js`에서 게임 상태 중앙 관리
- **API 래퍼**: `src/api/leaderboard.js`에서 fetch 기반 API 호출
- **컴포넌트**: `src/views/`에 던전, 강화, 리더보드 패널 모듈화
- **폴링 시스템**: 리더보드 주기적 새로고침 (5초 간격)

---

## 📦 배포 팁

### Frontend (정적 호스팅)

**Netlify / Vercel / GitHub Pages:**

```bash
cd frontend
npm run build

# dist/ 폴더를 호스팅 서비스에 업로드
```

**환경 변수 설정:**
- Netlify: Site settings → Build & deploy → Environment
- Vercel: Project Settings → Environment Variables

```
VUE_APP_BACKEND_URL=https://your-api-domain.com
```

### Backend (Node.js 서버)

**PM2를 사용한 배포:**

```bash
npm install -g pm2

cd backend
pm2 start app.js --name game-api
pm2 save
pm2 startup  # 부팅 시 자동 시작
```

**Docker를 사용한 배포:**

```dockerfile
# Dockerfile 예시
FROM node:14-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["node", "app.js"]
```

```bash
docker build -t game-upgrade-backend .
docker run -d -p 3000:3000 --name game-api game-upgrade-backend
```

### 🔒 보안 권장사항

- [ ] CORS 설정에서 허용할 origin 명시적으로 지정
- [ ] 환경 변수로 민감한 정보 관리 (DB 비밀번호, 시크릿 키)
- [ ] Rate limiting 미들웨어 추가 (예: koa-ratelimit)
- [ ] HTTPS 사용 (프로덕션 필수)
- [ ] 입력 검증 강화

---

## 🐛 문제 해결

### 백엔드 서버가 시작되지 않아요

**포트가 이미 사용 중인 경우:**
```bash
# 사용 중인 프로세스 확인 (Mac/Linux)
lsof -i :3000

# 프로세스 종료
kill -9 [PID]

# 또는 다른 포트 사용
PORT=3001 npm start
```

### Frontend가 백엔드에 연결되지 않아요

**CORS 오류:**
- 백엔드 `app.js`의 CORS 설정 확인
- 브라우저 개발자 도구 콘솔에서 오류 메시지 확인

**환경 변수 미설정:**
```bash
# frontend/.env.local 파일 생성
echo "VUE_APP_BACKEND_URL=http://localhost:3000" > .env.local

# 개발 서버 재시작
npm run serve
```

### npm install 오류

**레거시 의존성 문제:**
```bash
# frontend에서
npm install --legacy-peer-deps --ignore-scripts

# 또는 Node.js 버전 확인
node -v  # 14.x 이상 권장
```

### 빌드 시 OpenSSL 오류

```bash
# package.json의 scripts에 이미 포함되어 있습니다
export NODE_OPTIONS="--openssl-legacy-provider"
npm run build
```

---

## 🧪 테스트 체크리스트

### Backend 테스트

- [ ] 서버 시작 및 헬스체크 응답
- [ ] 점수 등록 API 동작
- [ ] 랭킹 목록 조회 (정렬 확인)
- [ ] 랭킹 초기화 기능
- [ ] 캐릭터 생성 및 검증

### Frontend 테스트

- [ ] 게임 로딩 및 UI 표시
- [ ] 캐릭터 이름 입력 모달
- [ ] 던전 입장 및 전투
- [ ] 장비 강화 시스템
- [ ] 리더보드 패널 표시
- [ ] 점수 제출 및 랭킹 갱신

### 통합 테스트

- [ ] 프론트엔드 → 백엔드 API 통신
- [ ] 리더보드 실시간 업데이트
- [ ] 다중 정렬 기준 동작 확인
- [ ] 이벤트 밸런싱 적용 확인

---

## 📄 라이선스

이 프로젝트는 MIT 라이선스로 배포됩니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

---

## 🤝 기여하기

프로젝트에 기여하고 싶으시다면:

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📞 문의 및 지원

문제가 발생하거나 제안 사항이 있으시면:

- **Issues**: GitHub Issues에 등록해 주세요
- **Discussions**: 아이디어 공유 및 토론

---

<div align="center">

**⭐ 이 프로젝트가 도움이 되셨다면 Star를 눌러주세요!**

Made with ❤️ for game developers

</div>
