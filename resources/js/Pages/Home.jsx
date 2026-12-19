import { Head } from '@inertiajs/react';
import Navbar from '../Components/Navbar';
import Hero from '../Components/Hero';
import CourseCard from '../Components/CourseCard';
import Footer from '../Components/Footer';
import { ArrowRightIcon, AwardIcon, ClockIcon, StarIcon, UsersIcon } from '../Components/Icons';

const partners = ['Institut Gestion Pro', 'Académie Finance', 'RH Académie', 'Juris Formation', 'Business Institute', 'Bureautique Express'];

const benefits = [
    { icon: ClockIcon, title: 'Flexible', text: 'Apprenez quand vous voulez, sur ordinateur ou mobile, à votre rythme.', tone: 'bg-brand' },
    { icon: AwardIcon, title: 'Certifiant', text: 'Obtenez des certificats à partager avec vos employeurs et sur LinkedIn.', tone: 'bg-teal' },
    { icon: UsersIcon, title: 'Accompagné', text: 'Posez vos questions aux formateurs et échangez avec la communauté.', tone: 'bg-ink' },
];

const steps = [
    { n: '01', title: 'Choisissez un cours', text: 'Parcourez le catalogue et trouvez la formation adaptée à votre objectif.' },
    { n: '02', title: 'Apprenez à votre rythme', text: 'Vidéos, exercices et projets pratiques accessibles 24h/24.' },
    { n: '03', title: 'Obtenez votre certificat', text: 'Validez vos acquis et valorisez-les auprès des recruteurs.' },
];

function Section({ id, title, subtitle, action, children, className = '' }) {
    return (
        <section id={id} className={`scroll-mt-24 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20 ${className}`}>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{title}</h2>
                    {subtitle && <p className="mt-3 max-w-2xl text-ink/60">{subtitle}</p>}
                </div>
                {action}
            </div>
            {children}
        </section>
    );
}

