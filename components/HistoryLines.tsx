"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent as ReactMouseEvent, type ReactNode } from "react";

type Picture = { image: Pick<StaticImageData, "src" | "width" | "height">; title: string; year: string; place?: string };
/** 나란히 보기에 쓰는 화가. 그림이 없으면 설명을 보여 준다. */
export type Person = { name: string; wall: string; ink: string; picture?: Picture; text: string };
export type Edge = { from: string; to: string; how: string; against?: boolean; /** 스승과 제자일 때 보여 줄 말 */ school?: string; /** 늘 그려 두는 선 */ always?: boolean; pictures?: [Picture | null, Picture | null] };
type Props = { edges: Edge[]; people: Record<string, Person>; children: ReactNode };

const NS = "http://www.w3.org/2000/svg";
/** 이만큼 넘게 떨어진 화가는 화면 가장자리 길로 돌려 잇고, 고르기 전에는 숨긴다 */
const FAR = 1300;

/** 모서리를 둥글린 꺾은선 */
function rounded(points: [number, number][], radius: number) {
  let d = `M${points[0][0]},${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [[ax, ay], [bx, by], [cx, cy]] = [points[i - 1], points[i], points[i + 1]];
    const before = Math.hypot(bx - ax, by - ay) || 1;
    const after = Math.hypot(cx - bx, cy - by) || 1;
    const r = Math.min(radius, before / 2, after / 2);
    d += `L${bx - ((bx - ax) / before) * r},${by - ((by - ay) / before) * r}Q${bx},${by} ${bx + ((cx - bx) / after) * r},${by + ((cy - by) / after) * r}`;
  }
  const [x, y] = points[points.length - 1];
  return `${d}L${x},${y}`;
}

const firstYear = (year?: string) => Number(year?.match(/\d{4}/)?.[0]);

function Side({ person, picture, onGo }: { person: Person; picture?: Picture; onGo: () => void }) {
  return (
    <div className="side" style={{ "--wall": person.wall, "--ink": person.ink } as CSSProperties}>
      {picture ? (
        <figure>
          <div>
            <Image src={picture.image.src} width={picture.image.width} height={picture.image.height} alt={`${person.name}, ${picture.title}`} sizes="(max-width: 760px) 92vw, 48vw" loading="eager" />
          </div>
          <figcaption>
            <b>{picture.title}</b> {picture.year} {picture.place}
          </figcaption>
        </figure>
      ) : (
        <p className="words">{person.text}</p>
      )}
      <button type="button" onClick={onGo}>
        {person.name} 자리로 가기
      </button>
    </div>
  );
}

/**
 * 화가와 화가를 잇는 선, 화가 고르기, 두 그림 나란히 보기.
 * 카드는 서버에서 그린 그대로 두고, 눌린 것을 여기서 받아 처리한다.
 * 방마다 벽 색이 달라 같은 선을 방의 svg에 나누어 그리고, 색은 그 방의 글자 색을 따른다.
 */
export default function HistoryLines({ edges, people, children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const year = useRef<HTMLElement>(null);
  const zoom = useRef<HTMLDialogElement>(null);
  const compare = useRef<HTMLDialogElement>(null);
  const [picked, setPicked] = useState<string>();
  const [pair, setPair] = useState<Edge>();
  /** 나란히 보다가 다른 자리로 갔을 때 돌아갈 화가 */
  const [back, setBack] = useState<string>();
  const pickedNow = useRef<string>(undefined);

  /** 이 화가의 선만 켠다. 없으면 원래대로 */
  const light = useCallback(
    (id?: string) => {
      const box = root.current!;
      box.toggleAttribute("data-lit", Boolean(id));
      box.querySelectorAll<SVGPathElement>("svg.lines path").forEach((path) => path.classList.toggle("on", Boolean(id) && path.dataset.ends!.includes(` ${id} `)));
      box.querySelectorAll<HTMLElement>("[data-pick]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.pick === id && id === pickedNow.current)));
    },
    [],
  );
  const pick = useCallback(
    (id?: string) => {
      pickedNow.current = id;
      setPicked(id);
      light(id);
    },
    [light],
  );

  /** 접힌 화가는 펼치고, 도착한 자리를 잠깐 표시한다 */
  const arrive = useCallback((id: string, scroll = true) => {
    const node = document.getElementById(id);
    if (!node) return;
    node.querySelector("details")?.setAttribute("open", "");
    if (scroll) node.scrollIntoView();
    if (!node.matches("[data-node]")) return;
    node.classList.remove("arrived");
    void node.offsetWidth;
    node.classList.add("arrived");
    node.querySelector<HTMLElement>("[data-pick], summary")?.focus({ preventScroll: true });
  }, []);

  const go = (id: string, from: string) => {
    compare.current!.close();
    setBack(id === from ? undefined : from);
    arrive(id);
  };

  useEffect(() => {
    const box = root.current!;
    const rooms = [...box.querySelectorAll<HTMLElement>("[data-room]")];
    const map = box.querySelector<HTMLElement>("[data-rooms]")!;

    const draw = () => {
      const base = box.getBoundingClientRect();
      const width = base.width;
      const gutter = parseFloat(getComputedStyle(rooms[0]).paddingLeft);
      const spots = new Map<string, { x: number; top: number; bottom: number }>();
      box.querySelectorAll<HTMLElement>("[data-node]").forEach((node) => {
        const rect = node.getBoundingClientRect();
        const face = (node.querySelector("[data-face]") ?? node).getBoundingClientRect();
        spots.set(node.dataset.node!, { x: face.left - base.left + Math.min(face.width, 96) / 2, top: face.top - base.top, bottom: rect.bottom - base.top });
      });

      const arriving = new Map<string, number>();
      const lanes: Record<"left" | "right", [number, number][][]> = { left: [], right: [] };
      const most = 9;
      const step = Math.min(8, (gutter - 8) / most);
      const paths = [...edges]
        .sort((one, two) => Number(two.always ?? false) - Number(one.always ?? false) || spots.get(one.from)!.bottom - spots.get(two.from)!.bottom)
        .map(({ from, to, against, school, always }) => {
          let a = spots.get(from)!;
          let b = spots.get(to)!;
          // 물려준 사람이 더 아래에 걸렸으면 거꾸로 잇는다
          if (b.bottom < a.top) [a, b] = [b, a];
          const turn = arriving.get(to) ?? 0;
          arriving.set(to, turn + 1);
          const x = b.x + (turn % 2 ? 1 : -1) * Math.ceil(turn / 2) * 6;
          const top = b.top - 3;
          let d: string;
          let high = a.bottom;
          let far = false;
          if (top < a.bottom + 20) {
            // 나란히 걸린 두 사람은 머리 위로 잇는다
            high = Math.min(a.top, top) - 34;
            d = `M${a.x},${a.top - 3}C${a.x},${high} ${x},${high} ${x},${top}`;
          } else if (top - a.bottom < FAR) {
            const bend = Math.min(150, (top - a.bottom) / 2);
            d = `M${a.x},${a.bottom}C${a.x},${a.bottom + bend} ${x},${top - bend} ${x},${top}`;
          } else {
            far = true;
            const free = (side: "left" | "right") => {
              const at = lanes[side].findIndex((lane) => lane.every(([start, end]) => end < a.bottom - 20 || start > top + 20));
              return at < 0 ? lanes[side].length : at;
            };
            const near = (a.x + b.x) / 2 < width / 2 ? "left" : "right";
            const other = near === "left" ? "right" : "left";
            const side = free(near) <= free(other) + 1 ? near : other;
            const lane = free(side);
            (lanes[side][lane] ??= []).push([a.bottom, top]);
            const inset = 6 + (lane % most) * step;
            const edge = side === "left" ? inset : width - inset;
            const out = a.bottom + 12 + (lane % 5) * 4;
            const end = top - 14 - (lane % 5) * 4;
            d = rounded([[a.x, a.bottom], [a.x, out], [edge, out], [edge, end], [x, end], [x, top]], 16);
          }
          return { d, high, low: top, from, to, name: [against && "against", school && "school", always && far && "trunk", far && !always && !school && "far"].filter(Boolean).join(" ") };
        });

      for (const room of rooms) {
        const start = room.offsetTop;
        const end = start + room.offsetHeight;
        const group = document.createElementNS(NS, "g");
        group.setAttribute("transform", `translate(0 ${-start})`);
        for (const { d, high, low, from, to, name } of paths) {
          if (low < start || high > end) continue;
          const path = document.createElementNS(NS, "path");
          path.setAttribute("d", d);
          path.setAttribute("class", name);
          path.dataset.ends = ` ${from} ${to} `;
          group.append(path);
        }
        room.querySelector("svg.lines")!.replaceChildren(group);
      }
      light(pickedNow.current);
    };

    const over = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      light((event.target as Element).closest<HTMLElement>("[data-node]")?.dataset.node ?? pickedNow.current);
    };
    const leave = () => light(pickedNow.current);

    const click = (event: MouseEvent) => {
      const target = event.target as Element;
      const chosen = target.closest<HTMLElement>("[data-pick]")?.dataset.pick;
      if (chosen) return pick(chosen === pickedNow.current ? undefined : chosen);
      const link = target.closest<HTMLAnchorElement>("a");
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
      if (link.dataset.pair) {
        event.preventDefault();
        const [from, to] = link.dataset.pair.split(">");
        setPair(edges.find((edge) => edge.from === from && edge.to === to));
        compare.current!.showModal();
      } else if (link.dataset.zoom) {
        event.preventDefault();
        const view = zoom.current!;
        const picture = view.querySelector("img")!;
        picture.src = link.href;
        picture.alt = link.querySelector("img")!.alt;
        view.querySelector("p")!.textContent = link.dataset.zoom;
        view.showModal();
      } else if (link.closest("[popover]")) link.closest<HTMLElement>("[popover]")!.hidePopover();
    };
    const hash = () => location.hash.length > 1 && arrive(decodeURIComponent(location.hash.slice(1)));

    /** 화면 가운데가 몇 년쯤인지, 어느 시대인지 위쪽 띠에 적는다 */
    let waiting = 0;
    const scroll = () => {
      waiting = 0;
      const line = innerHeight * 0.45;
      const now = rooms.findLast((room) => room.getBoundingClientRect().top <= line) ?? rooms[0];
      const rect = now.getBoundingClientRect();
      const part = Math.min(1, Math.max(0, (line - rect.top) / rect.height));
      const [from, to] = now.dataset.span!.split(" ").map(Number);
      year.current!.textContent = String(Math.round(from + (to - from) * part));
      box.querySelectorAll<HTMLElement>("[data-tab]").forEach((tab) => {
        if (tab.dataset.tab === now.id) tab.setAttribute("aria-current", "true");
        else tab.removeAttribute("aria-current");
      });
      const menu = box.querySelector<HTMLElement>("[data-menu]")!;
      menu.textContent = now.querySelector("h2")!.textContent;
      menu.style.background = now.style.getPropertyValue("--wall");
      menu.style.color = now.style.getPropertyValue("--ink");
    };
    const onScroll = () => (waiting ||= requestAnimationFrame(scroll));

    let frame = 0;
    const again = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };
    draw();
    scroll();
    hash();
    const watch = new ResizeObserver(again);
    watch.observe(box);
    // 접은 화가를 펴면 옆 칸의 너비만 바뀔 수 있다
    map.addEventListener("toggle", again, true);
    map.addEventListener("pointerover", over);
    map.addEventListener("pointerleave", leave);
    box.addEventListener("click", click);
    addEventListener("hashchange", hash);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame);
      cancelAnimationFrame(waiting);
      map.removeEventListener("toggle", again, true);
      map.removeEventListener("pointerover", over);
      map.removeEventListener("pointerleave", leave);
      box.removeEventListener("click", click);
      removeEventListener("hashchange", hash);
      removeEventListener("scroll", onScroll);
    };
  }, [edges, arrive, light, pick]);

  const outside = (event: ReactMouseEvent<HTMLDialogElement>) => event.target === event.currentTarget && event.currentTarget.close();
  const from = pair && people[pair.from];
  const to = pair && people[pair.to];
  const before = pair?.pictures?.[0] ?? from?.picture;
  const after = pair?.pictures?.[1] ?? to?.picture;
  const gap = firstYear(after?.year) - firstYear(before?.year);
  const count = picked ? edges.filter((edge) => edge.from === picked || edge.to === picked).length : 0;

  return (
    <div className="flow" ref={root}>
      <b className="now" ref={year} aria-hidden="true" />
      {children}

      {(picked || back) && (
        <div className="status">
          {back && (
            <button type="button" onClick={() => (arrive(back), setBack(undefined))}>
              {people[back].name} 자리로 돌아가기
            </button>
          )}
          {picked && (
            <button type="button" onClick={() => pick()}>
              {people[picked].name}의 선 {count}개 끄기
            </button>
          )}
        </div>
      )}

      <dialog ref={compare} className="compare" onClick={outside} aria-labelledby="compare-title">
        {pair && from && to && (
          <>
            <header>
              <h2 id="compare-title">
                <span>{from.name}</span>
                <svg viewBox="0 0 64 12" role="img" aria-label={pair.against ? "맞섬" : "이어짐"}>
                  <path d="M0 6H60M54 1l6 5-6 5" className={pair.against ? "against" : undefined} />
                </svg>
                <span>{to.name}</span>
              </h2>
              <p>
                {pair.school && <b>{pair.school}</b>} {pair.how}.
                {gap > 0 && <span className="gap">두 그림 사이는 약 {gap}년입니다.</span>}
              </p>
              <button type="button" onClick={() => compare.current!.close()}>
                닫기
              </button>
            </header>
            <Side person={from} picture={before} onGo={() => go(pair.from, pair.to)} />
            <Side person={to} picture={after} onGo={() => go(pair.to, pair.from)} />
          </>
        )}
      </dialog>

      <dialog ref={zoom} className="zoom" onClick={() => zoom.current?.close()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" />
        <p />
        <button type="button">닫기</button>
      </dialog>
    </div>
  );
}
