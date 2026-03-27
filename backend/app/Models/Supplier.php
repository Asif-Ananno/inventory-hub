<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Supplier extends Model
{
    use softDeletes;

    protected $fillable = [
        'name',
        'email',
        'phone',
        'address',
        'is_active',
        'supplier_code',
    ];

    public function purchaseBatches()
    {
        return $this->hasMany(PurchaseBatch::class);
    }

}
