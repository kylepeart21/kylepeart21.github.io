# Penbell Tech Note

GitHub Pages로 운영하는 기술 블로그와 팀 POC 공간입니다.

- 공개 주소: https://moonjongkim.github.io
- 저장소: https://github.com/moonjongkim/moonjongkim.github.io

## 구성

| 경로 | 역할 |
| --- | --- |
| `index.html` | 홈. 최근 글과 POC를 보여 줍니다. |
| `blog/` | 기술 블로그 목록과 글 |
| `poc/` | 팀원에게 공유하는 프로토타입 |
| `assets/` | 공통 스타일과 스크립트 |

## 글 추가

1. `blog/posts/`에 HTML 파일을 만듭니다. 기존 글을 복사해 본문만 바꾸면 됩니다.
2. `blog/index.html`과 `index.html` 목록에 링크를 추가합니다.
3. `main`에 푸시하면 GitHub Pages가 자동 배포합니다.

## POC 추가

1. `poc/<이름>/index.html`을 만듭니다.
2. `poc/index.html`과 홈 카드에 항목을 추가합니다.
3. 관련 기술 글이 있으면 글에서 POC 페이지로 연결합니다.
4. 팀원에게 `https://moonjongkim.github.io/poc/<이름>/` 주소를 공유합니다.

## 로컬 확인

```powershell
python -m http.server 8080
```

브라우저에서 http://localhost:8080 을 엽니다.
