# SpeakRussian

러시아어 회화 학습 PWA입니다. [편성표](Doc/curriculum.md)에 수록 범위가 있습니다.

Node.js 22.12 이상에서 `app`으로 이동한 뒤 `npm ci`, `npm run verify:content`, `npm run build`, `npm run verify:pwa`를 실행합니다. 개발 서버는 `npm run dev`로 시작하고 주소의 /SpeakRussian/ 경로를 엽니다.

새 원고를 추가할 때는 Doc/course.json의 과 제목과 [템플릿](Doc/Markdown/_template.md)을 맞춘 뒤 `npm run sync:curriculum`을 실행합니다.

GitHub Pages에 게시하려면 저장소 이름을 SpeakRussian로 정하고 Pages 소스로 GitHub Actions를 선택하세요. 별도 도메인을 입력했다면 Pages에도 같은 주소를 설정합니다. 생성된 워크플로는 main에서 빌드와 배포를 실행합니다. 교재 메타는 설치 시 저장되고 본문은 처음 연 뒤 런타임 캐시되므로, 오프라인 열람은 해당 과를 한 번 연 뒤 확인합니다. 음성 재생은 기기나 브라우저의 음성 지원에 따릅니다.
