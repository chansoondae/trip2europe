/** 자주 묻는 질문. 밍글링 20+의 나이 조건은 data/tours의 하나투어 원본(ages)에서 옮겼다. */
const QUESTIONS = [
  {
    q: "하나투어 밍글링 투어와 같은 여행인가요?",
    a: "하나투어 밍글링 투어 20+의 서유럽 3국 10일 상품을 바탕으로 아트프렌즈가 일정을 바꾼 여행입니다. 루체른과 밀라노 시내 관광을 빼고, 뮈렌과 융프라우 투어, 그린델발트 피르스트를 넣어 스위스를 더 깊이 봅니다.",
  },
  {
    q: "20대만 갈 수 있나요?",
    a: "아닙니다. 하나투어의 밍글링 20+는 1993년생부터 2008년생까지 신청하는 상품이지만, 아트프렌즈의 이 여행은 20대가 아니어도 신청할 수 있습니다.",
  },
];

export default function Faq() {
  return (
    <section id="faq" className="info faq" aria-labelledby="faq-title">
      <h2 id="faq-title">자주 묻는 질문</h2>
      <div>
        {QUESTIONS.map(({ q, a }) => (
          <article key={q}>
            <h3>{q}</h3>
            <p>{a}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
