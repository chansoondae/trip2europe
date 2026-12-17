# 아트프렌즈 유럽 여행 일정표

아트프렌즈 유럽 여행 상품의 일정, 호텔, 항공편을 보여 주는 사이트입니다. 일자마다 그 도시를 그린 명화가 함께 걸립니다.

| 주소 | 내용 |
|---|---|
| `/` | 첫 화면. 파리·로마 7박 9일. 파리에서 시작하는 일정과 로마에서 시작하는 일정이 한 주씩 번갈아 출발합니다 |
| `/?date=2027-05-19` | 파리·로마 7박 9일, 출발일을 고른 상태 |
| `/original` | 서유럽 8박 10일. 메뉴에 없고 주소로만 열며, 검색에 나오지 않습니다 |
| `/original/2027-05-15` | 서유럽 8박 10일, 출발일별 페이지 |

예전 주소 `/plan-b`와 `/2027-05-15`는 새 주소로 이어집니다(`next.config.ts`).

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
| 7박 9일의 출발일, 일정 순서, 열차, 호텔 위치 | `data/plan-b.ts` |
| 7박 9일의 첫 화면 문구와 안내 | `app/page.tsx` |
| 일자마다 걸리는 그림과 설명 | `lib/art.ts`, `public/art/` |
| 색 | `app/globals.css` 맨 위의 변수 |
| 파비콘, 공유 미리보기 이미지 | `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`, `app/**/opengraph-image.jpg` |

- 7박 9일은 장소 설명, 식사 메뉴, 호텔 목록을 8박 10일 자료에서 가져옵니다. `data/itinerary.ts`나 `data/tours/`를 고치면 두 상품에 모두 반영됩니다.
- 7박 9일의 출발일은 `data/plan-b.ts`의 `schedule`에 한 줄씩 더합니다. 날짜와 요일은 자동으로 계산됩니다.
- 8박 10일의 출발일을 더할 때는 JSON 파일을 넣고 `lib/tour.ts`의 `tours`에도 추가합니다.

## 공개하기 전에

- `lib/site.ts`의 `url`에 사이트 주소를 넣습니다. 카카오톡 등의 미리보기 이미지가 이 주소로 연결됩니다.
- 첫 화면은 검색에 나옵니다. 요금은 아직 "미정"이라고 적혀 있으니 정해지면 `app/page.tsx`에서 고칩니다.

## 지도와 그림

- 도시별 지도는 구글 지도 키가 있으면 구글 지도, 없으면 Leaflet과 OpenStreetMap을 씁니다. 호텔 전체 지도는 키 없이 여는 구글 지도라 구글이 막으면 나오지 않을 수 있습니다.
- 그림은 모두 퍼블릭 도메인이며, 출처는 `lib/art.ts`에 적어 두었습니다.
