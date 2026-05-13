<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Ticket extends Model
{
    protected $fillable = [
        'reference', 'title', 'description',
        'status', 'priority',
        'service_id', 'campus_id', 'department_id',
        'raised_by', 'assigned_to', 'resolved_at',
    ];

    protected $casts = ['resolved_at' => 'datetime'];

    protected static function booted(): void
    {
        // Auto-generate reference number before the record is saved
        static::creating(function (Ticket $ticket) {
            $year  = now()->year;
            $count = static::whereYear('created_at', $year)->count() + 1;
            $ticket->reference = sprintf('KSG-%d-%05d', $year, $count);
        });

        // Automatically stamp resolved_at when status changes to 'resolved'
        static::updating(function (Ticket $ticket) {
            if ($ticket->isDirty('status') && $ticket->status === 'resolved') {
                $ticket->resolved_at = now();
            }
        });
    }

    public function service(): BelongsTo
    {
        return $this->belongsTo(Service::class);
    }

    public function campus(): BelongsTo
    {
        return $this->belongsTo(Campus::class, 'campus_id', 'id');
    }

    public function department(): BelongsTo
    {
        return $this->belongsTo(Department::class);
    }

    public function raisedBy(): BelongsTo
    {
        return $this->belongsTo(User::class, 'raised_by');
    }

    public function assignedTo(): BelongsTo
    {
        return $this->belongsTo(User::class, 'assigned_to');
    }

    public function comments(): HasMany
    {
        return $this->hasMany(TicketComment::class);
    }
}