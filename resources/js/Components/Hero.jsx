import { PlayIcon } from './Icons';

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-peach pt-20" aria-labelledby="hero-title">
            {/* Points décoratifs */}
            <span aria-hidden="true" className="absolute left-[46%] top-32 h-2.5 w-2.5 rounded-full bg-brand" />
            <span aria-hidden="true" className="absolute right-[18%] top-28 h-3 w-3 rounded-full bg-teal" />

            <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
                <div className="pb-12 pt-6 lg:pb-40 lg:pt-8">
                    <h1 id="hero-title" className="font-display text-[2.75rem] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4.25rem]">
                        <span className="block">Apprendre</span>
                        <span className="block">intelligemment,</span>
                        <span className="block">plus loin</span>
                        <span className="relative mt-1 inline-block bg-gradient-to-r from-brand to-[#ff9a62] bg-clip-text text-transparent">
                            -Incroyable
                        </span>
                    </h1>
                    <p className="mt-6 max-w-lg text-base leading-relaxed text-ink/70">
                        Des cours et formations en ligne animés par des experts. Progressez à votre rythme,
                        obtenez des certificats reconnus et construisez la carrière que vous méritez.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-5">
                        <a href="#" className="inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-teal/30 transition hover:bg-teal-dark">
                            Essai gratuit <span aria-hidden="true">↗</span>
                        </a>
                        <a href="#fonctionnement" className="group inline-flex items-center gap-3 text-sm font-bold text-ink">
                            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white transition group-hover:scale-110">
                                <PlayIcon className="h-4 w-4 translate-x-0.5" />
                            </span>
                            Comment ça marche
                        </a>
                    </div>

                </div>

                {/* Visuel */}
                <div className="relative mx-auto flex h-[420px] w-full max-w-xl items-end justify-center sm:h-[520px] lg:h-[600px]">
                    {/* Cartes décoratives inclinées vers la droite, derrière l'étudiant */}
                    <div aria-hidden="true" className="absolute bottom-0 right-[2%] h-[88%] w-[52%] origin-bottom-right -skew-x-[14deg] rounded-tl-[4.5rem] rounded-tr-xl bg-teal" />
                    <div aria-hidden="true" className="absolute bottom-0 right-[-6%] h-[52%] w-[30%] origin-bottom-right -skew-x-[14deg] rounded-tl-[3rem] rounded-tr-xl bg-brand" />

                    <img
                        src="/images/hero-student.png"
                        alt="Étudiant souriant tenant ses cahiers"
                        width="743"
                        height="975"
                        fetchPriority="high"
                        className="relative z-10 h-full w-auto max-w-none object-contain object-bottom"
                        style={{
                            WebkitMaskImage: 'linear-gradient(to bottom, #000 68%, transparent 100%)',
                            maskImage: 'linear-gradient(to bottom, #000 68%, transparent 100%)',
                        }}
                    />

                </div>
            </div>
        </section>
    );
}
