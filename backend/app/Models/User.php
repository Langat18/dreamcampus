<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'first_name', 'last_name', 'email', 'password',
        'role', 'is_active', 'phone',
        'campus_id', 'department_id', 'section_id',
    ];

    protected $hidden = ['password', 'remember_token'];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password'          => 'hashed',
        'is_active'         => 'boolean',
    ];

    public function getFullNameAttribute(): string
    {
        return "{$this->first_name} {$this->last_name}";
    }

    public function isSuperAdmin(): bool
    {
        return $this->role === 'super_admin';
    }

    public function isCampusAdmin(): bool
    {
        return $this->role === 'campus_admin';
    }

    public function isDeptHead(): bool
    {
        return $this->role === 'dept_head';
    }

    public function isStaff(): bool
    {
        return $this->role === 'staff';
    }

    public function canManageCampus(string $campusId): bool
    {
        if ($this->isSuperAdmin()) return true;
        return $this->campus_id === $campusId;
    }

    public function canManageDepartment(int $departmentId): bool
    {
        if ($this->isSuperAdmin()) return true;
        if ($this->isCampusAdmin()) return true;
        return $this->department_id === $departmentId;
    }

    public function campus(): BelongsTo
    {
        return $this->belongsTo(Campus::class, 'campus_id', 'id');
    }

    public function department(): BelongsTo
    {
        return $this->belongsTo(Department::class);
    }

    public function section(): BelongsTo
    {
        return $this->belongsTo(Section::class);
    }

    public function raisedTickets(): HasMany
    {
        return $this->hasMany(Ticket::class, 'raised_by');
    }

    public function assignedTickets(): HasMany
    {
        return $this->hasMany(Ticket::class, 'assigned_to');
    }

    public function bookings(): HasMany
    {
        return $this->hasMany(Booking::class);
    }

    public function comments(): HasMany
    {
        return $this->hasMany(TicketComment::class);
    }
}