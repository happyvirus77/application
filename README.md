# Pickly AI Shopping App

React + Vite 기반 AI 쇼핑 상품 추천 웹앱입니다.

## 주요 기능

- 상품 검색, 카테고리/가격 필터, 정렬
- 상품 상세 모달, 리뷰 분석, OpenAI 리뷰 분석
- AI 상품 추천
- 장바구니, 찜한 상품, 최근 본 상품
- 외부 상품 API 연결 구조와 샘플 데이터 fallback

## 환경변수

프로젝트 루트에 `.env` 파일을 만들고 필요한 값을 설정합니다.

```env
VITE_OPENAI_API_KEY=your_openai_api_key_here
VITE_PRODUCTS_API_URL=https://example.com/api/products
```

- `VITE_OPENAI_API_KEY`: OpenAI 상품 추천/리뷰 분석에 사용합니다.
- `VITE_PRODUCTS_API_URL`: 외부 상품 API 주소입니다. 비워두면 샘플 상품 데이터를 사용합니다.

브라우저에서 `VITE_` 환경변수는 클라이언트 번들에 포함됩니다. 실제 서비스에서는 OpenAI API 호출을 서버 프록시로 옮기는 구성이 더 안전합니다.

## 실행

```bash
npm install
npm run dev
```

## 빌드

```bash
npm run build
```

프로덕션 빌드에서는 GitHub Pages용 base 경로 `/app/`이 적용됩니다.

```bash
npm run build
```