export default function Home({ categories = [], courses = [], stats = [], testimonials = [] }) {
    return (
        <>
            <Head>
                <title>CoursPro – Cours et formations en ligne certifiants</title>
                <meta
                    name="description"
                    content="Cours et formations en ligne avec certificats : gestion administrative, comptabilité, ressources humaines, droit, secrétariat et management. Apprenez à votre rythme."
                />
            </Head>

            <a href="#contenu" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">
                Aller au contenu
            </a>

            <Navbar />

            <main id="contenu" className="font-sans text-ink">
                <Hero />

                {/* Partenaires */}
                <div className="bg-white">
                    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
                        <p className="text-center text-sm font-semibold text-ink/50">Ils nous font confiance</p>
                        <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-12 gap-y-3">
                            {partners.map((p) => (
                                <li key={p} className="text-lg font-extrabold tracking-tight text-ink/30">{p}</li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Catégories */}
                <div className="bg-peach">
                    <Section id="categories" title="Explorez nos catégories" subtitle="Choisissez un domaine et trouvez la formation qui correspond à vos objectifs.">
                        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {categories.map((c) => (
                                <li key={c.name}>
                                    <a href="#" className="group flex items-center gap-4 rounded-3xl bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                                        <span className={`h-14 w-14 shrink-0 rounded-2xl bg-gradient-to-br ${c.color}`} />
                                        <span className="flex-1">
                                            <span className="block font-bold text-ink group-hover:text-brand">{c.name}</span>
                                            <span className="text-sm text-ink/50">{c.courses} cours</span>
                                        </span>
                                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-peach text-brand transition group-hover:bg-brand group-hover:text-white">
                                            <ArrowRightIcon className="h-4 w-4" />
                                        </span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </Section>
                </div>

                {/* Cours populaires */}
                <Section
                    id="catalogue"
                    title="Les plus populaires"
                    subtitle="Les formations préférées de nos apprenants cette semaine."
                    action={
                        <a href="/cours" className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand">
                            Tout le catalogue <ArrowRightIcon className="h-4 w-4" />
                        </a>
                    }
                >
                    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {courses.map((course) => (
                            <li key={course.id}><CourseCard course={course} /></li>
                        ))}
                    </ul>
                </Section>

                {/* Comment ça marche */}
                <div id="fonctionnement" className="bg-peach">
                    <Section title="Comment ça marche ?" subtitle="Trois étapes simples pour démarrer votre apprentissage.">
                        <ol className="grid gap-6 md:grid-cols-3">
                            {steps.map((s) => (
                                <li key={s.n} className="rounded-3xl bg-white p-7 shadow-sm">
                                    <span className="text-5xl font-extrabold text-brand/25">{s.n}</span>
                                    <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
                                    <p className="mt-2 text-ink/60">{s.text}</p>
                                </li>
                            ))}
                        </ol>
                    </Section>
                </div>

                {/* Avantages */}
                <Section title="Pourquoi apprendre avec CoursPro ?">
                    <ul className="grid gap-6 md:grid-cols-3">
                        {benefits.map(({ icon: Icon, title, text, tone }) => (
                            <li key={title} className="rounded-3xl border border-peach-deep p-7">
                                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl text-white ${tone}`}>
                                    <Icon className="h-6 w-6" />
                                </span>
                                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                                <p className="mt-2 text-ink/60">{text}</p>
                            </li>
                        ))}
                    </ul>
                </Section>

                {/* Chiffres */}
                <section className="bg-teal text-white">
                    <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-14 text-center sm:px-6 lg:grid-cols-4 lg:px-8">
                        {stats.map((s) => (
                            <div key={s.label} className="flex flex-col">
                                <dt className="order-2 mt-1 text-sm text-white/80">{s.label}</dt>
                                <dd className="text-4xl font-extrabold">{s.value}</dd>
                            </div>
                        ))}
                    </dl>
                </section>

                {/* Témoignages */}
                <Section id="temoignages" title="Ce que disent nos apprenants">
                    <ul className="grid gap-6 md:grid-cols-3">
                        {testimonials.map((t) => (
                            <li key={t.name}>
                                <figure className="flex h-full flex-col rounded-3xl bg-peach p-7">
                                    <div className="flex gap-0.5 text-amber-400" role="img" aria-label="5 étoiles sur 5">
                                        {[...Array(5)].map((_, i) => <StarIcon key={i} className="h-4 w-4" />)}
                                    </div>
                                    <blockquote className="mt-4 flex-1 text-ink/80">« {t.text} »</blockquote>
                                    <figcaption className="mt-5 flex items-center gap-3">
                                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                                            {t.name[0]}
                                        </span>
                                        <span>
                                            <span className="block text-sm font-bold">{t.name}</span>
                                            <span className="text-xs text-ink/50">{t.role}</span>
                                        </span>
                                    </figcaption>
                                </figure>
                            </li>
                        ))}
                    </ul>
                </Section>

                {/* Appel à l'action */}
                <section id="rejoindre" className="scroll-mt-24 px-4 pb-16 sm:px-6 lg:px-8">
                    <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-center text-white sm:px-12">
                        <span aria-hidden="true" className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-brand/30" />
                        <span aria-hidden="true" className="absolute -bottom-12 -right-8 h-48 w-48 rounded-full bg-teal/30" />
                        <h2 className="relative text-3xl font-extrabold sm:text-4xl">Prêt à passer à la vitesse supérieure ?</h2>
                        <p className="relative mx-auto mt-3 max-w-2xl text-white/70">
                            Rejoignez des millions d'apprenants et démarrez votre première formation dès aujourd'hui.
                        </p>
                        <a href="#" className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3.5 font-bold text-white transition hover:bg-brand-dark">
                            Créer mon compte gratuit <ArrowRightIcon className="h-4 w-4" />
                        </a>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}
