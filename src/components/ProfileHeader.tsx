import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image?: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <section className="flex flex-col items-center text-center">
      <div className="relative h-36 w-36 overflow-hidden rounded-full border-2 border-gray-200 bg-gradient-to-br from-emerald-300 to-teal-500 shadow-sm dark:border-gray-700 sm:h-40 sm:w-40">
        {image ? (
          <Image src={image} alt={`${name} 프로필 사진`} fill sizes="160px" className="object-cover" priority />
        ) : (
          <span className="flex h-full w-full items-center justify-center text-4xl font-bold text-white">
            {name.charAt(0)}
          </span>
        )}
      </div>
      <h1 className="mt-5 text-xl font-bold">{name}</h1>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{bio}</p>
    </section>
  );
}
