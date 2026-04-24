import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  integrations: [
    starlight({
      title: "Unholy Diver",
      description: "한국형 홈페이지 제작 프레임워크",
      defaultLocale: "root",
      locales: {
        root: { label: "한국어", lang: "ko-KR" },
      },
      social: {
        github: "https://github.com/teperie/unholy-diver",
      },
      sidebar: [
        {
          label: "시작하기",
          items: [
            { label: "소개", link: "/" },
            { label: "빠른 시작 (5분)", link: "/getting-started/" },
          ],
        },
        {
          label: "설정",
          items: [
            { label: "site.config.json 레퍼런스", link: "/configuration/" },
            { label: "테마 커스텀", link: "/theming/" },
          ],
        },
        {
          label: "블록",
          items: [
            { label: "블록 개요", link: "/blocks/overview/" },
            { label: "Hero", link: "/blocks/hero/" },
            { label: "Features", link: "/blocks/features/" },
            { label: "CTA", link: "/blocks/cta/" },
            { label: "ContactForm", link: "/blocks/contact-form/" },
            { label: "FAQ", link: "/blocks/faq/" },
          ],
        },
        {
          label: "고급",
          items: [
            { label: "블록 오버라이드", link: "/advanced/overrides/" },
            { label: "unholy-doctor", link: "/advanced/doctor/" },
          ],
        },
      ],
    }),
  ],
});
