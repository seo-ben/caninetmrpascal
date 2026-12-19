<?php

namespace App\Http\Controllers;

use App\Support\CourseCatalog;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Home', [
            'categories' => CourseCatalog::categories(),
            'courses' => CourseCatalog::courses(),
            'stats' => [
                ['value' => '5 M+', 'label' => 'Apprenants inscrits'],
                ['value' => '2 500+', 'label' => 'Cours et formations'],
                ['value' => '350+', 'label' => 'Experts et partenaires'],
                ['value' => '94 %', 'label' => 'Recommandent nos formations'],
            ],
            'testimonials' => [
                ['name' => 'Aminata D.', 'role' => 'Assistante administrative', 'text' => 'Grâce à la formation de gestion administrative, j\'ai décroché mon poste en 4 mois. Les cas pratiques font toute la différence.'],
                ['name' => 'Koffi A.', 'role' => 'Comptable', 'text' => 'Des cours clairs, un rythme flexible et des certificats reconnus par mon employeur. Exactement ce qu\'il me fallait.'],
                ['name' => 'Sarah M.', 'role' => 'Responsable RH', 'text' => 'J\'ai pu me former le soir après le travail. Le suivi des formateurs et la communauté sont remarquables.'],
            ],
        ]);
    }
}
