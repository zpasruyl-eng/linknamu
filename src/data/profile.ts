export type LinkItem = {
  id: string;
  title: string;
  url: string;
  icon?: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로 또는 외부 이미지 URL. 비워두면 이름 첫 글자로 대체됩니다. */
  image?: string;
  links: LinkItem[];
};

// TODO: 보여 주기용 더미 값입니다. 실제 사진과 링크 주소로 바꿔 주세요.
export const profile: Profile = {
  name: "김조리",
  bio: "볼라보 팀장 | 요즘에는 눈조리에 관심이 많아요",
  image: "/jr_profile.jpg",
  links: [
    {
      id: "github",
      title: "GitHub",
      url: "https://example.com/github",
      icon: "💻",
    },
    {
      id: "linkedin",
      title: "LinkedIn",
      url: "https://example.com/linkedin",
      icon: "💼",
    },
    { id: "blog", title: "Blog", url: "https://example.com/blog", icon: "✍️" },
  ],
};
