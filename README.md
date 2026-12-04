# SpeakRussian

한국어 사용자를 위한 러시아어 회화 학습 PWA입니다. Speak 시리즈의 공통 기준을 따르며, 표준 러시아어와 `вы`, 키릴 문자·강세 IPA 중심으로 생활·여행·직장·비즈니스 상황을 8권 160과로 다룹니다.

## 유틸리티

아래 명령은 프로젝트의 [app](app/) 폴더에서 실행합니다. 전체 명령은 [package.json](app/package.json)에 있습니다.

| 명령 | 용도 |
|---|---|
| `npm run dev` | 로컬 개발 서버를 시작한다. |
| `npm run verify:content` | 교재 원고와 편성표의 일치 여부 및 콘텐츠 구조를 검사한다. |
| `npm run verify:wordbook` | 과별 단어 데이터의 구조를 검사한다. |
| `npm run sync:curriculum` | 과 편성과 수록 원고를 바탕으로 편성표를 다시 쓴다. |
| `npm run build` | 교재·사전(`Doc/Dictionary`) 데이터를 생성하고 타입 검사와 프로덕션 빌드를 실행한다. |
| `npm run verify:pwa` | PWA 구성과 빌드 결과를 검사한다. |

## 현재 상태

- 단계: **원고 160과·앱·단어장·Pages 배포 완료**
- 교재: 8권 160과 완성
- 앱: Speak 시리즈 공통 PWA. 본문 단어를 선택하면 `Doc/Dictionary` 기반 단어 시트(읽기·뜻·출처, 다의어/출처 접기)를 표시한다.
- 단어장: `Doc/Dictionary` 6,325개(draft, 원어민 검수 전). 빌드 시 `app/public/data/dict-*.json`으로 변환한다.
- 배포: https://mykim711231.github.io/SpeakRussian/

## 시리즈 문서

- [시리즈 공통 기준](Doc/SPEAK_SERIES.md)
- [설계서](Doc/_design.md)
- [전체 편성표](Doc/curriculum.md)
- [문법 목차](Doc/Grammar/README.md)
- [과 템플릿](Doc/Markdown/_template.md)
- [음성 기준](Doc/voice-tts.md)
- [사전 원본](Doc/Dictionary/)

## 콘텐츠 기준

- 표준 러시아어(ru-RU)를 기준으로 하며 `вы` 존댓말을 사용합니다.
- 키릴 문자 원문 + 강세를 포함한 IPA + 한국어 번역을 제시합니다.
- 격식·비격식 표현을 구분합니다.

## 로컬 실행

Node.js 22.12 이상에서 `app`으로 이동한 뒤 `npm ci`, `npm run verify:content`, `npm run build`, `npm run verify:pwa`를 실행합니다. 개발 서버는 `npm run dev`로 시작하고 주소의 /SpeakRussian/ 경로를 엽니다.

## 라이선스

- 코드: MIT (앱 구현 시)
- 학습 콘텐츠: 직접 검수·편집해 제공합니다. 오류는 이슈로 알려 주세요.
- 음성: 기기·브라우저 음성과 앱의 음성 설정을 사용합니다. 공개·수익화 전에 이용 조건을 확인합니다.
- 외부 사전을 도입할 경우 출처와 라이선스를 `Doc/Dictionary/`에 기록합니다.
