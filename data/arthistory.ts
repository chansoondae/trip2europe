/**
 * 조토에서 호크니까지, 런던·파리 아트 투어에서 만나는 미술사.
 * 화가와 화가를 선으로 잇는다.
 * from은 그 화가가 무엇을 이어받았는지(against면 무엇에 맞섰는지)를 적는다. 선은 이 자료로 그린다.
 * 미술사 자료라서 여행 때 자리를 비우는 작품(도쿄 오르세전의 이삭 줍는 여인들, 론강의 별이 빛나는 밤)도 넣고 away로 표시한다.
 */
import type { ImageKey } from "@/data/arthistory-images";

/** 미술관과 가는 날 */
export const museums = {
  ng: { name: "내셔널 갤러리", city: "런던", day: 2 },
  britain: { name: "테이트 브리튼", city: "런던", day: 3 },
  courtauld: { name: "코톨드 갤러리", city: "런던", day: 3 },
  modern: { name: "테이트 모던", city: "런던", day: 3 },
  wallace: { name: "월리스 컬렉션", city: "런던", day: 4 },
  louvre: { name: "루브르 박물관", city: "파리", day: 5 },
  orsay: { name: "오르세미술관", city: "파리", day: 6 },
  mam: { name: "파리 시립 현대미술관", city: "파리", day: 6 },
  orangerie: { name: "오랑주리미술관", city: "파리", day: 7 },
} as const;
export type Museum = keyof typeof museums;

export type Work = { image: ImageKey; title: string; year: string; at?: Museum; /** 상설 전시실에 없을 때 날짜 대신 적는 말. 비우면 날짜도 적지 않는다 */ away?: string; /** 카드의 화가가 아닌 사람이 그렸을 때 */ by?: string };
export type Relation = {
  from: string;
  how: string;
  against?: boolean;
  /** 스승과 제자. said는 전하는 말, shop은 공방의 조수 */
  teacher?: "sure" | "said" | "shop";
  /** 나란히 볼 때 대표작 대신 거는 그림. 앞은 물려준 사람, 뒤는 이어받은 사람 */
  pair?: [Work | null, Work | null];
};
export type Artist = {
  id: string;
  name: string;
  years: string;
  /** 얼굴 사진이 없는 화가는 false */
  face?: false;
  text: string;
  works: Work[];
  /** 이 화가가 속한 모임을 짧게 알려 줄 때 */
  group?: { name: string; years: string; text: string };
  from?: Relation[];
  /** pivot은 화면 가득, master는 크게, minor는 접어 둔다. 없으면 보통 크기 */
  rank?: "pivot" | "master" | "minor";
};
/** 미술 바깥에서 들어온 영향. */
export type Outside = { id: string; outside: true; name: string; years: string; text: string; image?: ImageKey; caption?: string };
export type Node = Artist | Outside;
export const isArtist = (node: Node): node is Artist => !("outside" in node);

export type Era = {
  id: string;
  name: string;
  span: [number, number];
  /** 벽 색과 글자 색 */
  wall: string;
  ink: string;
  headline: string;
  text: string;
  /** 한 줄에 거는 순서. 묶음은 한 칸에 위아래로 쌓는다 */
  rows: (Node | Node[])[][];
};

const w = (image: ImageKey, title: string, year: string, at?: Museum): Work => ({ image, title, year, at });

