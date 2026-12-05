# SpeakRussian 작업 안내

- [PWA 공통 기준](Doc/PWA_STANDARD.md), [시리즈 공통 기준](Doc/SPEAK_SERIES.md), [설계서](Doc/_design.md)를 먼저 확인합니다.
- 교재 원본은 Doc/Markdown, 사전 원본은 Doc/Dictionary/dict-*.md입니다. 레슨 ID를 유지하고 `app/public/data`는 `npm run build:content`로 만듭니다.
- 앱 코드는 speak-create 템플릿에서 생성됩니다. 공통 화면은 템플릿에서 고치고, 이 앱에는 언어 값(`app/src/lang/`)만 둡니다.
- 단어장 표준(읽기·한글 뜻·단어 음성)을 지키고, 전문가 검증 전 상태는 화면에 "원어민 및 전문가 미검증"으로 표시합니다.
- GitHub 작업 계정은 mykim711231입니다. 상위 AGENTS.md가 있으면 함께 따릅니다.
