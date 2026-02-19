<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Location extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'location_code',
        'name',
        'type',
        'address',
        'contact_number',
        'is_active',
    ];

     public function stock()
    {
        return $this->hasMany(Stock::class);
    }

    protected static function booted()
    {
        static::creating(function ($location) {
            if (!$location->location_code) {
                $latestId = Location::max('id') + 1;
                $location->location_code = 'LOC' . str_pad($latestId, 3, '0', STR_PAD_LEFT);
            }
        });
    }
    public function purchaseBatches()
    {
        return $this->hasMany(PurchaseBatch::class);
    }

}
