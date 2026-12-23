# Penbell Tech Note

GitHub Pages로 운영하는 기술 블로그와 팀 POC 공간입니다.

- 공개 주소: https://moonjongkim.github.io
- 저장소: https://github.com/moonjongkim/moonjongkim.github.io
- 검색 노출: `robots.txt`와 각 페이지의 `noindex`로 검색엔진 수집을 막습니다. 주소를 아는 사람은 사이트를 열 수 있습니다.

## 구성

| 경로 | 역할 |
| --- | --- |
| `index.html` | 홈. 왼쪽 사이드바와 최근 글·POC를 보여 줍니다. |
| `blog/` | 기술 블로그 목록과 글 |
| `poc/` | 팀원에게 공유하는 프로토타입 |
| `assets/` | 공통 스타일과 스크립트 |

## 글 추가

1. `blog/posts/`에 HTML 파일을 만듭니다. 기존 글을 복사해 본문만 바꾸고, `<meta name="robots" content="noindex, nofollow, noarchive" />`는 유지합니다.
2. `assets/js/catalog.js`에 제목, 카테고리, 키워드, 본문 요약, 경로를 추가합니다. 왼쪽 사이드바 검색은 이 목록의 페이지와 문서를 기준으로 해당 항목만 보여 줍니다.
3. `index.html` 홈 카드에도 필요하면 링크를 추가합니다.
4. `main`에 푸시하면 GitHub Pages가 자동 배포합니다.

## POC 추가

1. `poc/<이름>/index.html`을 만듭니다. 검색 차단을 위해 `noindex` 메타 태그를 넣습니다.
2. `poc/index.html`과 홈 카드에 항목을 추가합니다.
3. 관련 기술 글이 있으면 글에서 POC 페이지로 연결합니다.
4. 팀원에게 `https://moonjongkim.github.io/poc/<이름>/` 주소를 공유합니다.

## 로컬 확인

```powershell
python -m http.server 8080
```

브라우저에서 http://localhost:8080 을 엽니다.
