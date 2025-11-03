import Image from "next/image";
import { Card, CardContent } from "../ui/card";
import Link from "next/link";

type CustomCardProps = {
  number?: string;
  title?: string;
  image?: string; // bisa URL gambar atau video
  href?: string;
  className?: string;
  children?: React.ReactNode;
  autoPlayVideo?: boolean; // untuk kontrol autoplay
};

export const CustomCard = ({
  number,
  title,
  image,
  href = "#",
  className = "",
  children,
  autoPlayVideo = true,
}: CustomCardProps) => {
  // Fungsi untuk deteksi apakah file adalah video
  const isVideo = image
    ? image.endsWith(".mp4") ||
      image.endsWith(".webm") ||
      image.endsWith(".mov") ||
      image.endsWith(".ogg")
    : false;

  return (
    <Card
      className={`group relative overflow-hidden border-0 rounded-md bg-transparent shadow-none ${className}`}
    >
      {/* Media: video atau image */}
      {image && (
        <div className="absolute inset-0">
          {isVideo ? (
            <video
              src={image}
              className="w-full h-full object-cover"
              autoPlay={autoPlayVideo}
              loop
              muted
              playsInline
            />
          ) : (
            <Image
              src={image}
              alt={title || "Card image"}
              fill
              className="object-cover"
              priority={false}
              unoptimized // optional untuk GIF
            />
          )}
          {/* Overlay gelap biar teks tetap terbaca */}
          <div className="absolute inset-0 bg-black/30" />
        </div>
      )}

      {/* Konten teks */}
      <CardContent className="relative z-10 flex h-full min-h-[200px] flex-col justify-end p-6 text-white">
        {number && (
          <span className="text-sm font-light tracking-widest opacity-80">
            {number}
          </span>
        )}
        {title && (
          <h3 className="mt-1 text-xl font-bold leading-tight">{title}</h3>
        )}
        {children && <div className="mt-2">{children}</div>}
        {href && href !== "#" && (
          <Link
            href={href}
            className="mt-3 inline-block text-sm font-medium underline opacity-90 transition-opacity hover:opacity-100"
          >
            View Project →
          </Link>
        )}
      </CardContent>
    </Card>
  );
};
