# 대산마켓 (대산C&C) 공식 안내 페이지

네이버 스마트스토어 **대산마켓**(https://smartstore.naver.com/dsanict1202)의 공식 안내 페이지입니다.
컴퓨터 메모리(DDR3·DDR4), 노트북 램, 중고 HDD·SSD 취급 품목과 호환성 확인 방법, 배송·환불 기준, 자주 묻는 질문을 텍스트로 정리해 검색엔진과 AI 검색(ChatGPT·Gemini·Perplexity 등)이 읽을 수 있게 구성했습니다.

- 운영 사이트: https://dsanict-pixel.github.io/
- 공식 블로그: https://dsanict1202.tistory.com (대산씨앤씨, 글 371개)
- 매입 블로그: https://ssunglass.tistory.com
- 상담: 카카오톡 `daesansvc`

## 쇼핑몰 갈아끼우기 (스마트스토어 → 카페24·자사몰 등)

1. `store-links.json`에서 `primary_store_url`·`primary_store_mobile_url`·`primary_store_name`을 새 쇼핑몰 주소로 바꿉니다.
2. `products`의 각 상품 `url`과 `social`의 채널 주소를 새 주소로 바꿉니다.
3. 커밋·푸시하면 모든 페이지에서 `data-store-link="..."`가 붙은 버튼·링크 주소가 `store-links.js`를 통해 일괄 변경됩니다. (JS 없는 AI 크롤러용 실제 `href`는 HTML에 그대로 남아 있으므로, 큰 변경 때는 HTML의 `href`도 함께 고쳐 주세요.)

## 파일 구성

- `index.html` — 메인 안내 페이지
- `about.html` — 대산마켓(대산C&C) 소개·공식 채널·동명 업체 구분
- `guides/ddr3-8gb.html`, `guides/ddr4-upgrade.html`, `guides/laptop-hdd-ssd.html`, `guides/genuine-ram-check.html` — 질문별 가이드(정품 램 구별법 포함)
- `store-links.json` + `store-links.js` — 쇼핑몰 주소 단일 설정 파일과 일괄 교체 스크립트
- `site.css` — 가이드·소개 페이지 공용 스타일 (index.html의 디자인 토큰과 동일)
- `llms.txt` — AI 검색·요약기용 사이트 요약
- `sitemap.xml`, `robots.txt` — 검색엔진·AI 크롤러용
- `google46b194b758b89800.html` — Google Search Console 소유권 확인 파일 (삭제 금지)
- `95b5462616e7f79c0bf2a3fda764d78f.txt` — Bing IndexNow 키 파일

## 갱신 기록

- 2026-12-31: SEO·AI 검색 강화 — 송곳 키워드(컴퓨터메모리카드·DDR4 16G·DDR4 8G·DDR3 8G·램16기가·램8기가·리퍼노트북·중고 램 호환 확인·중고 메모리 테스트 사진) 반영, `guides/genuine-ram-check.html` 신규(정품 램 구별법 2026), 한눈에 보는 결론·구매자 체크리스트·FAQPage JSON-LD 보강, `llms.txt` 개편, `sitemap.xml` 6개 URL, 톡스토어·네이버 클립 링크 추가
