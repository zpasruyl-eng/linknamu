import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import ThemeToggle from "@/components/ThemeToggle";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="relative flex min-h-screen min-h-[100dvh] flex-col items-center justify-center px-7 py-20 sm:px-10">
      <div className="absolute right-5 top-5 sm:right-8 sm:top-8">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md">
        <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />

        <LinkList links={profile.links} />
      </div>
    </main>
  );
}
