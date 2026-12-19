import { StarIcon } from './Icons';

export default function CourseCard({ course }) {
    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-peach-deep transition hover:-translate-y-1 hover:shadow-xl">
            <div className={`h-40 bg-gradient-to-br ${course.color}`} />
            <div className="flex flex-1 flex-col p-5">
                <h3 className="line-clamp-2 text-base font-bold leading-snug text-ink group-hover:text-brand">
                    <a href="#">{course.title}</a>
                </h3>
                <p className="mt-1 text-sm text-ink/50">{course.provider}</p>
                <p className="mt-auto flex items-center gap-1.5 pt-4 text-sm">
                    <StarIcon className="h-4 w-4 text-amber-400" />
                    <span className="font-bold text-ink">{course.rating}</span>
                    <span className="text-ink/50">({course.reviews.toLocaleString('fr-FR')})</span>
                </p>
            </div>
        </article>
    );
}
