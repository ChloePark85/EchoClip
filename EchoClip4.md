# Data Model Planning Worksheet for EchoClip

## 1. 시스템의 핵심 엔터티(Entities)
- **Audio**: 업로드된 오디오 콘텐츠
- **Highlight**: 오디오에서 추출된 하이라이트 구간
- **Image**: 하이라이트별 생성된 이미지
- **Video**: 오디오, 이미지, 자막을 합성해 생성된 쇼츠 영상
- **User**: 플랫폼 사용자(Admin, Editor)

---

## 2. 각 엔터티의 필드 정의

### **Audio**
- `id` (UUID)
- `title` (string)
- `description` (text, nullable)
- `file_url` (string, S3 경로)
- `duration` (integer, 초 단위)
- `language` (string, e.g., "ko", "en")
- `tags` (array, nullable)
- `owner_id` (foreign key to User)
- `status` (enum: uploaded, processed, error)
- `created_at` (timestamp)
- `updated_at` (timestamp)

---

### **Highlight**
- `id` (UUID)
- `audio_id` (foreign key to Audio)
- `start_time` (float, 초 단위)
- `end_time` (float, 초 단위)
- `transcript` (text, 하이라이트 구간 대사)
- `summary` (string, 자동 요약문)
- `status` (enum: auto_generated, edited)
- `created_at` (timestamp)
- `updated_at` (timestamp)

---

### **Image**
- `id` (UUID)
- `highlight_id` (foreign key to Highlight)
- `image_url` (string, S3 경로)
- `prompt` (text, 자동 생성된 이미지 프롬프트)
- `model_used` (enum: dalle, sd15, gemini, custom)
- `status` (enum: generated, uploaded, failed)
- `created_at` (timestamp)
- `updated_at` (timestamp)

---

### **Video**
- `id` (UUID)
- `audio_id` (foreign key to Audio)
- `highlight_id` (foreign key to Highlight, nullable)
- `thumbnail_url` (string, 썸네일 이미지)
- `video_url` (string, S3 경로)
- `aspect_ratio` (enum: 9_16, 16_9, 1_1)
- `caption_style` (json, 폰트/색상/위치 등)
- `status` (enum: rendering, completed, failed)
- `created_at` (timestamp)
- `updated_at` (timestamp)

---

### **User**
- `id` (UUID)
- `email` (string)
- `password_hash` (string)
- `name` (string)
- `role` (enum: admin, editor)
- `status` (enum: active, inactive)
- `last_login` (timestamp)
- `created_at` (timestamp)
- `updated_at` (timestamp)

---

## 3. 엔터티 간 관계

- One **User** → Many **Audios**
- One **Audio** → Many **Highlights**
- One **Highlight** → Many **Images**
- One **Highlight** → One **Video** (주요 하이라이트 기준)
- One **Audio** → Many **Videos** (하이라이트별 쇼츠 생성 가능)

---

## 4. CRUD 작업 정의

| Entity | Create | Read | Update | Delete |
|--------|--------|------|--------|--------|
| Audio | ✅ (Admin/Editor) | ✅ (권한 사용자) | ✅ (Admin/Editor) | ✅ (Admin만) |
| Highlight | ✅ (자동 생성 및 수동 추가) | ✅ (권한 사용자) | ✅ (Editor) | ✅ (Editor) |
| Image | ✅ (AI 생성 또는 수동 업로드) | ✅ | ✅ (Editor) | ✅ |
| Video | ✅ (Editor) | ✅ | ❌ (설정만 변경) | ✅ (Admin만) |
| User | ✅ (Admin) | ✅ (본인/관리자) | ✅ | ❌ (비활성화만 가능) |

---

## 5. 규칙 및 제약 조건

- **Audio**
  - 파일은 MP3, WAV 등 허용 포맷만 업로드 가능
  - 하나의 Audio는 여러 하이라이트 및 쇼츠를 가질 수 있음

- **Highlight**
  - 하이라이트 구간은 오디오 길이를 초과할 수 없음
  - 구간 겹침 허용(다중 쇼츠 시나리오 지원)
  - 자동 생성된 구간은 사용자 편집 가능

- **Image**
  - 각 하이라이트마다 최소 1개의 이미지 필요
  - AI 이미지 생성 실패 시 수동 업로드로 대체 가능

- **Video**
  - 오디오, 이미지, 자막 데이터가 모두 있어야 생성 가능
  - 생성 실패 시 자동 재시도, 3회 이상 실패 시 상태 `failed` 처리
  - 쇼츠 비율(9:16) 기본값, 다른 비율은 옵션

- **User**
  - MVP 단계에서는 `admin`과 `editor` 두 가지 역할만 존재
  - 모든 리소스는 해당 사용자의 워크스페이스 단위로 접근 제한

---

## 요약
- MVP는 단순한 5개 엔터티(Audios, Highlights, Images, Videos, Users)로 구성
- 역할은 **Admin**과 **Editor** 두 개만 지원
- 핵심은 **오디오 → 하이라이트 → 이미지 → 쇼츠 영상**의 자동화 파이프라인 구축