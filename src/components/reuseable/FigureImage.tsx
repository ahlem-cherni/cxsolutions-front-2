import Image from "next/image";
import { DetailedHTMLProps, HTMLAttributes } from "react";

interface FigureImageProps extends DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> {
  src: string;
  width: number;
  height: number;
  className?: string;
}

export default function FigureImage(props: FigureImageProps) {
  const { className, src, width, height, ...others } = props;

  const imageSrc = src || "/img/photos/b4.jpg";

  return (
    <figure className={className} {...others}>
      <Image
        src={imageSrc}
        alt="demo"
        width={width}
        height={height}
        className="w-100 h-auto"
      />
    </figure>
  );
}
