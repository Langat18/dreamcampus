<?php

namespace App\Providers;

use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void {}

    public function boot(): void
    {
        Gate::define('manageUsers', function ($user) {
            return in_array($user->role, ['super_admin', 'campus_admin']);
        });

        Gate::define('viewReports', function ($user) {
            return in_array($user->role, ['super_admin', 'campus_admin', 'dept_head']);
        });

        Gate::define('manageAllCampuses', function ($user) {
            return $user->role === 'super_admin';
        });
    }
}