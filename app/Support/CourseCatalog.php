<?php

namespace App\Support;

/**
 * Catalogue statique en attendant les modèles Eloquent (Course, Category...).
 */
class CourseCatalog
{
    public static function categories(): array
    {
        return [
            ['name' => 'Gestion administrative', 'courses' => 64, 'color' => 'from-blue-500 to-indigo-600'],
            ['name' => 'Comptabilité & Finance', 'courses' => 82, 'color' => 'from-emerald-500 to-teal-600'],
            ['name' => 'Ressources humaines', 'courses' => 58, 'color' => 'from-amber-500 to-orange-600'],
            ['name' => 'Droit & Réglementation', 'courses' => 47, 'color' => 'from-slate-600 to-slate-800'],
            ['name' => 'Secrétariat & Bureautique', 'courses' => 73, 'color' => 'from-pink-500 to-rose-600'],
            ['name' => 'Management & Leadership', 'courses' => 41, 'color' => 'from-purple-500 to-fuchsia-600'],
        ];
    }

    public static function courses(): array
    {
        return [
            ['id' => 1, 'title' => 'Assistant(e) administratif(ve) : les fondamentaux', 'provider' => 'Institut Gestion Pro', 'category' => 'Gestion administrative', 'rating' => 4.8, 'reviews' => 12450, 'color' => 'from-blue-500 to-indigo-600'],
            ['id' => 2, 'title' => 'Comptabilité générale pour débutants', 'provider' => 'Académie Finance', 'category' => 'Comptabilité & Finance', 'rating' => 4.7, 'reviews' => 20310, 'color' => 'from-emerald-500 to-teal-600'],
            ['id' => 3, 'title' => 'Gestion de la paie et administration du personnel', 'provider' => 'RH Académie', 'category' => 'Ressources humaines', 'rating' => 4.6, 'reviews' => 8920, 'color' => 'from-amber-500 to-orange-600'],
            ['id' => 4, 'title' => 'Droit du travail : les règles essentielles', 'provider' => 'Cabinet Juris Formation', 'category' => 'Droit & Réglementation', 'rating' => 4.9, 'reviews' => 15780, 'color' => 'from-slate-600 to-slate-800'],
            ['id' => 5, 'title' => 'Secrétariat de direction et organisation du travail', 'provider' => 'Institut Gestion Pro', 'category' => 'Secrétariat & Bureautique', 'rating' => 4.7, 'reviews' => 6540, 'color' => 'from-pink-500 to-rose-600'],
            ['id' => 6, 'title' => 'Excel et Word pour le travail administratif', 'provider' => 'Bureautique Express', 'category' => 'Secrétariat & Bureautique', 'rating' => 4.5, 'reviews' => 11200, 'color' => 'from-cyan-500 to-sky-600'],
            ['id' => 7, 'title' => 'Management d\'équipe et leadership', 'provider' => 'Business Institute', 'category' => 'Management & Leadership', 'rating' => 4.8, 'reviews' => 31900, 'color' => 'from-purple-500 to-fuchsia-600'],
            ['id' => 8, 'title' => 'Marchés publics et procédures administratives', 'provider' => 'Cabinet Juris Formation', 'category' => 'Droit & Réglementation', 'rating' => 4.6, 'reviews' => 5120, 'color' => 'from-teal-500 to-emerald-600'],
        ];
    }

    /** Recherche insensible à la casse et aux accents sur titre, formateur et catégorie. */
    public static function search(?string $query): array
    {
        $courses = self::courses();
        $needle = self::normalize((string) $query);

        if ($needle === '') {
            return $courses;
        }

        return array_values(array_filter($courses, fn (array $c) => str_contains(
            self::normalize($c['title'].' '.$c['provider'].' '.$c['category']),
            $needle
        )));
    }

    private static function normalize(string $value): string
    {
        $value = mb_strtolower(trim($value));

        return strtr($value, [
            'à' => 'a', 'â' => 'a', 'ä' => 'a', 'é' => 'e', 'è' => 'e', 'ê' => 'e', 'ë' => 'e',
            'î' => 'i', 'ï' => 'i', 'ô' => 'o', 'ö' => 'o', 'ù' => 'u', 'û' => 'u', 'ü' => 'u', 'ç' => 'c',
        ]);
    }
}
