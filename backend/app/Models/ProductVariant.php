<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class ProductVariant extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'product_id',
        'sku',
        'attributes',
        'default_sale_price',
        'is_active',
    ];

    protected $casts = [
        'attributes' => 'array',
        'is_active'  => 'boolean',
    ];

     public function product()
    {
        return $this->belongsTo(Product::class);
    }

    public function purchaseBatches()
    {
        return $this->hasMany(PurchaseBatch::class, 'product_variant_id');
    }
}
