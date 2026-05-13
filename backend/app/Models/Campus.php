<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Campus extends Model
{
    // Primary key is a string slug, not an auto-increment integer
    protected $keyType      = 'string';
    public    $incrementing = false;

    protected $fillable = ['id', 'name', 'is_hq', 'feedback_email'];

    protected $casts = ['is_hq' => 'boolean'];

    public function users(): HasMany
    {
        return $this->hasMany(User::class, 'campus_id');
    }

    public function tickets(): HasMany
    {
        return $this->hasMany(Ticket::class, 'campus_id');
    }

    public function hostels(): HasMany
    {
        return $this->hasMany(Hostel::class, 'campus_id');
    }
}