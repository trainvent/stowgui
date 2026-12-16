import Image from "next/image";
import { Play } from "lucide-react";
import type { Dictionary } from "@/dictionaries";
import { SHOWCASE_POSTER, SHOWCASE_URL } from "@/lib/config";

const POSTER_WIDTH = 1920;
const POSTER_HEIGHT = 1080;
const PLAY_ICON_SIZE = 24;

export default function ShowcaseVideo({ text }: { text: Dictionary["demo"] }) {
  return (
    <section id="demo" aria-labelledby="demo-title">
      <h2 id="demo-title">{text.title}</h2>
      <a className="demo-preview" href={SHOWCASE_URL} target="_blank" rel="noopener noreferrer" aria-label={text.watch}>
        <Image src={SHOWCASE_POSTER} width={POSTER_WIDTH} height={POSTER_HEIGHT} alt={text.previewAlt} />
        <span className="demo-play">
          <Play size={PLAY_ICON_SIZE} fill="currentColor" aria-hidden="true" />
          <span>{text.watch}</span>
        </span>
      </a>
      <p className="demo-caption">{text.caption}</p>
    </section>
  );
}
