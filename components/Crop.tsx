import Image from "next/image";

/** 그림에서 중요한 부분만 네모로 잘라 보여 준다. 그림 밖으로는 나가지 않는다 */
export default function Crop({ image, crop: [x, y, size], sizes = "180px" }: { image: { src: string; width: number; height: number }; crop: [number, number, number]; /** 크게 보일 때 받아 올 크기 */ sizes?: string }) {
  const side = Math.min(image.width, image.height) * size;
  const at = (center: number, length: number) => -Math.min(length - side, Math.max(0, center * length - side / 2)) / side;
  const percent = (value: number) => `${(value * 100).toFixed(2)}%`;
  return (
    <i className="crop">
      <Image src={image.src} width={image.width} height={image.height} alt="" sizes={sizes} loading="eager" style={{ left: percent(at(x, image.width)), top: percent(at(y, image.height)), width: percent(image.width / side) }} />
    </i>
  );
}
