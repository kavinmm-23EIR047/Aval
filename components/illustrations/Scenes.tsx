'use client';
import { BotanicalSprig, Butterfly, KolamMandala, Periwinkle } from './Botanicals';

/** Garden tableau: a large blooming periwinkle plant over a kolam. */
export function GardenScene({ className = '' }: { className?: string }) {
  return (
    <div className={`relative aspect-square w-full ${className}`}>
      <KolamMandala className="absolute inset-0 h-full w-full opacity-70" color="#E3B04B" />
      <BotanicalSprig className="absolute bottom-[6%] left-[22%] w-[62%]" delay={0.2} />
      <BotanicalSprig flip className="absolute bottom-[6%] left-[10%] w-[44%]" petal="#D46BAE" delay={0.6} />
      <div className="absolute left-[8%] top-[14%] animate-float"><Periwinkle size={110} delay={0.4} /></div>
      <div className="absolute bottom-[20%] right-[6%] animate-float [animation-delay:-3s]"><Periwinkle size={70} petal="#F2B6D3" delay={0.9} /></div>
      <Butterfly className="absolute right-[18%] top-[12%]" size={52} />
      <Butterfly className="absolute left-[12%] top-[58%]" size={36} color="#E58FB8" delay={1.5} />
    </div>
  );
}
