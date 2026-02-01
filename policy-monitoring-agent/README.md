# Policy Monitoring Agent

AI & Moderation 정책 동향을 자동으로 모니터링하고 분석하는 도구입니다.

## 🚀 로컬에서 실행하기

```bash
# 패키지 설치
npm install

# 개발 서버 시작
npm start
```

브라우저에서 http://localhost:3000 으로 접속하세요.

## 📦 Vercel로 배포하기

### 1단계: GitHub에 업로드

```bash
# Git 초기화
git init

# 모든 파일 추가
git add .

# 커밋
git commit -m "Initial commit"

# GitHub 저장소 연결 (YOUR_GITHUB_USERNAME을 본인 계정명으로 변경)
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/policy-monitoring-agent.git

# 푸시
git branch -M main
git push -u origin main
```

### 2단계: Vercel 배포

1. https://vercel.com 접속
2. "Sign Up" → GitHub 계정으로 로그인
3. "New Project" 클릭
4. `policy-monitoring-agent` 저장소 선택
5. "Deploy" 클릭
6. 완료! 🎉

배포 후 `https://your-project-name.vercel.app` 같은 URL이 생성됩니다.

## 📝 기능

- ✅ AI 규제 및 정책 동향 자동 검색
- ✅ 웹 검색 결과 자동 분석
- ✅ 구조화된 리포트 생성
- ✅ 영향도 분석 (High/Medium/Low)
- ✅ 실행 가능한 권장사항 제공

## 🛠️ 기술 스택

- React 18
- Tailwind CSS
- Claude API (웹 검색 및 분석)
- Lucide React (아이콘)
