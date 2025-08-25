# System Footprint & URL Map for EchoClip (with Image Generation)

## 1. 주요 흐름 (Key Flows)
- **Audio Upload & Management**: 기존 오디오 업로드 및 분류
- **Highlight Detection**: 오디오에서 흥미 구간 자동 추출
- **Image Generation**: 하이라이트별 이미지 자동 생성 (AI 기반 or 선택형)
- **Shorts Video Generation**: 이미지 + 오디오 + 자막을 합성해 쇼츠 영상 생성
- **Publishing & Analytics**: SNS 업로드 및 성과 모니터링

---

## 2. 사용자가 방문할 URL/페이지
| Page Name | URL Path | Purpose | Access Level |
|-----------|----------|---------|--------------|
| Dashboard | `/` | 영상 생성 현황, 오디오 업로드 통계 | Admin/Editor |
| Audio Library | `/audios` | 오디오 목록 조회 및 분류 | Admin/Editor |
| Audio Detail | `/audios/:id` | 오디오별 상세 정보 및 작업 흐름 접근 | Admin/Editor |
| Highlight Editor | `/audios/:id/highlights` | 자동 추출 구간 편집 | Editor |
| Image Generator | `/audios/:id/highlights/:highlightId/image` | 하이라이트별 이미지 생성 및 선택 | Editor |
| Video Generator | `/audios/:id/video` | 영상 생성 설정 및 합성 | Editor |
| Video Library | `/videos` | 쇼츠 영상 목록 | Admin/Editor |
| Video Detail | `/videos/:id` | 영상 보기, 공유, SNS 업로드 | Admin/Editor |
| Templates | `/templates` | 자막, 이미지 스타일 템플릿 설정 | Admin |
| Upload Audio | `/upload` | 오디오 업로드 | Admin/Editor |
| Workspace | `/workspace` | 팀 프로젝트 관리 | Admin/Editor |
| Settings | `/settings` | 계정 및 기본 설정 | Admin |
| Login | `/login` | 로그인 | Public |
| Signup | `/signup` | 계정 생성 | Public |

---

## 3. 각 페이지에서 허용되는 기능

### Audio Detail (`/audios/:id`)
- 오디오 메타데이터 보기
- 하이라이트, 이미지, 영상 작업 단계별 진입

### Highlight Editor (`/audios/:id/highlights`)
- 자동 추출 구간 보기
- 구간 수정, 병합, 삭제
- 자막 초안 편집

### Image Generator (`/audios/:id/highlights/:highlightId/image`)
- AI 이미지 생성 프롬프트 자동 생성
- 프롬프트 수정 및 재생성
- 이미지 1~3개 제안 + 수동 업로드 옵션
- 선택된 이미지 저장

### Video Generator (`/audios/:id/video`)
- 자막 스타일, 템플릿 적용
- 배경 이미지 자동 연결
- 영상 미리보기 및 생성

---

## 4. 이미지 생성 특징
- **자동 프롬프트 생성**: 자막 텍스트 기반으로 시각화 키워드 생성
- **AI 모델 지원**: DALL·E, SD1.5, Gemini 등 선택 가능
- **다국어 대응**: 한글, 영어 등 자막 언어 기반 시각화
- **캐릭터 스타일 유지**: 반복 생성용 캐릭터 토큰/LoRA 적용 가능
- **수동 대체**: 외부에서 만든 이미지도 업로드 가능

---

## 5. 사용자 역할 및 권한
| Role | 권한 |
|------|------|
| Admin | 전체 설정, 사용자 관리, 템플릿 편집 |
| Editor | 오디오/이미지/영상 생성 전체 권한 |
| Collaborator | 코멘트/피드백 가능 |
| Viewer | 결과물 보기 전용 |
| Analyst | 콘텐츠별 SNS 통계 확인 가능 |

---

## 6. 예외 상황 및 에러 처리
- **Image Generation Error**: 프롬프트 재작성 유도 및 재시도
- **No Highlight Detected**: 수동 구간 지정 유도
- **Unsupported Audio Format**: 업로드 전 포맷 안내
- **Image Upload Fail**: 이미지 캐시 or 네트워크 에러 시 복구 옵션
- **Video Render Fail**: 에러 로그 및 재시도 버튼 제공
- **SNS Upload API Error**: 상태 표시 및 수동 공유 안내