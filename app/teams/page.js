import Closing from "@/components/Closing";
import Header from "@/components/Header";
import InkObserver from "@/components/InkObserver";
import Team from "@/components/Team";

export const metadata = {
  title: "Teams · BSAC, MNNIT Allahabad",
  description: "Meet the student teams behind BSAC, MNNIT Allahabad.",
};

export default function TeamsPage() {
  return (
    <>
      <a
        href="#team"
        className="sr-only z-[60] rounded bg-ink px-4 py-2 text-chalk focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to the teams
      </a>
      <Header />
      <main>
        <Team />
      </main>
      <Closing />
      <InkObserver />
    </>
  );
}
