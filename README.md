# 문성호 포트폴리오

GitHub Pages용 정적 사이트입니다. 별도 빌드나 외부 데이터 연결 없이 동작합니다.

## 로컬 확인

저장소 루트에서 아래 명령을 실행한 뒤 [로컬 사이트](http://127.0.0.1:8000/)를 엽니다.

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

## 수정

- 메인은 index.html, 인쇄 가능한 이력서는 resume.html입니다. 관심 직무에 맞춰 메인 소개와 projects 섹션의 article 순서, 표시 번호를 함께 수정합니다. 분석은 KKBOX, NLP는 STORYFORK, AX는 PLAYDATA를 먼저 배치할 수 있습니다. 프로젝트 id는 돌아오기 링크에 사용합니다.
- assets/files/portfolio.pdf는 표지와 목차를 포함한 20쪽 제출용 포트폴리오입니다. 사례 마지막 쪽에서 공개 사이트의 #churn, #rag, #resume, #comments, #world로 연결됩니다. 도메인이나 사례 id를 바꾸면 PDF 링크도 함께 수정합니다.
- 프로젝트 개요의 `.review .sequence`에는 문제 정의부터 실행 방안까지 다섯 단계를 담습니다. 각 행은 관련 표, 실험, 사례로 직접 연결합니다. 팀 구성과 전체 서비스 흐름은 개요 하단에서 펼쳐 볼 수 있습니다.
- PDF에서 바로 들어오는 독자를 위해 다섯 사례의 `.case-top`에 마지막 쪽에서 다룬 질문과 판단 근거를 둡니다. `.read-action`은 이어서 볼 자료로, `.proof`는 관련 실험과 증빙으로, `.read-pdf`는 PDF의 해당 쪽으로 연결합니다. PDF 쪽수가 달라지면 `#page=` 값과 링크 이름을 함께 바꿉니다.

| PDF | 사례 시작 | 먼저 볼 자료 |
| --- | --- | --- |
| 7쪽 | [고객 이탈 예측](projects/kkbox.html#churn) | [후보 선정과 세 집단 배정](projects/kkbox.html#k-trial) |
| 13쪽 | [교육 규정 챗봇](projects/playdata.html#rag) | [문단과 표 비교](projects/playdata.html#q-ab) · [표본 수 계산기](projects/playdata.html#q-planner) |
| 14쪽 | [이력서 첨삭](projects/playdata.html#resume) | [오류 유형별 처리 원칙](projects/playdata.html#r-guard) |
| 19쪽 | [독자 댓글 분석](projects/storyfork.html#comments) | [시연 댓글 필터](projects/storyfork.html#c-demo) |
| 20쪽 | [세계관 정보 추출](projects/storyfork.html#world) | [초기 설정 30건 비교](projects/storyfork.html#w-eval) |

- PDF 본문의 실험 링크도 유지합니다. 11쪽은 `#q-followup`, 12쪽은 `#q-bottleneck`, 13쪽은 `#q-ab`, 17쪽은 `#c-findings`입니다. 16쪽은 발췌 발표자료 9쪽을 엽니다.
- 수정 후에는 PDF와 웹에서 담당 범위, 표본과 평가 조건, 관측한 결과와 미실시 제안이 일치하는지 확인합니다. PDF에 연결된 다섯 사례의 주소를 유지하면 기존 제출본에서도 상세 자료를 열 수 있습니다.
- projects/ 아래 각 HTML에 개요와 사례가 있습니다. 사례와 세부 실험은 해시 링크로 바로 이동합니다. 예를 들어 projects/playdata.html#q-ab는 표본 수 계산기를 엽니다.
- assets/css/master.css는 메인 화면, assets/css/site.css는 이력서와 상세 페이지의 추가 스타일, assets/js/site.js는 모든 페이지의 테마를 담당합니다. assets/css/cases.css는 사례 첫 화면을, assets/js/cases.js는 내부 이동과 접힌 자료 열기를 담당합니다. 프로젝트별 스크립트는 공통 탐색 기능을 시작하고 계산기와 필터 등 개별 기능을 연결합니다.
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
