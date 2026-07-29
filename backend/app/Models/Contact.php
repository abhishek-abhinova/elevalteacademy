<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Contact extends Model
{
    public const STATUSES = ['new', 'contacted', 'closed'];

    protected $fillable = [
        'name', 'email', 'phone', 'course', 'message',
        'status', 'admin_note', 'ip_address',
    ];

    public function scopeNew($query)
    {
        return $query->where('status', 'new');
    }
}
