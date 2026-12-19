import { Head } from '@inertiajs/react';

export default function Home({ laravelVersion, phpVersion }) {
    return (
        <>
            <Head>
                <title>Accueil</title>
                <meta name="description" content="Application Laravel et React" />
            </Head>
            <main className="min-h-screen flex flex-col items-center justify-center gap-3">
                <h1 className="text-4xl font-bold">Laravel + React</h1>
                <p className="text-gray-600">
                    Laravel {laravelVersion} · PHP {phpVersion}
                </p>
            </main>
        </>
    );
}
