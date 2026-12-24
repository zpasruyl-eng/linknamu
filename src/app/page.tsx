import ProfileHeader from "@/components/ProfileHeader";
import LinkCard from "@/components/LinkCard";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center p-3 sm:p-6">
      <div className="relative flex min-h-[calc(100vh-1.5rem)] w-full max-w-sm flex-col rounded-[2rem] border-2 border-gray-300 bg-white px-8 pb-8 pt-16 dark:border-gray-700 dark:bg-gray-900 sm:min-h-[640px] sm:px-12">
        <div className="absolute right-4 top-4">
          <ThemeToggle />
        </div>

        <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />

        <ul className="mt-8 flex flex-col gap-8">
          {profile.links.map((link) => (
            <li key={link.id}>
              <LinkCard link={link} />
            </li>
          ))}
        </ul>

        <p className="mt-auto pt-8 text-center tracking-[0.5em] text-gray-400 dark:text-gray-600" aria-hidden>
          ···
        </p>
      </div>
    </main>
  );
}
