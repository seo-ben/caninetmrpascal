import { Head, Link } from '@inertiajs/react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import CourseCard from '../Components/CourseCard';

export default function Courses({ q = '', courses = [] }) {
    return (
        <>
            <Head>
                <title>{q ? `Résultats pour « ${q} » – CoursPro` : 'Tous nos cours – CoursPro'}</title>
                <meta name="description" content="Parcourez le catalogue de cours et formations en ligne CoursPro." />
            </Head>

            <Navbar initialQuery={q} />

            <main className="min-h-screen bg-peach pt-28 font-sans text-ink">
                <div className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
                    <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                        {q ? <>Résultats pour <span className="text-brand">« {q} »</span></> : 'Tous nos cours'}
                    </h1>
                    <p className="mt-2 text-ink/60" role="status">
                        {courses.length} cours {q ? 'trouvé' + (courses.length > 1 ? 's' : '') : 'disponibles'}
                    </p>

                    {courses.length > 0 ? (
                        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {courses.map((course) => (
                                <li key={course.id}><CourseCard course={course} /></li>
                            ))}
                        </ul>
                    ) : (
                        <div className="mt-10 rounded-3xl bg-white p-10 text-center shadow-sm">
                            <p className="text-lg font-bold">Aucun cours ne correspond à votre recherche.</p>
                            <p className="mt-2 text-ink/60">Essayez un autre mot-clé ou parcourez tout le catalogue.</p>
                            <Link href="/cours" className="mt-6 inline-block rounded-full bg-brand px-7 py-3 text-sm font-bold text-white transition hover:bg-brand-dark">
                                Voir tous les cours
                            </Link>
                        </div>
                    )}
                </div>
            </main>

            <Footer />
        </>
    );
}
