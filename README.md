# EchoClip 🎵➡️🎬

오디오 IP를 쇼츠 콘텐츠로 자동화하는 AI SaaS 플랫폼

## ✨ 주요 기능

- **🎵 오디오 자동 분석**: AI가 핵심 구간을 자동으로 추출하고 요약
- **🎬 자동 영상 생성**: 자막, 배경, 음성을 자동으로 합성하여 쇼츠 제작
- **🚀 빠른 배포**: SNS 플랫폼에 바로 업로드할 수 있는 포맷으로 출력
- **🎨 브랜드 유지**: 캐릭터 보이스와 브랜드 정체성 유지

## 🛠️ 기술 스택

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router 7
- **Database**: Supabase + Drizzle ORM
- **Payments**: Toss Payments
- **UI Components**: shadcn/ui

## 🚀 시작하기

### 1. 저장소 클론
```bash
git clone https://github.com/yourusername/echoclip.git
cd echoclip
```

### 2. 의존성 설치
```bash
npm install
```

### 3. 환경 변수 설정
```bash
cp env.example .env
# .env 파일을 편집하여 실제 값들을 입력하세요
```

### 4. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

## 📁 프로젝트 구조

```
src/
├── components/     # 재사용 가능한 UI 컴포넌트
├── pages/         # 페이지 컴포넌트
├── lib/           # 유틸리티 함수 및 설정
├── hooks/         # 커스텀 React 훅
└── types/         # TypeScript 타입 정의
```

## 🔧 사용 가능한 스크립트

- `npm run dev` - 개발 서버 실행
- `npm run build` - 프로덕션 빌드
- `npm run preview` - 빌드 결과 미리보기
- `npm run db:generate` - 데이터베이스 스키마 생성
- `npm run db:migrate` - 데이터베이스 마이그레이션
- `npm run db:studio` - Drizzle Studio 실행

## 🌟 주요 페이지

- **랜딩 페이지** (`/`) - 서비스 소개 및 CTA
- **로그인** (`/login`) - 사용자 인증
- **회원가입** (`/signup`) - 새 계정 생성
- **대시보드** (`/dashboard`) - 전체 현황 요약
- **오디오 라이브러리** (`/audios`) - 오디오 콘텐츠 관리
- **비디오 라이브러리** (`/videos`) - 생성된 쇼츠 관리

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

## 📞 연락처

프로젝트 링크: [https://github.com/yourusername/echoclip](https://github.com/yourusername/echoclip)

## 🙏 감사의 말

- [Tailwind CSS](https://tailwindcss.com/) - 아름다운 CSS 프레임워크
- [React](https://reactjs.org/) - 사용자 인터페이스 구축을 위한 JavaScript 라이브러리
- [Vite](https://vitejs.dev/) - 빠른 프론트엔드 빌드 도구
