import { Link } from "@heroui/link";
import { Snippet } from "@heroui/snippet";
import { Code } from "@heroui/code";
import { button as buttonStyles } from "@heroui/theme";

import { siteConfig } from "@/config/site";
import { title, subtitle } from "@/components/primitives";
import { GithubIcon } from "@/components/icons";

export default function Home() {
  return (
    <section className="flex flex-col items-left justify-center gap-4 py-8 md:py-10">
      <div className="inline-block max-w-xl text-center justify-center">
        <br />
        <span className={title()}>
          Dayshaun Lee
        </span>
        <div className={subtitle({ class: "mt-4" })}>
          Small text about me here
        </div>
      </div>

      <div>

      </div>
    </section>
  );
}
