<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class RoomBlock extends Model
{
    protected $fillable = [
        'reference',
        'room_id',
        'payment_confirmation_id',
        'check_in',
        'check_out',
        'blocked_by',
        'released_by',
        'release_reason',
        'status',
        'released_at',
    ];

    protected $casts = [
        'check_in'    => 'date',
        'check_out'   => 'date',
        'released_at' => 'datetime',
    ];

    protected static function booted(): void
    {
        static::creating(function (RoomBlock $block) {
            $year  = now()->year;
            $count = static::whereYear('created_at', $year)->count() + 1;
            $block->reference = sprintf('BLK-%d-%05d', $year, $count);
        });

        static::created(function (RoomBlock $block) {
            $block->room()->update(['status' => 'reserved']);
            $block->paymentConfirmation()->update(['status' => 'room_assigned']);
        });

        static::updated(function (RoomBlock $block) {
            if ($block->isDirty('status') && $block->status === 'released') {
                $block->room()->update(['status' => 'available']);
                $block->paymentConfirmation()->update(['status' => 'cancelled']);
            }
            if ($block->isDirty('status') && $block->status === 'checked_in') {
                $block->room()->update(['status' => 'occupied']);
                $block->paymentConfirmation()->update(['status' => 'checked_in']);
            }
        });
    }

    public function room(): BelongsTo
    {
        return $this->belongsTo(Room::class);
    }

    public function paymentConfirmation(): BelongsTo
    {
        return $this->belongsTo(PaymentConfirmation::class);
    }

    public function blockedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'blocked_by');
    }

    public function releasedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'released_by');
    }
}