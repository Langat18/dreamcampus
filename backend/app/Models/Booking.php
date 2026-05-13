<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Booking extends Model
{
    protected $fillable = [
        'reference', 'room_id', 'user_id',
        'check_in', 'check_out', 'guest_count',
        'total_price', 'status', 'special_requests',
    ];

    protected $casts = [
        'check_in'    => 'date',
        'check_out'   => 'date',
        'total_price' => 'decimal:2',
    ];

    protected static function booted(): void
    {
        // Auto-generate booking reference before saving
        static::creating(function (Booking $booking) {
            $year  = now()->year;
            $count = static::whereYear('created_at', $year)->count() + 1;
            $booking->reference = sprintf('BKG-%d-%05d', $year, $count);
        });
    }

    public function room(): BelongsTo
    {
        return $this->belongsTo(Room::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}