import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image?: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <section className="flex flex-col items-center text-center">
      <div className="relative h-36 w-36 overflow-hidden rounded-full bg-gradient-to-br from-orange-200 to-orange-400 shadow-[0_20px_40px_-14px_rgb(150_85_50/0.5),0_4px_10px_-2px_rgb(150_85_50/0.18)] ring-4 ring-white/80 dark:shadow-[0_20px_40px_-14px_rgb(0_0_0/0.8)] dark:ring-white/15 sm:h-40 sm:w-40">
        {image ? (
          <Image
            src={image}
            alt={`${name} 프로필 사진`}
            fill
            sizes="160px"
            className="object-cover"
            priority
            // 외부 이미지(placehold.co의 SVG 등)는 최적화 서버를 거치지 않고 직접 불러옵니다.
            unoptimized={image.startsWith("http")}
          />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-4xl font-bold text-white">
            {name.charAt(0)}
          </span>
        )}
        {/* 위쪽 하이라이트와 아래쪽 음영으로 살짝 입체감을 줍니다 */}
        <span
          className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_2px_4px_rgb(255_255_255/0.45),inset_0_-8px_16px_rgb(90_45_20/0.18)]"
          aria-hidden
        />
      </div>
      <h1 className="mt-7 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 text-balance text-[0.9375rem] leading-relaxed text-stone-600 dark:text-stone-400">{bio}</p>
    </section>
  );
}
