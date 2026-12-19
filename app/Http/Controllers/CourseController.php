<?php

namespace App\Http\Controllers;

use App\Support\CourseCatalog;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CourseController extends Controller
{
    public function index(Request $request): Response
    {
        $validated = $request->validate(['q' => ['nullable', 'string', 'max:100']]);
        $q = $validated['q'] ?? '';

        return Inertia::render('Courses', [
            'q' => $q,
            'courses' => CourseCatalog::search($q),
        ]);
    }
}
