const columns = {
    'Entreprise': ['À propos', 'Carrières', 'Presse', 'Blog'],
    'Communauté': ['Apprenants', 'Partenaires', 'Formateurs', 'Témoignages'],
    'Catégories': ['Gestion administrative', 'Comptabilité & Finance', 'Ressources humaines', 'Droit & Réglementation'],
    'Aide': ['Centre d\'aide', 'Contact', 'Conditions d\'utilisation', 'Confidentialité'],
};

export default function Footer() {
    return (
        <footer className="bg-ink text-white/70">
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
                    <div>
                        <p className="text-2xl font-extrabold text-white">COURSPRO<span className="text-brand">.</span></p>
                        <p className="mt-3 text-sm">La plateforme de cours et formations en ligne pour progresser et réussir.</p>
                    </div>
                    {Object.entries(columns).map(([title, items]) => (
                        <div key={title}>
                            <h2 className="text-sm font-bold text-white">{title}</h2>
                            <ul className="mt-4 space-y-2.5 text-sm">
                                {items.map((i) => (
                                    <li key={i}><a href="#" className="transition hover:text-brand">{i}</a></li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row">
                    <p>© {new Date().getFullYear()} CoursPro. Tous droits réservés.</p>
                    
                </div>
            </div>
        </footer>
    );
}
