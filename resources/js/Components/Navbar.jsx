import { useEffect, useRef, useState } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import { SearchIcon } from './Icons';

const links = [
    { label: 'Accueil', href: '/', match: (u) => u === '/' || u.startsWith('/?') },
    { label: 'Nos cours', href: '/cours', match: (u) => u.startsWith('/cours') },
    { label: 'Catégories', href: '/#categories' },
    { label: 'Comment ça marche', href: '/#fonctionnement' },
    { label: 'Témoignages', href: '/#temoignages' },
];

export default function Navbar({ initialQuery = '' }) {
    const { url } = usePage();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [query, setQuery] = useState(initialQuery);
    const inputRef = useRef(null);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        if (searchOpen) inputRef.current?.focus();
        const onKey = (e) => e.key === 'Escape' && setSearchOpen(false);
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [searchOpen]);

    useEffect(() => setMenuOpen(false), [url]);

    const submit = (e) => {
        e.preventDefault();
        setSearchOpen(false);
        router.get('/cours', query.trim() ? { q: query.trim() } : {});
    };

    const goTo = (e, href) => {
        // Ancre sur la page d'accueil : défilement fluide sans rechargement
        if (href.startsWith('/#') && url.split('?')[0] === '/') {
            e.preventDefault();
            document.getElementById(href.slice(2))?.scrollIntoView({ behavior: 'smooth' });
            history.replaceState(null, '', href);
        }
        setMenuOpen(false);
    };

    const isActive = (l) => (l.match ? l.match(url) : false);
    const solid = scrolled || menuOpen || searchOpen;

    return (
        <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${solid ? 'bg-white/95 shadow-md backdrop-blur' : 'bg-transparent'}`}>
            <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8" aria-label="Navigation principale">
                <Link href="/" className="text-2xl font-extrabold tracking-tight text-ink">
                    COURSPRO<span className="text-brand">.</span>
                </Link>

                <ul className="hidden items-center gap-8 text-sm font-semibold text-ink lg:flex">
                    {links.map((l) => (
                        <li key={l.label}>
                            <Link
                                href={l.href}
                                onClick={(e) => goTo(e, l.href)}
                                aria-current={isActive(l) ? 'page' : undefined}
                                className={`transition hover:text-brand ${isActive(l) ? 'text-brand' : ''}`}
                            >
                                {isActive(l) && <span aria-hidden="true" className="mr-1">•</span>}
                                {l.label}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        aria-label="Rechercher un cours"
                        aria-expanded={searchOpen}
                        onClick={() => setSearchOpen(!searchOpen)}
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white transition hover:bg-brand-dark"
                    >
                        <SearchIcon className="h-4 w-4" />
                    </button>
                    <Link href="/#rejoindre" onClick={(e) => goTo(e, '/#rejoindre')} className="hidden rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-brand sm:block">
                        Rejoindre
                    </Link>
                    <button
                        type="button"
                        className="rounded-md p-2 text-ink lg:hidden"
                        aria-expanded={menuOpen}
                        aria-label="Menu"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                            {menuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
                        </svg>
                    </button>
                </div>
            </nav>

            {searchOpen && (
                <div className="border-t border-peach-deep bg-white">
                    <form role="search" onSubmit={submit} className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-4 sm:px-6">
                        <label className="flex-1">
                            <span className="sr-only">Rechercher un cours</span>
                            <input
                                ref={inputRef}
                                type="search"
                                value={query}
                                maxLength={100}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder="Que souhaitez-vous apprendre ? (ex : comptabilité, secrétariat, droit du travail…)"
                                className="h-12 w-full rounded-full border border-peach-deep bg-peach px-6 text-sm text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                            />
                        </label>
                        <button type="submit" className="h-12 rounded-full bg-brand px-7 text-sm font-bold text-white transition hover:bg-brand-dark">
                            Rechercher
                        </button>
                    </form>
                </div>
            )}

            {menuOpen && (
                <ul className="mx-4 mb-4 rounded-2xl bg-white p-3 text-sm font-semibold text-ink shadow-xl lg:hidden">
                    {links.map((l) => (
                        <li key={l.label}>
                            <Link href={l.href} onClick={(e) => goTo(e, l.href)} className={`block rounded-xl px-4 py-3 hover:bg-peach ${isActive(l) ? 'text-brand' : ''}`}>
                                {l.label}
                            </Link>
                        </li>
                    ))}
                    <li className="mt-2">
                        <Link href="/#rejoindre" onClick={(e) => goTo(e, '/#rejoindre')} className="block rounded-full bg-ink px-4 py-3 text-center text-white">
                            Rejoindre
                        </Link>
                    </li>
                </ul>
            )}
        </header>
    );
}
