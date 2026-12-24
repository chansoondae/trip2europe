# 아트프렌즈 유럽 여행 일정표

아트프렌즈 유럽 여행 상품의 일정, 호텔, 항공편을 보여 주는 사이트입니다. 일자마다 그 도시를 그린 명화가 함께 걸립니다.

| 주소 | 내용 |
|---|---|
| `/` | 첫 화면. 여행을 달 순서로 보여 줍니다. 내용은 `data/trips.ts` |
| `/europe` | 프랑스·스위스·이탈리아 8박 10일. 2027년 5월 15일, 5월 29일(토) 두 번 출발합니다 |
| `/europe?date=2027-05-29` | 파리·로마 8박 10일, 출발일을 고른 상태 |
| `/spain` | 스페인 아트 투어 7박 9일. 2027년 4월 2일, 16일(금) 출발. 내용과 요금은 `data/spain.ts` |
| `/benelux` | 네덜란드·벨기에·프랑스 겨울 아트 투어 7박 9일. 2027년 1월 2일 출발 확정, 모집 마감. 내용은 `data/benelux.ts`. 첫 화면에서 이어집니다 |
| `/londonparis` | 런던·파리 아트 투어 7박 9일. 2027년 2월 20일(토) 출발. 내용과 요금은 `data/londonparis.ts`, 사진은 `public/photos/londonparis-tour` |

예전 주소 `/plan-b`와 `/2027-05-15`는 `/europe`로 이어집니다(`next.config.ts`).

## 실행

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 배포용 빌드
npm run lint
```

Next.js 16(App Router), React 19, TypeScript로 만들었습니다. 모든 페이지는 빌드할 때 미리 만들어지므로, 내용을 고치면 다시 배포해야 합니다.

구글 지도 키는 선택입니다. `.env.local`과 배포 서버의 환경 변수에 `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`를 넣으면 도시별 지도가 구글 지도로 나오고, 없으면 OpenStreetMap으로 나옵니다. 브라우저에 보이는 키이므로 구글 클라우드에서 사이트 주소와 Maps JavaScript API로만 쓰도록 제한합니다.

## 내용 고치기

| 고칠 내용 | 파일 |
|---|---|
| 사이트 주소, 사업자 정보, 전화번호, 카카오 채널 | `lib/site.ts` |
| 8박 10일의 일자별 장소, 설명, 유의사항 | `data/itinerary.ts` |
| 8박 10일의 출발일별 항공편, 호텔, 식사, 요금 | `data/tours/<출발일>.json` |
| 8박 10일의 출발일, 한눈에 보기 문구, 요금 | `data/plan-b.ts` |
| 첫 화면 문구와 여행 목록 | `app/page.tsx`, `data/trips.ts` |
| 8박 10일 페이지의 문구와 안내 | `app/europe/page.tsx` |
| 일자마다 걸리는 그림과 설명 | `lib/art.ts`, `public/art/` |
| 일자별 장소에 넣는 작은 사진 | `data/photos.ts`, `public/photos/tour/` |
| 검색 제목과 설명, 검색용 여행 정보, 사이트맵 | `app/page.tsx`, `lib/structured-data.ts`, `app/sitemap.ts`, `app/robots.ts` |
| 나라별 투어 소개(검색용 글) | `components/Countries.tsx` |
| 자주 묻는 질문(밍글링 투어, 나이) | `components/Faq.tsx` |
| 가이드 소개 | `components/Guide.tsx`, 사진은 `public/photos/guide` |
| 유튜브 영상 | `components/Videos.tsx`, 표지는 `public/photos/video` |
| 방문 통계(구글 태그 관리자) | `components/Analytics.tsx`, ID는 `lib/site.ts` |
| 색 | `app/globals.css` 맨 위의 변수 |
| 파비콘, 공유 미리보기 이미지 | `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`, `app/**/opengraph-image.jpg` |

- `/europe`은 `data/itinerary.ts`와 `data/tours/`의 하나투어 자료를 씁니다. 다만 2일차(루브르와 오르세 모두 관람), 3일차(라우터브루넨과 뮈렌), 4일차(융프라우 투어), 5일차(피르스트)는 `data/plan-b.ts`에서 고칩니다. 일정을 고치면 `scripts/make_quote.py`로 견적서도 다시 만듭니다.
- 출발일을 더할 때는 JSON 파일을 넣고 `lib/tour.ts`의 `tours`에 추가합니다. `/europe`에도 보이려면 `data/plan-b.ts`의 `schedule`에 날짜를 넣습니다.

## 공개하기 전에

- `lib/site.ts`의 `url`에 사이트 주소를 넣습니다. 카카오톡 등의 미리보기 이미지가 이 주소로 연결됩니다.
- 첫 화면은 검색에 나옵니다. 요금은 `data/plan-b.ts`의 `price`에서 고칩니다.

## 지도와 그림

- 도시별 지도는 구글 지도 키가 있으면 구글 지도, 없으면 Leaflet과 OpenStreetMap을 씁니다. 호텔 전체 지도는 키 없이 여는 구글 지도라 구글이 막으면 나오지 않을 수 있습니다.
- 런던·파리 지도는 직접 그린 그림입니다. 바탕은 `scripts/londonparis-map.mjs`(전체)와 `scripts/londonparis-city-maps.mjs`(도시)로 그리고, 사진과 이름은 `components/LondonParisMap.tsx`에서 고칩니다.
- 인스타그램 광고 10장은 `/londonparis/instagram`에서 보고 내려받습니다(검색 제외). 문구나 사진을 고치면 `npm run dev`를 켜 두고 `node scripts/instagram-ads.mjs`로 JPG와 zip을 다시 만듭니다.
- 그림은 모두 퍼블릭 도메인이며, 출처는 `lib/art.ts`에 적어 두었습니다.