export const eras: Era[] = [
  {
    id: "gothic", name: "고딕과 조토", span: [1280, 1400], wall: "#cf9b2f", ink: "#241500",
    headline: "금빛 하늘 아래, 사람이 무게를 얻다",
    text: "중세의 그림은 성경을 전하는 표지판이었습니다. 배경은 천국을 뜻하는 금박이고 인물은 납작했습니다. 조토는 그 인물에게 몸무게와 감정을 주었습니다. 서양 회화의 이야기는 보통 여기서 시작합니다.",
    rows: [
      [
        { id: "cimabue", rank: "minor", name: "치마부에", years: "1240년경–1302", text: "조토의 스승으로 전해지는 피렌체 화가. 공책만 한 이 그림은 2019년 프랑스의 한 부엌에서 발견되어 루브르로 왔습니다.", works: [w("louvre/cimabue-the-mocking-of-christ", "조롱받는 그리스도", "1280년경", "louvre")] },
        { id: "wilton", rank: "minor", name: "윌턴 두 폭 제단화의 화가", years: "이름을 모름", face: false, text: "조토보다 100년 뒤인데도 여전히 금빛입니다. 새 방식이 퍼지는 데는 오래 걸렸습니다. 천사들의 파란 옷은 금만큼 비싼 청금석으로 칠했습니다.", works: [w("national-gallery/medieval-wilton-diptych", "윌턴 두 폭 제단화", "1395–99년경", "ng")], from: [{ from: "cimabue", how: "금 바탕의 전통이 100년 넘게 이어집니다" }] },
      ],
      [
        { id: "giotto", rank: "pivot", name: "조토 디 본도네", years: "1267년경–1337", text: "성 프란체스코의 옷자락 아래로 무릎과 어깨가 느껴집니다. 금박 위에 처음으로 진짜 사람이 앉았습니다.", works: [w("history/giotto-stigmata", "성흔을 받는 성 프란체스코", "1295–1300년경", "louvre")], from: [{ from: "cimabue", teacher: "said", how: "금빛 배경은 물려받고, 납작한 몸은 부풀렸습니다" }] },
      ],
    ],
  },
  {
    id: "florence", name: "피렌체 르네상스", span: [1420, 1520], wall: "#1c3988", ink: "#ffffff",
    headline: "선과 수학으로 사람을 다시 그리다",
    text: "은행가 메디치 가문의 도시 피렌체. 화가들은 고대 조각을 공부하고 원근법으로 화면에 깊이를 팠습니다. 이곳에서는 밑그림, 곧 정확한 선이 모든 것의 시작입니다. 솜씨는 공방에서 스승에게서 제자로 이어졌습니다.",
    rows: [
      [
        { id: "antiquity", outside: true, name: "고대 그리스·로마", years: "다시 발견됨", text: "르네상스는 ‘다시 태어남’이라는 뜻입니다. 땅에서 나온 조각이 교과서가 되었습니다.", image: "louvre/greek-roman-diana-of-versailles", caption: "베르사유의 디아나, 1–2세기, 루브르 박물관" },
        { id: "verrocchio", rank: "minor", name: "안드레아 델 베로키오", years: "1435년경–1488", text: "피렌체에서 가장 바쁜 공방의 주인. 이 그림의 강아지와 물고기는 제자 다빈치가 그렸다고 보는 사람도 있습니다.", works: [w("national-gallery/verrocchio-tobias-and-the-angel", "토비아스와 천사", "1470–75년경", "ng")], from: [{ from: "antiquity", how: "조각가의 눈으로 익힌 몸" }] },
        { id: "ghirlandaio", rank: "minor", name: "도메니코 기를란다요", years: "1448–1494", text: "코에 혹이 난 할아버지를 손자가 사랑스럽게 올려다봅니다. 흉을 감추지 않은 다정한 초상입니다.", works: [w("louvre/ghirlandaio-an-old-man-and-his-grandson", "노인과 손자", "1490년경", "louvre")], from: [{ from: "giotto", how: "성당 벽에 이야기를 그리던 피렌체의 전통" }] },
      ],
      [
        { id: "piero", name: "피에로 델라 프란체스카", years: "1415년경–1492", text: "피렌체에서 배우고 원근법 책까지 쓴 수학자 화가. 나무와 사람을 자로 잰 듯 세워 고요하고 깊은 공간을 만들었습니다.", works: [w("national-gallery/piero-della-francesca-the-baptism-of-christ", "그리스도의 세례", "1437–45년경", "ng")], from: [{ from: "giotto", how: "몸에 무게를 주는 법을 공간 전체로 넓혔습니다" }] },
        { id: "botticelli", name: "산드로 보티첼리", years: "1445년경–1510", text: "성경 대신 그리스 신화가 큰 그림의 주인공이 되었습니다. 사랑의 신은 깨어 있고 전쟁의 신은 곯아떨어졌습니다.", works: [w("national-gallery/botticelli-venus-and-mars", "비너스와 마르스", "1485년경", "ng")], from: [{ from: "antiquity", how: "천 년 만에 돌아온 고대의 신들" }] },
      ],
      [
        { id: "leonardo", rank: "master", name: "레오나르도 다빈치", years: "1452–1519", text: "윤곽선을 연기처럼 흐려 놓았습니다. 입꼬리와 눈가가 흐릿해 볼 때마다 표정이 달라 보입니다.", works: [w("louvre/leonardo-mona-lisa", "모나리자", "1503–19년경", "louvre")], from: [{ from: "verrocchio", teacher: "sure", how: "십 대에 공방에 들어가 그림과 조각, 기계까지 배웠습니다" }, { from: "piero", how: "자로 잰 원근법에 공기와 안개를 더했습니다" }] },
        { id: "michelangelo", name: "미켈란젤로", years: "1475–1564", text: "돌 속에 갇힌 사람을 꺼내듯 조각했습니다. 몸을 비트는 것만으로 감정을 말합니다.", works: [w("louvre/michelangelo-dying-slave", "죽어가는 노예", "1513–16", "louvre")], from: [{ from: "ghirlandaio", teacher: "sure", how: "열세 살에 공방에 들어가 벽화와 소묘를 배웠습니다", pair: [null, w("national-gallery/michelangelo-manchester-madonna", "맨체스터의 성모", "1497년경", "ng")] }, { from: "antiquity", how: "로마에서 나온 고대 조각의 근육" }, { from: "giotto", how: "젊은 시절 조토의 벽화를 보고 베낀 소묘가 루브르에 있습니다" }] },
        { id: "raphael", name: "라파엘로 산치오", years: "1483–1520", text: "피렌체에서 두 거장을 보고 장점을 모았습니다. 성모와 두 아이가 세모꼴 안에 편안하게 들어앉습니다. 이후 300년 동안 미술 학교의 모범 답안이 됩니다.", works: [w("louvre/raphael-la-belle-jardiniere", "아름다운 정원사", "1507–08", "louvre")], from: [{ from: "leonardo", how: "세모꼴 구도와 부드러운 그늘을 배웠습니다" }, { from: "michelangelo", how: "힘차게 비트는 몸을 배운 경쟁자" }] },
      ],
    ],
  },
  {
    id: "flanders", name: "플랑드르와 북유럽 르네상스", span: [1430, 1570], wall: "#1f5140", ink: "#ffffff",
    headline: "유화 물감으로 세상을 돋보기처럼 보다",
    text: "같은 때 알프스 북쪽, 지금의 벨기에와 네덜란드, 독일에서는 다른 르네상스가 일어납니다. 이상적인 몸 대신 털 한 올과 창밖의 풍경, 사람의 어리석음까지 자세히 그렸습니다. 투명한 유화를 겹쳐 바르는 기술이 비결입니다.",
    rows: [
      [
        { id: "vaneyck", rank: "master", name: "얀 반에이크", years: "1390년경–1441", text: "얇은 유화를 겹겹이 발라 털과 놋쇠, 거울을 진짜처럼 그렸습니다. 가운데 볼록거울 속에 문으로 들어오는 두 사람이 비칩니다.", works: [{ ...w("national-gallery/van-eyck-arnolfini-portrait", "아르놀피니 부부의 초상", "1434", "ng"), away: "2027년 4월 11일까지 반에이크 특별전, 입장권 따로" }], from: [{ from: "wilton", how: "작은 화면에 정성을 쏟는 북쪽의 세밀함" }] },
        { id: "bosch", name: "히에로니무스 보스", years: "1450년경–1516", text: "수도사와 술꾼이 한 배에서 먹고 노래합니다. 노를 젓는 사람은 없습니다. 400년 뒤 초현실주의자들이 조상으로 꼽았습니다.", works: [w("louvre/bosch-ship-of-fools", "바보들의 배", "1500년경", "louvre")], from: [{ from: "vaneyck", how: "플랑드르의 투명한 유화로 악몽을 그렸습니다" }] },
        { id: "durer", name: "알브레히트 뒤러", years: "1471–1528", text: "스물두 살의 독일 청년이 자기 얼굴을 그렸습니다. 두 번 알프스를 넘어 베네치아를 다녀와 남과 북의 르네상스를 이었습니다.", works: [w("louvre/durer-portrait-of-the-artist-holding-a-thistle", "엉겅퀴를 든 자화상", "1493", "louvre")], from: [{ from: "vaneyck", how: "겐트에서 반에이크의 제단화를 보고 감탄을 일기에 남겼습니다" }] },
      ],
      [
        { id: "holbein", name: "한스 홀바인", years: "1497년경–1543", text: "바닥의 길쭉한 얼룩을 오른쪽 옆에서 비스듬히 보면 해골이 나타납니다. 부와 지식도 죽음 앞에 있다는 뜻입니다.", works: [w("national-gallery/holbein-the-ambassadors", "대사들", "1533", "ng")], from: [{ from: "vaneyck", how: "물건마다 뜻을 숨기는 북쪽의 정밀한 유화" }] },
        { id: "bruegel", name: "피터르 브뤼헐", years: "1525년경–1569", text: "왕들의 경배인데 아무도 거룩해 보이지 않습니다. 농부와 군인, 구경꾼의 얼굴이 하나하나 살아 있습니다.", works: [w("national-gallery/bruegel-elder-the-adoration-of-the-kings", "동방박사의 경배", "1564", "ng")], from: [{ from: "bosch", how: "‘제2의 보스’라고 불렸습니다" }] },
        [
          { id: "weyden", rank: "minor", name: "로히르 판데르 베이던", years: "1400년경–1464", text: "반에이크의 정밀함에 감정을 실었습니다. 큰 제단화에서 잘려 나온 조각이라 뒤에 선 사람은 몸만 남았습니다.", works: [w("national-gallery/weyden-the-magdalen-reading", "책 읽는 막달라 마리아", "1438년 이전", "ng")], from: [{ from: "vaneyck", how: "유화로 살린 옷감과 빛" }] },
        ],
      ],
    ],
  },
  {
    id: "venice", name: "베네치아 르네상스", span: [1470, 1590], wall: "#0f6470", ink: "#ffffff",
    headline: "선보다 색, 돌보다 물빛",
    text: "바다 위 무역 도시 베네치아에는 동방의 물감과 북쪽의 유화가 함께 들어왔습니다. 습기로 벽화가 상하자 캔버스에 그렸고, 밑그림에 색을 채우는 대신 색으로 그림을 지었습니다. 피렌체의 선과 베네치아의 색, 이 맞대결은 300년 뒤 앵그르와 들라크루아까지 이어집니다.",
    rows: [
      [
        { id: "titian", rank: "master", name: "티치아노 베첼리오", years: "1488년경–1576", text: "베네치아의 색채 대장. 밑그림보다 색을 먼저 생각했습니다. 풀밭에 앉은 누드와 옷 입은 남자들을 기억해 두세요. 350년 뒤에 다시 나옵니다.", works: [w("louvre/titian-pastoral-concert", "전원의 합주", "1509년경", "louvre"), w("national-gallery/titian-bacchus-and-ariadne", "바쿠스와 아리아드네", "1520–23", "ng")], from: [{ from: "bellini", teacher: "sure", how: "공방에서 부드러운 색과 빛을 배웠습니다" }] },
        [
          { id: "antonello", rank: "minor", name: "안토넬로 다 메시나", years: "1430년경–1479", text: "시칠리아 사람이 플랑드르의 유화를 익혀 베네치아에 소개했습니다. 돌 창틀 너머 서재에 사자가 거닙니다.", works: [w("national-gallery/antonello-saint-jerome-in-his-study", "서재의 성 히에로니무스", "1475년경", "ng")], from: [{ from: "vaneyck", how: "북쪽의 유화와 작은 물건들의 세계" }] },
          { id: "bellini", rank: "minor", name: "조반니 벨리니", years: "1430년경–1516", text: "베네치아 화가들의 스승. 총독의 비단옷이 물빛처럼 반짝입니다. 1506년 베네치아에 온 뒤러는 나이 든 그가 여전히 최고라고 썼습니다.", works: [w("national-gallery/bellini-portrait-of-doge-leonardo-loredan", "레오나르도 로레단 총독", "1501–02년경", "ng")], from: [{ from: "antonello", how: "유화로 부드럽게 번지는 빛" }] },
        ],
      ],
      [
        { id: "veronese", name: "파올로 베로네세", years: "1528–1588", text: "폭이 10미터에 가까운 루브르에서 가장 큰 그림. 모나리자 맞은편에 있어 다들 등지고 섭니다. 뒤를 꼭 돌아보세요.", works: [w("louvre/veronese-the-wedding-at-cana", "가나의 혼인 잔치", "1562–63", "louvre")], from: [{ from: "titian", how: "베네치아의 색을 잔치처럼 펼쳤습니다" }] },
        [
          { id: "tintoretto", rank: "minor", name: "틴토레토", years: "1518–1594", text: "헤라클레스에게 물린 젖이 하늘로 튀어 은하수가 됩니다. 인물이 공중에서 내리꽂힙니다. 바로크가 멀지 않습니다.", works: [w("national-gallery/tintoretto-the-origin-of-the-milky-way", "은하수의 기원", "1575년경", "ng")], from: [{ from: "titian", how: "티치아노의 색" }, { from: "michelangelo", how: "미켈란젤로의 소묘. 둘을 합치는 것이 목표였습니다" }] },
        ],
      ],
    ],
  },
  {
    id: "baroque", name: "바로크", span: [1595, 1690], wall: "#1b1310", ink: "#f6ead8",
    headline: "어둠 속에 조명을 켜다",
    text: "그림이 연극 무대가 됩니다. 배경은 캄캄하고 빛은 한쪽에서 쏟아집니다. 교회와 왕은 압도하는 그림을, 네덜란드의 상인은 자기 얼굴과 집 안을 그린 그림을 원했습니다.",
    rows: [
      [
        { id: "caravaggio", rank: "pivot", name: "카라바조", years: "1571–1610", text: "식탁 앞 낯선 사람이 부활한 예수임을 알아챈 순간. 팔이 화면 밖으로 튀어나올 듯하고, 과일 바구니는 식탁에서 떨어지기 직전입니다.", works: [w("history/caravaggio-supper-at-emmaus", "엠마오의 만찬", "1601", "ng")], from: [{ from: "raphael", how: "곱게 다듬은 성인 대신 거리의 얼굴을 세웠습니다", against: true }] },
      ],
      [
        { id: "rubens", name: "페테르 파울 루벤스", years: "1577–1640", text: "플랑드르 사람이 이탈리아에서 8년을 배워 남과 북을 합쳤습니다. 왕비가 배에서 내리는 평범한 일을 바다의 신들까지 나서는 대사건으로 만들었습니다. 살과 비단, 물이 한꺼번에 출렁입니다.", works: [w("louvre/rubens-the-disembarkation-at-marseilles", "마리 드 메디시스의 마르세유 상륙", "1622–25", "louvre")], from: [{ from: "titian", how: "스페인 궁정에서 티치아노의 그림을 따라 그렸습니다" }, { from: "caravaggio", how: "모두 거절한 성모의 죽음을 사라고 권했습니다. 지금 루브르에 있습니다", pair: [w("louvre/caravaggio-death-of-the-virgin", "성모의 죽음", "1601–06년경", "louvre"), null] }, { from: "michelangelo", how: "로마에서 베껴 그린 우람한 근육" }] },
        { id: "velazquez", name: "디에고 벨라스케스", years: "1599–1660", text: "가까이서 보면 거친 붓 자국, 물러서면 살결입니다. 흐릿한 거울 속 얼굴이 우리를 봅니다.", works: [w("national-gallery/velazquez-rokeby-venus", "로크비 비너스", "1647–51", "ng")], from: [{ from: "titian", how: "왕실에 걸린 베네치아 그림이 교과서였습니다" }, { from: "rubens", how: "마드리드에서 만나 함께 티치아노를 보았습니다" }, { from: "caravaggio", how: "젊은 시절 세비야에서 익힌 짙은 명암" }] },
        [
          { id: "artemisia", rank: "minor", name: "아르테미시아 젠틸레스키", years: "1593–1653년경", text: "여성이 화가가 되기 어렵던 시대에 이름을 알렸습니다. 순교한 성녀의 얼굴에 자기 얼굴을 그렸습니다.", works: [w("national-gallery/artemisia-self-portrait-as-saint-catherine-of-alexandria", "성녀 카타리나로 분한 자화상", "1615–17년경", "ng")], from: [{ from: "caravaggio", how: "어둠 속에서 한 줄기 빛을 받는 인물" }] },
          { id: "vandyck", rank: "minor", name: "안토니 반다이크", years: "1599–1641", text: "런던으로 건너가 왕의 화가가 되었습니다. 말에서 내려 서 있을 뿐인데 왕의 품위가 넘칩니다. 영국 초상화의 본보기입니다.", works: [w("louvre/van-dyck-charles-i-at-the-hunt", "사냥터의 찰스 1세", "1635년경", "louvre")], from: [{ from: "rubens", teacher: "shop", how: "루벤스 공방에서 가장 뛰어난 조수였습니다" }, { from: "titian", how: "이탈리아에서 수첩 가득 베껴 그렸습니다" }] },
        ],
      ],
      [
        { id: "rembrandt", rank: "master", name: "렘브란트", years: "1606–1669", text: "평생 자기 얼굴을 수십 번 그렸습니다. 세상을 떠난 해의 이 얼굴에는 꾸밈이 없습니다. 두꺼운 물감이 주름이 됩니다.", works: [w("national-gallery/rembrandt-self-portrait-at-the-age-of-63", "63세의 자화상", "1669", "ng")], from: [{ from: "caravaggio", how: "네덜란드로 건너온 빛과 어둠" }, { from: "raphael", how: "경매장에서 카스틸리오네의 초상을 보고 스케치했습니다", pair: [w("louvre/raphael-portrait-of-baldassare-castiglione", "발다사레 카스틸리오네의 초상", "1514–15", "louvre"), w("national-gallery/rembrandt-self-portrait-at-the-age-of-34", "34세의 자화상", "1640", "ng")] }] },
        { id: "vermeer", name: "요하네스 페르메이르", years: "1632–1675", text: "종이 한 장만 한 그림. 앞쪽 실타래는 물감을 흘린 듯 흐리고, 손끝만 또렷합니다.", works: [w("louvre/vermeer-the-lacemaker", "레이스 뜨는 여인", "1669–70년경", "louvre")], from: [{ from: "vaneyck", how: "작은 방, 옆에서 드는 빛, 사물의 질감" }] },
        [
          { id: "hals", rank: "minor", name: "프란스 할스", years: "1582년경–1666", text: "잠깐 스친 표정을 빠른 붓으로 낚아챘습니다. 소매의 자수를 가까이서 보면 휘갈긴 선입니다.", works: [w("history/hals-laughing-cavalier", "웃고 있는 기사", "1624", "wallace")], from: [{ from: "rubens", how: "루벤스의 도시 안트베르펜에 다녀왔습니다" }] },
        ],
      ],
      [
        { id: "poussin", name: "니콜라 푸생", years: "1594–1665", text: "로마에 산 프랑스 화가. 바로크의 소란 속에서 고대처럼 차분한 질서를 지켰습니다. 목동들이 무덤에서 ‘아르카디아에도 나는 있다’는 글을 읽습니다.", works: [w("louvre/poussin-et-in-arcadia-ego", "아르카디아의 목자들", "1638–40년경", "louvre")], from: [{ from: "raphael", how: "균형 잡힌 인물 배치" }, { from: "antiquity", how: "로마에서 재고 그린 고대 조각" }, { from: "titian", how: "젊은 시절 반한 베네치아의 색" }] },
        [
          { id: "claude", rank: "minor", name: "클로드 로랭", years: "1600년경–1682", text: "해를 화면 한가운데에 그렸습니다. 이야기는 작아지고 빛이 가득한 풍경이 커졌습니다.", works: [w("national-gallery/claude-lorrain-the-embarkation-of-the-queen-of-sheba", "시바 여왕의 승선", "1648", "ng")], from: [{ from: "poussin", how: "로마에서 함께 들판을 그리러 다닌 친구" }] },
          { id: "latour", rank: "minor", name: "조르주 드 라투르", years: "1593–1652", face: false, text: "촛불 하나로 방을 채운 프랑스 화가. 200년 넘게 잊혔다가 20세기에 다시 발견되었습니다.", works: [w("louvre/la-tour-magdalene-with-the-smoking-flame", "등불 앞의 막달라 마리아", "1640–45년경", "louvre")], from: [{ from: "caravaggio", how: "격렬한 빛을 촛불의 침묵으로 바꾸었습니다" }] },
        ],
      ],
    ],
  },
  {
    id: "rococo", name: "로코코", span: [1715, 1780], wall: "#f5c8d0", ink: "#47101f",
    headline: "왕이 떠난 뒤의 분홍빛 파티",
    text: "루이 14세가 죽자 귀족들은 베르사유를 떠나 파리의 저택으로 돌아왔습니다. 거실에 걸 그림은 작고 달콤하고 가벼워야 했습니다. 혁명이 오기 전 마지막 놀이입니다.",
    rows: [
      [
        { id: "watteau", name: "앙투안 바토", years: "1684–1721", text: "공원에서 사랑을 속삭이는 사람들. 즐거운데 어딘가 쓸쓸합니다. 이런 그림을 위해 ‘우아한 연회’라는 이름이 새로 생겼습니다.", works: [w("louvre/watteau-the-embarkation-for-cythera", "키테라섬의 순례", "1717", "louvre")], from: [{ from: "rubens", how: "파리에 걸린 마리 드 메디시스 연작을 보며 색을 배웠습니다" }] },
        { id: "fragonard", name: "장오노레 프라고나르", years: "1732–1806", text: "그네를 미는 사람은 뒤에, 연인은 덤불 속에 있습니다. 날아가는 신발 한 짝이 이 시대를 다 말해 줍니다.", works: [w("history/fragonard-swing", "그네", "1767–68년경", "wallace")], from: [{ from: "boucher", teacher: "sure", how: "스승의 화사한 색과 장난기를 이어받았습니다" }] },
        [
          { id: "boucher", rank: "minor", name: "프랑수아 부셰", years: "1703–1770", text: "왕의 애인 퐁파두르 부인이 아낀 화가. 여신도 진주와 비단에 둘러싸여 있습니다.", works: [w("louvre/boucher-diana-leaving-her-bath", "목욕을 마친 디아나", "1742", "louvre")], from: [{ from: "watteau", how: "바토의 그림을 판화로 옮기며 일을 시작했습니다" }] },
        ],
      ],
    ],
  },
  {
    id: "neoclassic-romantic", name: "신고전주의와 낭만주의", span: [1784, 1850], wall: "#8c2420", ink: "#ffffff",
    headline: "이성과 감정이 한 벽에서 싸우다",
    text: "프랑스 혁명과 나폴레옹의 시대. 한쪽은 고대 로마처럼 단단한 선으로 의무를 외치고, 다른 쪽은 폭풍 같은 색으로 자유와 공포를 그렸습니다. 루브르의 붉은 방에서 둘이 마주 봅니다. 바다 건너 영국에서는 풍경이 주인공이 됩니다.",
    rows: [
      [
        { id: "david", name: "자크루이 다비드", years: "1748–1825", text: "나라를 위해 칼을 받는 세 형제. 팔과 다리가 자로 그은 듯 곧고, 배경은 텅 비었습니다. 5년 뒤 혁명이 일어났습니다.", works: [w("louvre/david-the-oath-of-the-horatii", "호라티우스 형제의 맹세", "1784", "louvre")], from: [{ from: "fragonard", how: "분홍빛 놀이는 끝, 의무와 희생을 그렸습니다", against: true }, { from: "antiquity", how: "부조처럼 늘어선 인물" }, { from: "poussin", how: "엄격한 구도의 프랑스 선배" }] },
        { id: "ingres", name: "도미니크 앵그르", years: "1780–1867", text: "등이 너무 깁니다. 아름다운 곡선을 위해 등뼈를 늘렸다는 말을 들었습니다. 그에게는 색보다 선이 먼저였습니다.", works: [w("louvre/ingres-grande-odalisque", "그랑드 오달리스크", "1814", "louvre")], from: [{ from: "david", teacher: "sure", how: "정확한 선과 고대 취향을 배웠습니다" }, { from: "raphael", how: "평생 라파엘로를 우러러보았습니다" }] },
        [
          { id: "goya", rank: "minor", name: "프란시스코 고야", years: "1746–1828", text: "스페인의 궁정화가. 검은 레이스 너머로 사람의 성격이 보입니다. 빠르고 과감한 붓이 다음 세기를 앞당겼습니다.", works: [w("national-gallery/goya-portrait-of-dona-isabel-de-porcel", "이사벨 데 포르셀 부인", "1805년 이전", "ng")], from: [{ from: "velazquez", how: "궁정에 걸린 벨라스케스를 판화로 옮기며 배웠습니다" }] },
        ],
      ],
      [
        { id: "gericault", name: "테오도르 제리코", years: "1791–1824", text: "실제 난파 사건을 신화만큼 크게 그렸습니다. 쓰러진 몸에서 시작해 멀리 보이는 배를 향해 피라미드처럼 솟습니다.", works: [w("louvre/gericault-the-raft-of-the-medusa", "메두사호의 뗏목", "1818–19", "louvre")], from: [{ from: "michelangelo", how: "로마에서 본 뒤틀린 근육" }] },
        { id: "delacroix", name: "외젠 들라크루아", years: "1798–1863", text: "1830년 7월 혁명의 바리케이드. 자유가 사람의 모습으로 나타나 깃발을 듭니다. 화면 곳곳에서 파랑, 하양, 빨강을 찾아보세요.", works: [w("louvre/delacroix-liberty-leading-the-people", "민중을 이끄는 자유의 여신", "1830", "louvre")], from: [{ from: "gericault", how: "메두사호의 뗏목에 모델로 엎드렸습니다" }, { from: "constable", how: "건초 마차의 반짝이는 색에 놀랐습니다" }, { from: "rubens", how: "출렁이는 색과 살" }, { from: "veronese", how: "베네치아 색의 비밀을 찾아 루브르에서 연구했습니다" }, { from: "ingres", how: "선이냐 색이냐, 평생의 맞수", against: true }] },
        [
          { id: "constable", rank: "minor", name: "존 컨스터블", years: "1776–1837", text: "고향의 개울을 역사화만큼 크게 그렸습니다. 나뭇잎에 튄 흰 점이 햇빛처럼 반짝입니다. 1824년 파리에서 금메달을 받았습니다.", works: [w("national-gallery/constable-the-hay-wain", "건초 마차", "1821", "ng")], from: [{ from: "rubens", how: "루벤스의 풍경화를 사랑했습니다", pair: [w("national-gallery/rubens-a-view-of-het-steen-in-the-early-morning", "이른 아침의 헤트 스테인 풍경", "1636년경", "ng"), null] }, { from: "claude", how: "어린 시절 처음 반한 거장의 풍경" }] },
        ],
      ],
      [
        { id: "turner", rank: "master", name: "J. M. W. 터너", years: "1775–1851", text: "늙은 전함이 증기선에 끌려 해체되러 갑니다. 말년으로 갈수록 형태는 녹고 빛과 안개만 남습니다. 비, 증기, 속도에서는 기차가 빛 속을 달립니다.", works: [w("national-gallery/turner-the-fighting-temeraire", "전함 테메레르", "1839", "ng"), w("national-gallery/turner-rain-steam-and-speed-the-great-western-railway", "비, 증기, 속도", "1844", "ng")], from: [{ from: "claude", how: "자기 그림을 클로드의 그림 옆에 걸어 달라고 유언했습니다. 내셔널 갤러리가 지키고 있습니다", pair: [null, w("national-gallery/turner-dido-building-carthage", "카르타고를 건설하는 디도", "1815", "ng")] }] },
      ],
    ],
  },
  {
    id: "realism", name: "사실주의와 라파엘전파", span: [1848, 1870], wall: "#485157", ink: "#ffffff",
    headline: "신화를 치우고 옆 사람을 그리다",
    text: "영웅과 여신이 차지하던 큰 화면에 농부와 이웃, 파리의 여자가 들어섭니다. 사람들은 못생겼다고, 뻔뻔하다고 화를 냈습니다. 현대미술의 첫 스캔들입니다. 같은 때 런던에서는 스무 살 안팎의 화가들이 라파엘전파를 만들어 학교에 반기를 들었습니다.",
    rows: [
      [
        [
          { id: "revolution", outside: true, name: "1848년 혁명", years: "파리에서 유럽으로", text: "농민과 노동자가 역사의 주인공으로 나섰습니다." },
          { id: "photo", outside: true, name: "사진의 발명", years: "1839", text: "똑같이 옮기는 일은 사진이 맡습니다. 그럼 그림은 무엇을 해야 할까요?", image: "history/daguerre-boulevard", caption: "다게르, 탕플 대로, 1838" },
        ],
        { id: "courbet", name: "귀스타브 쿠르베", years: "1819–1877", text: "시골 마을의 장례식을 폭 6미터가 넘게 그렸습니다. 왕의 대관식에나 어울리던 크기입니다. 천사를 보여 주면 그리겠다고 했습니다.", works: [w("orsay/courbet-a-burial-at-ornans", "오르낭의 매장", "1849–50", "orsay")], from: [{ from: "revolution", how: "평범한 사람도 큰 그림의 주인공" }, { from: "delacroix", how: "상상 대신 본 것만 그리겠다", against: true }] },
      ],
      [
        { id: "millet", name: "장프랑수아 밀레", years: "1814–1875", text: "추수가 끝난 밭에서 떨어진 이삭을 줍고, 저녁 종이 울리면 기도합니다. 가난한 농부의 하루를 성화처럼 그렸습니다.", works: [{ ...w("orsay/millet-the-gleaners", "이삭 줍는 여인들", "1857", "orsay"), away: "2027년 3월까지 도쿄 전시" }, w("orsay/millet-the-angelus", "만종", "1857–59", "orsay")], from: [{ from: "revolution", how: "땅에서 일하는 사람의 존엄" }] },
        { id: "millais", name: "존 에버렛 밀레이", years: "1829–1896", text: "햄릿의 오필리아. 모델은 물을 채운 욕조에 누워 포즈를 취하다 심한 감기에 걸렸습니다. 풀 한 포기까지 야외에서 보고 그렸습니다.", works: [w("history/millais-ophelia", "오필리아", "1851–52", "britain")], group: { name: "라파엘전파", years: "1848년 런던", text: "라파엘로를 정답으로 가르치던 미술 학교에 맞서, 그 이전의 맑고 정직한 그림으로 돌아가자던 모임입니다. 밀레이, 로세티, 헌트가 시작했습니다. 젖은 흰 바탕에 칠한 보석 같은 색, 잎사귀 하나까지 그린 자연, 셰익스피어와 중세 전설, 뜻을 숨긴 꽃을 찾아보세요." }, from: [{ from: "raphael", how: "라파엘로를 정답으로 삼은 학교식 그림을 거부했습니다", against: true }, { from: "vaneyck", how: "내셔널 갤러리에 막 들어온 아르놀피니 부부의 선명함" }] },
      ],
      [
        { id: "manet", rank: "pivot", name: "에두아르 마네", years: "1832–1883", text: "옛 거장의 구도에 지금의 파리 사람을 앉혔습니다. 여신이 아닌 여자가 관객을 똑바로 봅니다. 그림자를 지운 납작한 색도 충격이었습니다. 인상주의의 문이 여기서 열립니다.", works: [w("history/manet-luncheon-on-the-grass", "풀밭 위의 점심 식사", "1863", "orsay"), w("history/manet-bar", "폴리베르제르의 술집", "1882", "courtauld")], from: [{ from: "titian", how: "전원의 합주를 오늘의 파리로 옮겼습니다" }, { from: "velazquez", how: "‘화가 중의 화가’라고 불렀습니다", pair: [w("national-gallery/velazquez-philip-iv-in-brown-and-silver", "갈색과 은색 옷의 펠리페 4세", "1631–32년경", "ng"), w("orsay/manet-the-fifer", "피리 부는 소년", "1866", "orsay")] }, { from: "goya", how: "오르세에 있는 발코니는 고야의 구도에서 나왔습니다", pair: [null, w("orsay/manet-the-balcony", "발코니", "1868–69", "orsay")] }, { from: "courbet", how: "지금 여기를 그리라" }] },
      ],
    ],
  },
  {
    id: "impressionism", name: "인상주의", span: [1872, 1886], wall: "#c2d9f1", ink: "#10264a",
    headline: "사물이 아니라 빛을 그리다",
    text: "화가들이 작업실 밖으로 나갑니다. 해가 움직이기 전에 끝내야 하니 붓은 빨라지고, 그림자는 검정 대신 파랑과 보라가 됩니다. 살롱에 떨어진 이들이 1874년 직접 전시를 열었고, 비웃던 기자가 붙인 별명이 이름이 되었습니다.",
    rows: [
      [
        [
          { id: "tube", outside: true, name: "튜브 물감", years: "1841", text: "물감을 들고 나갈 수 있게 되자 야외가 작업실이 되었습니다." },
          { id: "ukiyoe", outside: true, name: "일본 판화 우키요에", years: "1850년대부터", text: "그림자 없는 색, 대담하게 잘린 구도. 파리의 화가들이 앞다투어 모았습니다.", image: "history/hokusai-great-wave", caption: "호쿠사이, 가나가와의 큰 파도, 1831년경" },
        ],
        { id: "monet", rank: "master", name: "클로드 모네", years: "1840–1926", text: "역은 증기로 가득하고, 연못은 빛을 비춥니다. 같은 장소를 시간을 바꿔 가며 거듭 그렸습니다. 주인공은 기차도 꽃도 아닌 공기입니다.", works: [w("orsay/monet-la-gare-saint-lazare", "생라자르역", "1877", "orsay"), w("national-gallery/monet-the-water-lily-pond", "수련 연못", "1899", "ng")], from: [{ from: "manet", how: "밝고 납작한 색, 오늘의 풍경", pair: [null, w("orsay/monet-luncheon-on-the-grass", "풀밭 위의 점심 식사", "1865–66", "orsay")] }, { from: "turner", how: "1870년 전쟁을 피해 간 런던에서 보았습니다", pair: [w("national-gallery/turner-rain-steam-and-speed-the-great-western-railway", "비, 증기, 속도", "1844", "ng"), w("orsay/monet-london-the-houses-of-parliament-sunlight-opening-in-fog", "런던 국회의사당, 안개 속의 햇빛", "1904", "orsay")] }, { from: "tube", how: "물감을 들고 강가로" }, { from: "ukiyoe", how: "정원에 일본식 다리를 놓았습니다", pair: [null, w("national-gallery/monet-the-water-lily-pond", "수련 연못", "1899", "ng")] }] },
      ],
      [
        { id: "renoir", name: "오귀스트 르누아르", years: "1841–1919", text: "몽마르트르의 일요일 오후. 나뭇잎 사이로 떨어진 빛이 옷과 얼굴 위에서 동그랗게 흔들립니다.", works: [w("orsay/renoir-bal-du-moulin-de-la-galette", "물랭 드 라 갈레트의 무도회", "1876", "orsay")], from: [{ from: "delacroix", how: "따뜻하게 섞이는 색" }, { from: "tube", how: "모네와 나란히 앉아 야외에서" }] },
        { id: "degas", name: "에드가 드가", years: "1834–1917", text: "무대가 아니라 연습실을 그렸습니다. 등을 긁고 하품하는 무용수들이 화면 가장자리에서 뚝 잘립니다.", works: [w("orsay/degas-the-ballet-class", "발레 수업", "1871–74", "orsay")], from: [{ from: "ingres", how: "젊은 시절 만난 앵그르가 선을 많이 그으라고 했습니다", pair: [null, w("orsay/degas-the-bellelli-family", "벨렐리 가족", "1858–67", "orsay")] }, { from: "photo", how: "우연히 찍힌 듯 잘린 화면" }, { from: "ukiyoe", how: "비스듬한 바닥과 텅 빈 공간" }] },
        { id: "rodin", name: "오귀스트 로댕", years: "1840–1917", text: "매끈한 마무리를 거부한 조각의 인상주의. 문 위쪽에 턱을 괸 ‘생각하는 사람’이 있습니다.", works: [w("orsay/rodin-the-gates-of-hell", "지옥의 문", "1880–1917", "orsay")], from: [{ from: "michelangelo", how: "이탈리아에서 보고 미완성의 힘을 배웠습니다" }] },
        [
          { id: "morisot", rank: "minor", name: "베르트 모리조", years: "1841–1895", text: "첫 인상주의 전시에 참여한 유일한 여성 화가. 언니와 잠든 조카를 얇은 흰색으로 그렸습니다.", works: [w("orsay/morisot-the-cradle", "요람", "1872", "orsay")], from: [{ from: "manet", how: "서로의 그림에 영향을 준 동료이자 모델", pair: [w("orsay/manet-berthe-morisot-with-a-bouquet-of-violets", "제비꽃 다발을 든 베르트 모리조", "1872", "orsay"), null] }] },
        ],
      ],
      [
        { id: "sargent", name: "존 싱어 사전트", years: "1856–1925", text: "해가 진 뒤 등불과 하늘빛이 같아지는 몇 분. 그 빛을 잡으려고 1885년과 이듬해 가을, 저녁마다 정원에 캔버스를 세웠습니다. 상류층 초상으로 이름난 미국 화가가 영국에서 그린 인상주의입니다.", works: [w("history/sargent-carnation-lily-lily-rose", "카네이션, 백합, 백합, 장미", "1885–86", "britain")], from: [{ from: "monet", how: "친구가 되어 야외에서 그리는 모네를 그림으로 남겼습니다", pair: [w("national-gallery/monet-the-water-lily-pond", "수련 연못", "1899", "ng"), null] }, { from: "velazquez", how: "마드리드에서 시녀들을 따라 그리며 배웠습니다" }, { from: "millais", how: "꽃 하나하나를 또렷이 그린 라파엘전파의 정원" }] },
        { id: "waterlilies", name: "모네의 마지막 방", years: "1914–1926", face: false, text: "인상주의가 끝나고도 모네는 40년을 더 그렸습니다. 눈이 흐려진 노화가의 연못은 지평선도 가장자리도 없습니다. 추상화가 코앞입니다.", works: [w("tour/orangerie-monet-water-lilies-wall", "수련, 타원형 전시실", "1914–26", "orangerie")], from: [{ from: "monet", how: "정원에서 40년", pair: [w("national-gallery/monet-the-water-lily-pond", "수련 연못", "1899", "ng"), null] }] },
      ],
    ],
  },
  {
    id: "post-impressionism", name: "후기 인상주의", span: [1884, 1906], wall: "#ffd22b", ink: "#291a00",
    headline: "네 사람이 네 갈래 길을 내다",
    text: "인상주의가 눈에 보이는 빛을 그렸다면, 다음 세대는 그 너머를 찾습니다. 쇠라는 과학, 세잔은 구조, 반 고흐는 감정, 고갱은 상징으로 갔습니다. 20세기 미술은 모두 이 갈림길에서 출발합니다.",
    rows: [
      [
        { id: "seurat", name: "조르주 쇠라", years: "1859–1891", text: "강가에서 쉬는 노동자들. 스치는 순간을 계산해서 영원히 멈춰 세웠습니다. 나중에 모자 위에 작은 색점을 덧찍었습니다.", works: [w("national-gallery/seurat-bathers-at-asnieres", "아스니에르의 물놀이", "1884", "ng")], from: [{ from: "monet", how: "즉흥적인 붓질을 계산된 점으로 바꾸었습니다", against: true }, { from: "delacroix", how: "나란히 놓인 색이 서로를 밝힌다는 생각" }, { from: "piero", how: "학교에 걸린 모사화에서 본 고요하고 단단한 인물" }] },
        { id: "gauguin", name: "폴 고갱", years: "1848–1903", text: "보이는 대로가 아니라 기억하는 대로. 넓고 납작한 색면으로 타히티를 그렸습니다. 코톨드의 테 레리오아는 타히티 말로 꿈입니다. 같은 해에 그린 네버모어도 코톨드에서 찾아보세요. 낙원을 찾는 유럽인의 시선이라는 비판도 함께 받습니다.", works: [w("orsay/gauguin-tahitian-women-on-the-beach", "해변의 타히티 여인들", "1891", "orsay"), { ...w("tour/courtauld-gallery-gauguin", "테 레리오아(꿈)", "1897", "courtauld"), away: "" }], from: [{ from: "vangogh", how: "아를의 노란 집에서 함께 살며 다투었습니다" }] },
        [
          { id: "lautrec", rank: "minor", name: "툴루즈로트레크", years: "1864–1901", text: "몽마르트르 밤의 화가. 무대 뒤에서 쉬는 여자의 등을 그렸습니다. 포스터를 예술로 만든 사람이기도 합니다.", works: [w("orsay/toulouse-lautrec-la-toilette", "화장", "1889", "orsay")], from: [{ from: "degas", how: "무대 뒤를 엿보는 구도" }] },
          { id: "munch", rank: "minor", name: "에드바르 뭉크", years: "1863–1944", text: "어린 시절 누나를 잃은 기억을 평생 여섯 번 그렸습니다. 긁힌 물감 자국이 눈물처럼 흐릅니다.", works: [w("tate-modern/munch-the-sick-child", "아픈 아이", "1907", "modern")], from: [{ from: "gauguin", how: "파리에서 본 납작한 색면" }, { from: "vangogh", how: "마음속을 그대로 드러내는 붓" }] },
        ],
      ],
      [
        { id: "vangogh", rank: "master", name: "빈센트 반 고흐", years: "1853–1890", text: "노랑 위에 노랑. 물감을 두껍게 올려 해바라기가 조각처럼 솟았습니다. 친구 고갱의 방에 걸려고 그렸지만 고갱은 아홉 주 만에 떠났습니다. 바로 그 뒤의 얼굴이 귀에 붕대를 감은 자화상입니다.", works: [w("national-gallery/van-gogh-sunflowers", "해바라기", "1888", "ng"), w("history/van-gogh-bandaged-ear", "귀에 붕대를 감은 자화상", "1889", "courtauld"), { ...w("orsay/van-gogh-starry-night-over-the-rhone", "론강의 별이 빛나는 밤", "1888", "orsay"), away: "2027년 3월까지 도쿄 전시" }], from: [{ from: "millet", how: "씨 뿌리는 사람과 농부를 수없이 따라 그렸습니다", pair: [null, w("tate-modern/van-gogh-farms-near-auvers", "오베르 근처의 농가", "1890", "modern")] }, { from: "ukiyoe", how: "수백 장을 모았습니다. 자화상 뒤에도 걸려 있습니다", pair: [null, w("history/van-gogh-bandaged-ear", "귀에 붕대를 감은 자화상", "1889", "courtauld")] }, { from: "delacroix", how: "감정을 말하는 색" }, { from: "seurat", how: "파리에서 본 점이 짧은 획이 되었습니다", pair: [null, w("orsay/van-gogh-self-portrait", "자화상", "1889", "orsay")] }] },
      ],
      [
        { id: "cezanne", rank: "master", name: "폴 세잔", years: "1839–1906", text: "접시는 기울고 식탁은 휘었습니다. 한자리에서 본 모습이 아니라 여러 번 본 것을 한 화면에 쌓았기 때문입니다. 카드놀이 하는 농부들은 기둥처럼 묵직하고, 목욕하는 사람들에서는 몸마저 나무와 땅처럼 쌓아 올립니다. 마티스와 피카소가 여기서 출발합니다.", works: [w("orsay/cezanne-apples-and-oranges", "사과와 오렌지", "1899년경", "orsay"), { ...w("history/cezanne-bathers", "목욕하는 사람들", "1894–1905년경", "ng"), away: "2027년 1월 17일까지 파리 전시" }, w("tour/courtauld-gallery-cezanne", "카드놀이 하는 사람들", "1892–96년경", "courtauld")], from: [{ from: "monet", how: "인상주의를 미술관의 그림처럼 단단하게 만들고 싶어 했습니다" }, { from: "poussin", how: "‘자연을 보며 푸생을 다시 하겠다’는 말이 전합니다", pair: [null, w("orsay/cezanne-la-montagne-saint-victoire", "생트빅투아르산", "1890년경", "orsay")] }] },
      ],
    ],
  },
  {
    id: "modern", name: "야수파, 입체파, 추상", span: [1905, 1917], wall: "#f2612b", ink: "#1f0b02",
    headline: "색이 풀려나고, 형태가 부서지다",
    text: "10년 남짓한 사이에 500년 묵은 규칙이 무너집니다. 얼굴은 초록이어도 되고, 앞과 옆을 한꺼번에 보여도 되고, 마침내 아무것도 닮지 않아도 됩니다.",
    rows: [
      [
        { id: "matisse", rank: "master", name: "앙리 마티스", years: "1869–1954", text: "야수파의 우두머리. 색은 사물을 설명하지 않고 스스로 노래합니다. 말년에는 가위로 색을 오렸습니다. 그 끝이 테이트 모던의 달팽이입니다.", works: [w("tour/paris-modern-art-museum-matisse", "춤", "1931–33", "mam"), w("tour/tate-modern-matisse", "달팽이", "1953", "modern")], from: [{ from: "cezanne", how: "없는 돈에 목욕하는 사람들 연작 한 점을 사서 37년간 간직했습니다", pair: [w("history/cezanne-bathers", "목욕하는 사람들", "1894–1905년경", "ng"), null] }, { from: "gauguin", how: "현실에서 풀려난 색면" }] },
        [
          { id: "derain", rank: "minor", name: "앙드레 드랭", years: "1880–1954", text: "1905년 여름, 두 친구가 서로를 그렸습니다. 왼쪽은 드랭이 그린 마티스, 오른쪽은 마티스가 그린 드랭입니다. 비평가가 ‘야수들’이라고 부른 색입니다.", works: [w("tate-modern/derain-henri-matisse", "앙리 마티스", "1905", "modern"), { ...w("tate-modern/matisse-andre-derain", "앙드레 드랭", "1905", "modern"), by: "앙리 마티스" }], from: [{ from: "matisse", how: "바닷가 마을 콜리우르에서 함께 보낸 여름", pair: [{ ...w("tate-modern/matisse-andre-derain", "앙드레 드랭", "1905", "modern") }, null] }, { from: "vangogh", how: "1901년 파리 회고전에서 받은 충격", pair: [null, w("tate-modern/derain-the-pool-of-london", "런던 풀", "1906", "modern")] }] },
          { id: "africa", outside: true, name: "아프리카 조각", years: "1906년 무렵", text: "파리 박물관의 가면이 얼굴을 그리는 법을 바꿉니다. 식민지에서 가져온 것이었습니다." },
        ],
      ],
      [
        { id: "picasso", rank: "pivot", name: "파블로 피카소", years: "1881–1973", text: "옆얼굴에 두 눈이 다 있습니다. 여러 방향에서 본 것을 한 얼굴에 모으는 입체파의 방법으로, 전쟁에 자식을 잃은 울음을 그렸습니다.", works: [w("history/picasso-weeping-woman", "우는 여인", "1937", "modern")], from: [{ from: "cezanne", how: "‘우리 모두의 아버지’라고 불렀습니다", pair: [w("history/cezanne-bathers", "목욕하는 사람들", "1894–1905년경", "ng"), null] }, { from: "africa", how: "가면처럼 깎인 얼굴" }] },
      ],
      [
        { id: "kandinsky", name: "바실리 칸딘스키", years: "1866–1944", text: "언덕 위에 창을 든 기병이 숨어 있습니다. 알아볼 수 있는 것이 사라지기 직전, 색과 선이 음악처럼 울립니다.", works: [w("tate-modern/kandinsky-cossacks", "코사크", "1910–11", "modern")], from: [{ from: "monet", how: "모스크바에서 건초더미를 보고, 무엇인지 몰라도 감동할 수 있음을 알았습니다", pair: [w("orsay/monet-haystacks-end-of-summer", "건초더미, 여름의 끝", "1891", "orsay"), null] }] },
        { id: "braque", name: "조르주 브라크", years: "1882–1963", text: "악기를 유리처럼 깨서 다시 맞췄습니다. 이 무렵 피카소와는 서명이 없으면 구별하기 어려울 만큼 닮았습니다.", works: [w("tate-modern/braque-mandora", "만돌라", "1909–10", "modern")], from: [{ from: "cezanne", how: "세잔이 그린 마을 에스타크를 찾아갔습니다", pair: [w("orsay/cezanne-la-montagne-saint-victoire", "생트빅투아르산", "1890년경", "orsay"), null] }, { from: "picasso", how: "‘한 밧줄에 묶인 등반가’처럼 함께" }] },
        { id: "mondrian", name: "피트 몬드리안", years: "1872–1944", text: "나무를 그리다 가지만, 가지를 그리다 선만 남겼습니다. 수평과 수직, 세 가지 색으로 세상의 균형을 말합니다.", works: [w("tate-modern/mondrian-composition-with-red-yellow-and-blue", "빨강, 파랑, 노랑의 구성", "1937–42", "modern")], from: [{ from: "picasso", how: "파리에서 본 입체파를 끝까지 밀어붙였습니다", pair: [w("tate-modern/picasso-the-three-dancers", "세 무용수", "1925", "modern"), w("tate-modern/mondrian-the-tree-a", "나무 A", "1913년경", "modern")] }] },
        { id: "modigliani", name: "아메데오 모딜리아니", years: "1884–1920", text: "길쭉한 얼굴, 아몬드 눈. 어느 유파에도 들지 않았지만 한눈에 알아봅니다.", works: [w("tate-modern/modigliani-the-little-peasant", "어린 농부", "1918년경", "modern")], from: [{ from: "africa", how: "조각을 하며 익힌 긴 목과 코" }, { from: "cezanne", how: "의자에 앉은 시골 사람" }] },
      ],
    ],
  },
  {
    id: "surrealism", name: "다다와 초현실주의", span: [1917, 1939], wall: "#3a2a63", ink: "#ffffff",
    headline: "아름다움을 의심하고, 꿈을 뒤지다",
    text: "합리적이라던 유럽이 서로를 기관총으로 쏘았습니다. 어떤 이는 예술 자체를 비웃었고, 어떤 이는 이성이 닿지 않는 꿈속으로 들어갔습니다. 이제 질문은 ‘잘 그렸나’가 아니라 ‘예술이 무엇인가’입니다.",
    rows: [
      [
        [
          { id: "war", outside: true, name: "제1차 세계대전", years: "1914–1918", text: "문명을 믿을 수 없게 되자, 그 문명이 만든 예술도 믿지 않았습니다." },
          { id: "freud", outside: true, name: "프로이트의 무의식", years: "1900", text: "꿈에는 우리가 모르는 우리가 있다는 생각입니다." },
        ],
        { id: "duchamp", rank: "master", name: "마르셀 뒤샹", years: "1887–1968", text: "가게에서 산 소변기에 서명해 전시에 냈습니다. 만들지 않고 고르기만 해도 예술일까요? 20세기 후반의 미술은 이 질문에 대한 긴 답입니다.", works: [w("tour/tate-modern-duchamp", "샘", "1917, 1964년 복제", "modern")], from: [{ from: "war", how: "모든 권위를 비웃은 다다" }, { from: "leonardo", how: "모나리자 엽서에 콧수염을 그렸습니다", against: true }] },
      ],
      [
        { id: "chirico", name: "조르조 데 키리코", years: "1888–1978", text: "텅 빈 광장, 머리 없는 석고상, 난데없는 바나나 한 다발. 멀리 기차가 지나갑니다. 초현실주의라는 말이 퍼지기 10년 전에 꿈의 무대를 먼저 지었습니다.", works: [w("history/de-chirico-uncertainty-of-the-poet", "시인의 불확실성", "1913", "modern")], from: [{ from: "antiquity", how: "그리스에서 자라며 본 조각상을 낯선 광장에 세웠습니다" }] },
        { id: "dali", name: "살바도르 달리", years: "1904–1989", text: "물에 비친 자신과 사랑에 빠진 나르키소스가 바로 옆에서 알을 쥔 손으로 바뀝니다. 말도 안 되는 장면을 사진처럼 꼼꼼하게 그렸습니다.", works: [w("tate-modern/dali-metamorphosis-of-narcissus", "나르키소스의 변형", "1937", "modern")], from: [{ from: "chirico", how: "텅 빈 공간과 긴 그림자를 이어받았습니다" }, { from: "freud", how: "이 그림을 들고 런던의 프로이트를 찾아갔습니다" }, { from: "millet", how: "만종에 사로잡혀 책 한 권을 썼습니다", pair: [w("orsay/millet-the-angelus", "만종", "1857–59", "orsay"), null] }, { from: "vermeer", how: "루브르에서 레이스 뜨는 여인을 따라 그렸습니다" }] },
        { id: "magritte", name: "르네 마그리트", years: "1898–1967", text: "평범한 물건을 평범하게 그렸는데 이상합니다. 잠든 사람 아래 거울, 새, 모자, 촛불이 비석처럼 박혀 있습니다.", works: [w("tate-modern/magritte-the-reckless-sleeper", "무모한 잠꾸러기", "1928", "modern")], from: [{ from: "chirico", how: "그의 그림을 인쇄물로 보고 눈물을 흘렸다고 합니다" }, { from: "ernst", how: "엉뚱한 것끼리 붙이는 콜라주" }] },
        [
          { id: "ernst", rank: "minor", name: "막스 에른스트", years: "1891–1976", text: "곡식 저장통이 코끼리가 되었습니다. 상관없는 것들을 이어 붙여 악몽을 만들었습니다. 그는 전쟁에 나갔던 군인입니다.", works: [w("tate-modern/ernst-celebes", "셀레베스", "1921", "modern")], from: [{ from: "chirico", how: "잡지에서 보고 그림의 방향을 바꾸었습니다" }, { from: "war", how: "참호에서 돌아온 사람의 꿈" }, { from: "freud", how: "대학에서 심리학을 공부했습니다" }, { from: "bosch", how: "사람과 짐승이 뒤섞인 악몽의 조상" }] },
          { id: "miro", rank: "minor", name: "호안 미로", years: "1893–1983", text: "손이 가는 대로 그리다 별과 눈과 새가 되었습니다. 이 자유로운 선이 바다 건너 뉴욕으로 갑니다.", works: [w("tate-modern/miro-women-and-bird-in-the-moonlight", "달빛 속의 여인과 새", "1949", "modern")], from: [{ from: "freud", how: "생각하지 않고 그리는 자동기술" }, { from: "picasso", how: "파리에 오자마자 찾아간 고향 선배" }] },
        ],
      ],
    ],
  },
  {
    id: "abstract-expressionism", name: "추상표현주의", span: [1944, 1960], wall: "#d8d4ca", ink: "#1c1a18",
    headline: "무엇을 그렸는지 묻지 마세요",
    text: "두 번째 전쟁이 끝나자 미술의 수도는 파리에서 뉴욕으로 옮겨 갑니다. 화면은 벽만큼 커지고 그리는 행동과 색 자체가 내용이 됩니다. 유럽에 남은 이들은 상처 입은 몸을 붙들었습니다.",
    rows: [
      [
        [
          { id: "war2", outside: true, name: "제2차 세계대전", years: "1939–1945", text: "유럽의 화가들이 뉴욕으로 피난했습니다. 남은 이들은 폐허를 보았습니다." },
        ],
        { id: "bacon", name: "프랜시스 베이컨", years: "1909–1992", text: "전쟁이 끝나 가던 런던에서 관객을 얼어붙게 한 세 폭. 비명만 남은 몸입니다.", works: [w("tour/tate-britain-bacon", "십자가 책형 아래 인물들을 위한 세 습작", "1944년경", "britain")], from: [{ from: "picasso", how: "피카소 전시를 보고 화가가 되기로 했습니다", pair: [w("tate-modern/picasso-the-three-dancers", "세 무용수", "1925", "modern"), null] }, { from: "velazquez", how: "교황의 초상을 수십 번 비명으로 바꾸었습니다" }, { from: "vangogh", how: "길 위의 반 고흐를 연작으로 그렸습니다", pair: [w("history/van-gogh-bandaged-ear", "귀에 붕대를 감은 자화상", "1889", "courtauld"), w("tate-modern/bacon-study-for-a-portrait-of-van-gogh-iv", "반 고흐 초상을 위한 습작 IV", "1957", "modern")] }, { from: "war2", how: "폐허와 함께 온 형상" }] },
        { id: "rothko", name: "마크 로스코", years: "1903–1970", text: "고급 식당에 걸기로 한 벽화를 거두어들여 테이트에 보냈습니다. 어두운 방에 앉아 5분만 바라보세요. 색이 천천히 숨을 쉽니다.", works: [w("tour/tate-modern-rothko", "시그램 벽화", "1958–59", "modern")], from: [{ from: "matisse", how: "뉴욕에 걸린 붉은 화실 앞에 몇 번이고 섰습니다" }, { from: "turner", how: "‘터너라는 사람, 나한테 많이 배웠더군’ 하고 농담했습니다" }] },
      ],
      [
        { id: "pollock", name: "잭슨 폴록", years: "1912–1956", text: "캔버스를 바닥에 놓고 물감을 흘리고 뿌렸습니다. 그림은 결과이면서 몸이 지나간 기록입니다.", works: [w("tour/tate-modern-pollock", "넘버 14", "1951", "modern")], from: [{ from: "miro", how: "손이 먼저 가는 선" }, { from: "picasso", how: "넘어서야 했던 거인", pair: [null, w("tate-modern/pollock-naked-man-with-knife", "칼을 든 벌거벗은 남자", "1938–40년경", "modern")] }, { from: "war2", how: "뉴욕으로 피난 온 초현실주의자들" }] },
        { id: "giacometti", name: "알베르토 자코메티", years: "1901–1966", text: "깎고 깎아 바늘만 남은 사람. 그런데도 서 있습니다. 초현실주의에서 돌아와 다시 사람을 보았습니다.", works: [w("tour/tate-modern-giacometti", "탱크스에 선 조각", "전후", "modern")], from: [{ from: "war2", how: "전쟁 뒤의 가느다란 인간" }] },
        { id: "morandi", name: "조르조 모란디", years: "1890–1964", text: "모두가 크고 격렬해질 때 볼로냐의 작은 방에서 병과 그릇을 평생 그렸습니다. 유파와는 거리를 두었습니다. 조금씩 자리를 바꾼 그릇들 사이로 조용한 빛이 고입니다.", works: [w("history/morandi-still-life", "정물", "1946", "modern")], from: [{ from: "cezanne", how: "흔한 물건을 오래 보아 단단한 형태로 세웠습니다" }, { from: "chirico", how: "젊은 시절 한때 그의 고요하고 낯선 정물을 따랐습니다" }] },
      ],
    ],
  },
  {
    id: "contemporary", name: "팝아트와 그 뒤", span: [1960, 2026], wall: "#0b74a6", ink: "#ffffff",
    headline: "슈퍼마켓과 수영장도 미술관으로",
    text: "심각한 추상에 지친 젊은 화가들이 광고와 만화, 통조림을 들여옵니다. 예술과 일상의 경계가 흐려지고, 뒤샹의 질문이 되살아납니다. 이때부터 미술은 한 줄기로 묶이지 않습니다.",
    rows: [
      [
        [
          { id: "media", outside: true, name: "광고, 만화, 텔레비전", years: "1950년대부터", text: "누구나 하루 종일 그림을 보는 시대가 되었습니다." },
        ],
        { id: "warhol", name: "앤디 워홀", years: "1928–1987", text: "마릴린이 세상을 떠난 해에 그 얼굴을 쉰 번 찍었습니다. 왼쪽은 화려하고 오른쪽은 지워집니다. 스타도 상품입니다.", works: [w("tate-modern/warhol-marilyn-diptych", "마릴린 두폭화", "1962", "modern")], from: [{ from: "media", how: "영화 홍보 사진 한 장" }, { from: "duchamp", how: "이미 있는 것을 고르는 예술" }] },
        { id: "lichtenstein", name: "로이 리히텐슈타인", years: "1923–1997", text: "만화 한 칸을 폭 4미터로 키웠습니다. 인쇄용 망점까지 손으로 옮겼습니다.", works: [w("tour/tate-modern-lichtenstein", "꽝!", "1963", "modern")], from: [{ from: "media", how: "전쟁 만화의 한 장면" }, { from: "pollock", how: "감정을 쏟는 붓 자국을 차갑게 지웠습니다", against: true }] },
      ],
      [
        { id: "richter", name: "게르하르트 리히터", years: "1932–", text: "젖은 물감을 커다란 판으로 밀고 긁어냅니다. 무엇이 드러날지는 절반쯤 우연에 맡깁니다. 우연으로 음악을 만든 작곡가 존 케이지의 이름을 붙인 여섯 점이 방 하나를 채웁니다.", works: [w("history/richter-cage", "케이지 1–6", "2006", "modern")], from: [{ from: "pollock", how: "1959년 서독의 전시에서 보고 충격을 받아 2년 뒤 동독을 떠났습니다" }, { from: "lichtenstein", how: "흔한 인쇄물도 그림이 된다는 것을 보았습니다" }, { from: "photo", how: "사진을 그대로 옮긴 뒤 흐리게 문질렀습니다" }] },
        { id: "hirst", name: "데이미언 허스트", years: "1965–", text: "진짜 양이 유리 상자 속에 떠 있습니다. 1990년대 런던의 젊은 작가들은 죽음을 그리지 않고 가져다 놓았습니다.", works: [w("tour/tate-britain-hirst", "무리에서 떨어져", "1994", "britain")], from: [{ from: "duchamp", how: "물건을 그대로 미술관에" }, { from: "bacon", how: "유리 상자에 갇힌 몸" }] },
        [
          { id: "leeufan", rank: "minor", name: "이우환", years: "1936–", text: "붓에 물감을 한 번 묻혀 다할 때까지 내려긋습니다. 사라지는 선이 시간입니다. 런던에서 만나는 한국 태생 화가입니다.", works: [w("tour/tate-modern-lee-ufan", "선으로부터", "1978", "modern")], from: [{ from: "rothko", how: "1971년 뉴욕에서 같은 색면회화의 길을 간 바넷 뉴먼을 보고, 어릴 때 배운 서예를 떠올렸습니다" }] },
        ],
      ],
      [
        { id: "hockney", rank: "master", name: "데이비드 호크니", years: "1937–2026", text: "2초면 사라지는 물보라를 2주 동안 그렸습니다. 뛰어든 사람은 보이지 않습니다. 호크니는 옛 그림을 가장 열심히 본 현대 화가였습니다. 반에이크의 거울을 연구하고, 피카소를 파고들고, 여든이 넘어 아이패드로 노르망디의 사계절을 그렸습니다. 2026년 6월에 세상을 떠났습니다. 700년의 선이 여기로 모입니다.", works: [w("tour/tate-britain-hockney", "더 큰 첨벙", "1967", "britain")], from: [{ from: "piero", how: "그리스도의 세례를 자기 그림 속에 붙여 놓았습니다" }, { from: "vaneyck", how: "옛 거장들이 렌즈를 썼다는 책을 썼습니다" }, { from: "vangogh", how: "자연을 보는 기쁨을 나눈 선배" }, { from: "monet", how: "노르망디 연작을 오랑주리, 수련의 집에서 전시했습니다" }, { from: "matisse", how: "망설임 없는 색" }, { from: "picasso", how: "학생 때 테이트 전시를 여덟 번 보았습니다" }] },
      ],
    ],
  },
];

