/** 작품 이름을 묶는 〈 〉는 글자 폭의 반이 비어 있어, 앞뒤 간격을 좁혀 보여 준다. */
export default function Prose({ children }: { children: string }) {
  return children.split(/(〈[^〉]*〉)/).map((part, i) =>
    part.startsWith("〈") ? (
      <cite key={i} className="work">
        {part}
      </cite>
    ) : (
      part
    ),
  );
}
