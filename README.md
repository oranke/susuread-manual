# 수수리드 사용 설명서

TXT · EPUB 파일을 소리 내어 읽어 주는 앱 수수리드(SusuRead)의 사용 설명서입니다.

| 파일 | 내용 |
|---|---|
| `public/index.html` | 사용 설명서 |
| `public/privacy.html` | 개인정보처리방침 (초안 — 시행일은 출시일에 맞춰 적는다) |
| `public/en/privacy.html` | 개인정보처리방침 영어판. 오른쪽 위의 ENG / HAN 으로 오간다 |
| `public/style.css` · `nav.js` | 모양 · 왼쪽 목차 표시. `nav.js` 없이도 모두 읽을 수 있다 |
| `public/novel/` | 샘플 작품 소개 페이지. **손으로 고치지 않는다** — `oranke/susuread-novel` 의 Actions 가 릴리스 때마다 덮어쓴다. 대표 주소는 GitHub Pages 쪽이다 |
| `public/img/` | 앱 화면 (Android · 앱 1.0.0) |

## 고치기

빌드 단계가 없습니다. HTML 을 고치고 `public/index.html` 을 브라우저로 열어 확인합니다.

- 제목의 `id` 는 앱과 다른 페이지에서 링크하는 주소입니다. 공개한 뒤에는 바꾸지 않습니다.
- 개인정보처리방침은 한국어판과 영어판을 같이 고칩니다. 절의 `id` 는 두 판이 같아야 합니다.
- 항목을 더하거나 빼면 왼쪽 목차(`<nav id="nav">`)도 같이 고칩니다.
- 단추 그림은 `index.html` 맨 위의 `<symbol id="i-이름">` 을 `<svg class="i"><use href="#i-이름"/></svg>` 로 쓴다. 이름은 Google Material Icons 의 것이고 앱과 같은 그림을 쓴다(Apache License 2.0).
- 「 」 안의 단추 · 메뉴 이름은 앱에 나오는 그대로 적습니다.

## 배포

정적 파일뿐이라 `public/` 을 그대로 올리면 됩니다. 빌드 명령은 비우고 출력 폴더를 `public` 으로 지정합니다.

Cloudflare Workers 로 게시한다. `wrangler.jsonc` 가 `public/` 을 그대로 보내도록 정한다 — 빌드 명령은 비우고 배포 명령은 `npx wrangler deploy`. Cloudflare 의 프로젝트 이름은 이 파일의 `name`(`susuread`)과 같아야 한다. `main` 에 올리면 저절로 다시 게시된다.
