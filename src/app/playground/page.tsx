import Header from "@/components/Header";
import Playground from "@/components/Playground";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Playground",
  description:
    "Sketches, experiments and motion from Alston Hsu that don't belong in a case study.",
});

export default function PlaygroundPage() {
  return (
    <div className="flex flex-1 flex-col">
      <Header />
      <main className="page-fade-in flex flex-1 flex-col">
        <Playground />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
