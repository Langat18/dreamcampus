<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Tariff extends Model
{
    protected $fillable = [
        'campus_id',
        'room_class',
        'board_type',
        'rate_per_night',
        'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    public function campus(): BelongsTo
    {
        return $this->belongsTo(Campus::class, 'campus_id', 'id');
    }

    public static function getRate(string $campusId, string $roomClass, string $boardType): ?int
    {
        return static::where('campus_id', $campusId)
            ->where('room_class', $roomClass)
            ->where('board_type', $boardType)
            ->where('is_active', true)
            ->value('rate_per_night');
    }

    public static function calculate(string $campusId, string $roomClass, string $boardType, int $nights): ?int
    {
        $rate = static::getRate($campusId, $roomClass, $boardType);
        return $rate ? $rate * $nights : null;
    }
}