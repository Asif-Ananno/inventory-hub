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

    protected static function booted()
    {
        static::creating(function ($supplier) {
            if(!$supplier->supplier_code){
                $last = Supplier::latest('id')->first();
                $next = $last ? $last->id + 1 : 1;
                $supplier->supplier_code = 'SUP-' . str_pad($next, 4, '0', STR_PAD_LEFT);

            }
        });
    }

    public function purchaseBatches()
    {
        return $this->hasMany(PurchaseBatch::class);
    }

}
