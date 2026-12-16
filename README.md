# 문성호 포트폴리오

GitHub Pages용 정적 사이트입니다. 별도 빌드나 외부 데이터 연결 없이 동작합니다.

## 로컬 확인

저장소 루트에서 아래 명령을 실행한 뒤 [로컬 사이트](http://127.0.0.1:8000/)를 엽니다.

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

## 수정

- 메인은 index.html, 인쇄 가능한 이력서는 resume.html입니다. 관심 직무에 맞춰 메인의 소개와 hero-index의 질문과 projects 섹션의 article 순서 및 표시 번호를 함께 수정합니다. 분석은 KKBOX, NLP는 STORYFORK, AX는 PLAYDATA를 먼저 배치할 수 있습니다. 프로젝트 id는 돌아오기 링크에 사용합니다.
- projects/ 아래 각 HTML에 개요와 사례가 있습니다. 사례와 세부 실험은 해시 링크로 바로 이동합니다. 예를 들어 projects/playdata.html#q-ab는 표본 수 계산기를 엽니다.
- assets/css/master.css는 메인 화면, assets/css/site.css는 이력서와 상세 페이지의 추가 스타일, assets/js/site.js는 모든 페이지의 테마를 담당합니다. 프로젝트별 파일에는 차트, 목차, 계산기, 필터 등 사례별 동작이 있습니다.
- assets/files/analysis.sql은 SQLite 집계 예시입니다. 쿼리 상단에 명시된 입력 테이블이 필요합니다.
- assets/files/storyfork.pdf는 최종 발표 중 담당 부분입니다. 원본 23–25, 28–32, 53–55쪽이 각각 PDF 1–3, 4–8, 9–11쪽에 대응합니다. 교체할 때 #page 링크를 함께 확인합니다.
- 팀 화면과 분석 출처는 각 상세 페이지에 연결했습니다. 외부 영상은 제공자의 열람 권한이 필요할 수 있습니다.

## 배포

GitHub 저장소 Settings → Pages에서 Deploy from a branch, main, /(root)를 선택합니다. .nojekyll을 유지합니다. 모든 내부 경로는 현재 HTML 파일을 기준으로 작성합니다.

```powershell
git status --short
git add index.html resume.html projects assets README.md .nojekyll
git diff --cached --stat
git commit -m "Update portfolio"
git push origin main
```

배포 전 공개 파일만 포함됐는지 확인합니다. 게시 후 Pages에 표시된 URL에서 세 프로젝트와 다섯 사례, 작은 화면, 다크모드, SQL 다운로드, PDF 페이지 이동을 확인합니다.
