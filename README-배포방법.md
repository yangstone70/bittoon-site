# 빛툰 홈페이지 (bittoon.co.kr)

별도 프로그램 없이 돌아가는 정적 홈페이지입니다. 이 폴더(`website`) 전체를 그대로 올리면 됩니다.

## 폴더 구성
- `index.html` — 페이지 본문 (소개, 연혁, 연락처 문구는 여기서 수정)
- `js/data.js` — 작품 목록·협력 작가·유튜브 영상 (작품 추가는 여기서)
- `css/style.css` — 디자인
- `img/full` 큰 그림, `img/thumb` 목록용 작은 그림, `img/cover` 책 표지
- `CNAME` — GitHub Pages에 쓸 도메인 이름(bittoon.co.kr)

## 작품 추가하는 법
1. 그림을 가로·세로 1800px 이내 JPG로 줄여 `img/full`에, 640px 이내로 줄인 같은 이름의 파일을 `img/thumb`에 넣습니다.
2. `js/data.js`의 `projects` 목록에 항목을 하나 복사해 붙이고 제목·연도·발주처·설명·그림 파일 이름을 고칩니다.

## 유튜브 영상 넣는 법
`js/data.js` 맨 아래 `videos: []`를 아래처럼 바꾸면 '영상' 칸이 자동으로 나타납니다.
```
videos: [ { id: "유튜브주소의 v= 뒤 11글자", title: "영상 제목" } ]
```

## 무료로 공개하기 (GitHub Pages + 카페24 도메인)
1. github.com 가입 → 새 저장소(예: `bittoon-site`) 만들기 → 이 폴더 안의 파일 전부 업로드
2. 저장소 Settings → Pages → Branch `main` / `/(root)` 선택 후 저장
3. Custom domain 칸에 `bittoon.co.kr` 입력, 'Enforce HTTPS' 체크
4. 카페24 → 나의서비스관리 → 도메인 → DNS 관리에서
   - A 레코드(@): 185.199.108.153 / 185.199.109.153 / 185.199.110.153 / 185.199.111.153
   - CNAME 레코드(www): `내아이디.github.io`
5. DNS 반영까지 몇 시간~하루 걸릴 수 있습니다.
