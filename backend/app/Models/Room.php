<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Room extends Model
{
    protected $fillable = [
        'hostel_id', 'room_number', 'class', 'status',
        'capacity', 'price', 'amenities', 'image', 'description',
    ];

    protected $casts = [
        'amenities' => 'array',    // PostgreSQL JSON → PHP array automatically
        'price'     => 'decimal:2',
    ];

    public function hostel(): BelongsTo
    {
        return $this->belongsTo(Hostel::class);
    }

    public function bookings(): HasMany
    {
        return $this->hasMany(Booking::class);
    }
}