export const nodes = eras.flatMap(({ rows }) => rows.flat(2));
export const byId = Object.fromEntries(nodes.map((node) => [node.id, node]));

/** 첫 화면의 계보도. x와 y는 백분율이다. */
export type Stop = { id: string; era?: string; label: string; year: string; x: number; y: number; to: string; image?: ImageKey; /** 작은 그림에 보여 줄 부분. 가운데 x, y와 한 변의 길이(짧은 변의 몇 배) */ crop?: [x: number, y: number, side: number] };
const stop = (id: string, era: string, label: string, year: string, x: number, y: number, to: string, image: ImageKey, crop: Stop["crop"]): Stop => ({ id, era, label, year, x, y, to, image, crop });
const outer = (id: string, label: string, year: string, x: number, y: number, to: string): Stop => ({ id, label, year, x, y, to });
export const chart: Stop[] = [
  stop("a", "gothic", "조토", "1300", 50, 3.5, "giotto", "history/giotto-stigmata", [0.5, 0.4, 0.95]),
  stop("b", "florence", "피렌체", "1430", 20, 11.5, "florence", "louvre/leonardo-mona-lisa", [0.47, 0.27, 0.75]),
  stop("c", "flanders", "플랑드르", "1434", 80, 11.5, "flanders", "national-gallery/van-eyck-arnolfini-portrait", [0.55, 0.36, 0.92]),
  stop("e", "venice", "베네치아", "1475", 58, 20, "venice", "national-gallery/titian-bacchus-and-ariadne", [0.41, 0.47, 0.8]),
  stop("f", "baroque", "바로크", "1600", 36, 28.5, "baroque", "history/caravaggio-supper-at-emmaus", [0.56, 0.45, 0.95]),
  stop("g", "rococo", "로코코", "1720", 80, 33.5, "rococo", "history/fragonard-swing", [0.5, 0.6, 0.62]),
  stop("h", "neoclassic-romantic", "신고전주의", "1784", 19, 42, "david", "louvre/david-the-oath-of-the-horatii", [0.38, 0.58, 0.8]),
  stop("i", "neoclassic-romantic", "낭만주의", "1819", 64, 42, "delacroix", "louvre/delacroix-liberty-leading-the-people", [0.52, 0, 0.58]),
  stop("v", "realism", "라파엘전파", "1848", 17, 50.5, "millais", "history/millais-ophelia", [0.38, 0.6, 0.66]),
  stop("j", "realism", "사실주의", "1850", 49.5, 50.5, "realism", "orsay/millet-the-angelus", [0.54, 0.52, 0.8]),
  outer("p", "사진", "1839", 86, 50.5, "photo"),
  outer("u", "우키요에", "1850", 13, 59, "ukiyoe"),
  stop("k", "impressionism", "인상주의", "1874", 69, 59, "impressionism", "national-gallery/monet-the-water-lily-pond", [0.5, 0.4, 0.75]),
  stop("l", "post-impressionism", "후기 인상주의", "1886", 21.5, 67.5, "post-impressionism", "national-gallery/van-gogh-sunflowers", [0.52, 0.45, 1]),
  outer("q", "아프리카 조각", "1906", 57.5, 67.5, "africa"),
  stop("m", "modern", "야수파", "1905", 16, 77, "matisse", "tate-modern/derain-henri-matisse", [0.5, 0.36, 1]),
  stop("n", "modern", "입체파", "1907", 50, 77, "picasso", "history/picasso-weeping-woman", [0.5, 0.4, 1]),
  stop("o", "modern", "추상", "1911", 85, 77, "kandinsky", "tate-modern/kandinsky-cossacks", [0.42, 0.55, 0.8]),
  stop("r", "surrealism", "다다·초현실", "1917", 25, 87, "surrealism", "tour/tate-modern-duchamp", [0.5, 0.53, 0.78]),
  stop("s", "abstract-expressionism", "추상표현주의", "1947", 74, 87, "abstract-expressionism", "tour/tate-modern-rothko", [0.52, 0.45, 0.65]),
  stop("t", "contemporary", "팝아트", "1962", 18, 96.5, "contemporary", "tate-modern/warhol-marilyn-diptych", [0.25, 0.4, 0.4]),
  stop("z", "contemporary", "호크니", "1967", 56, 96.5, "hockney", "tour/tate-britain-hockney", [0.48, 0.48, 0.68]),
];
/** 계보도의 선. 셋째 값이 있으면 반발이다. */
export const chartLines: [string, string, true?][] = [
  ["a", "b"], ["a", "c"], ["c", "e"], ["b", "e"], ["b", "f"], ["e", "f"], ["f", "g"], ["f", "i"], ["g", "h", true], ["b", "h"], ["h", "i", true], ["i", "j", true], ["f", "j"], ["h", "v", true],
  ["j", "k"], ["i", "k"], ["p", "k"], ["u", "k"], ["u", "l"], ["k", "l"], ["l", "m"], ["l", "n"], ["q", "n"], ["k", "o"], ["n", "o"], ["n", "r"], ["r", "s"], ["o", "s"], ["m", "s"], ["r", "t"], ["s", "t", true], ["t", "z"], ["n", "z"],
];

/** 멀리 떨어져 있어도 늘 그려 두는 큰 줄기. 나머지 먼 선은 화가를 골랐을 때만 보인다. */
export const trunk = ["titian>manet", "velazquez>manet", "turner>monet", "leonardo>duchamp", "piero>hockney", "vaneyck>hockney", "matisse>hockney", "picasso>hockney"];
