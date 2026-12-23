"use client";

import { Pause, Play } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { dictionary } from "@/lib/i18n/dictionary";

export default function PlayToggle({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  const { t } = useLanguage();
  const d = dictionary.motion;
  const Icon = playing ? Pause : Play;

  return (
    <button type="button" className="play-toggle" onClick={onToggle}>
      <Icon size={14} aria-hidden="true" />
      {t(playing ? d.pause : d.play)}
    </button>
  );
}
