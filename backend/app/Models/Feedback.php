<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Feedback extends Model
{
    protected $table = 'feedback';

    protected $fillable = [
        'reference', 'category', 'subject',
        'message', 'campus_id', 'rating', 'status',
    ];

    protected static function booted(): void
    {
        static::creating(function (Feedback $feedback) {
            $year  = now()->year;
            $count = static::whereYear('created_at', $year)->count() + 1;
            $feedback->reference = sprintf('FBK-%d-%05d', $year, $count);
        });
    }

    public function campus(): BelongsTo
    {
        return $this->belongsTo(Campus::class, 'campus_id', 'id');
    }
}