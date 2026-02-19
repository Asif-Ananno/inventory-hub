<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class PurchaseBatch extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'product_variant_id',
        'supplier_id',
        'location_id',
        'batch_code',
        'quantity',
        'purchase_rate',
        'sale_rate',
        'purchase_date',
        'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
        'purchase_date' => 'date',
    ];

     public function variant()
    {
        return $this->belongsTo(ProductVariant::class, 'product_variant_id');
    }

    public function supplier()
    {
        return $this->belongsTo(Supplier::class);
    }

    public function location()
    {
        return $this->belongsTo(Location::class);
    }
}
