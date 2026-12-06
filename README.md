# luvlog-bi

러브로그 「Bi」 카테고리 캐릭터 프로필 페이지 (GitHub Pages로 띄워서 글에 iframe으로 넣음)

| 파일 | 하는 일 |
|---|---|
| `alice.html` | 캐릭터 1명 프로필. 캐릭터마다 복사해서 이름만 바꿔 쓰기 (`ben.html` …) |
| `bi.css` | 모든 캐릭터 공통 디자인 (색은 맨 위 `:root`에서) |
| `bi.js` | 프롬프트 복사 + 러브로그에 높이 알려 주기 |
| `images/` | 전신 · 두상 · 의상 썸네일 이미지 (지금 들어 있는 건 예시 그림) |
| `luvlog-post.html` | 러브로그 글 본문에 붙여 넣을 코드 (깃허브에는 안 올려도 됨) |
| `list.css` | 러브로그 커스텀 CSS 칸에 넣을 목록 CSS (깃허브에는 안 올려도 됨) |

## 올리는 순서
1. GitHub에서 새 저장소 `luvlog-bi` 만들기 (Public)
2. Add file → Upload files 로 `alice.html`, `bi.css`, `bi.js`, `images` 폴더 올리기
3. Settings → Pages → Branch를 `main` / `(root)` 로 → Save
4. 몇 분 뒤 `https://nlac45.github.io/luvlog-bi/alice.html` 이 열리면 성공
5. 러브로그 꾸미기 → 07 커스텀 CSS 아래 「📺 iframe 허용 주소」 칸에 `nlac45.github.io` 적고 저장
6. 러브로그 글에 `luvlog-post.html` 내용을 붙이고 주소의 `alice.html`을 캐릭터 파일 이름으로 바꾸기

## 이미지 이름 규칙 (alice 예시)
- 전신: `images/alice-full-0.webp` (0 = 기본, 1~4 = 의상1~4 · png·jpg·webp 다 됨)
- 두상: `images/alice-head-0.webp`
- 썸네일: `images/alice-thumb-0.webp`

## 목록 표지
러브로그는 글 본문의 첫 번째 `<img>`를 목록 표지로 써요. 그래서 `luvlog-post.html` 맨 위에 숨긴 표지 이미지 한 줄을 넣어 둠 → 글마다 이미지 주소만 바꾸기.
