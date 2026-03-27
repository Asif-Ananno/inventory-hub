<?php

namespace App\Http\Controllers\Api;

use Illuminate\Support\Facades\DB;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Services\SkuService;
use App\Services\BatchService;
use App\Models\ProductVariant;
use App\Models\PurchaseBatch;
use App\Models\Product;

class PurchaseController extends Controller
{
    public function __construct(
        protected SkuService $skuService,
        protected BatchService $batchService
    ) {}

    /**
     * Bulk purchase: create variants (if not exist) and batches
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'product_id'    => 'required|exists:products,id',
            'variants'      => 'required|array|min:1',
            'variants.*.attributes'    => 'required|array',
            'variants.*.quantity'      => 'required|integer|min:1',
            'variants.*.purchase_rate' => 'required|numeric|min:0',
            'variants.*.sale_rate'     => 'nullable|numeric|min:0',
            'variants.*.is_active'     => 'boolean',
            'variants.*.supplier_id'   => 'required|exists:suppliers,id',
            'variants.*.location_id'   => 'required|exists:locations,id',
            'variants.*.purchase_date' => 'required|date',
        ]);

        return DB::transaction(function () use ($validated) {

            $product = Product::findOrFail($validated['product_id']);

            $createdVariants = [];
            $createdBatches = [];

            // 1️⃣ Group variants by batch criteria (supplier + location + purchase_date)
            $grouped = collect($validated['variants'])->groupBy(function ($item) {
                return $item['supplier_id'] . '-' . $item['location_id'] . '-' . $item['purchase_date'];
            });

            foreach ($grouped as $groupKey => $variants) {

                $first = $variants->first(); // use first row for batch-level info

                // 2️⃣ Generate a batch code per group
                $batchCode = $this->batchService->generate(
                    null,
                    $first['purchase_date'],
                    $first['supplier_id']
                );

                foreach ($variants as $variantData) {

                    // 3️⃣ Generate SKU for each variant
                    $sku = $this->skuService->generate(
                        $product->product_code,
                        $variantData['attributes']
                    );

                    // 4️⃣ Find or create the variant
                    $variant = ProductVariant::firstOrCreate(
                        [
                            'product_id' => $product->id,
                            'sku'        => $sku,
                        ],
                        [
                            'attributes'         => $variantData['attributes'],
                            'default_sale_price' => $variantData['sale_rate'] ?? null,
                            'is_active'          => $variantData['is_active'] ?? true,
                        ]
                    );

                    $createdVariants[] = $variant;

                    // 5️⃣ Create batch for this variant
                    $batch = PurchaseBatch::create([
                        'product_variant_id' => $variant->id,
                        'batch_code'        => $batchCode,
                        'supplier_id'       => $variantData['supplier_id'],
                        'location_id'       => $variantData['location_id'],
                        'quantity'          => $variantData['quantity'],
                        'sold_quantity'     => 0,
                        'purchase_rate'     => $variantData['purchase_rate'],
                        'sale_rate'         => $variantData['sale_rate'] ?? null,
                        'purchase_date'     => $variantData['purchase_date'],
                        'is_active'         => $variantData['is_active'] ?? true,
                    ]);

                    $createdBatches[] = $batch;
                }
            }

            return response()->json([
                'message'    => 'Variants checked/created and batches created successfully',
                'variants'   => $createdVariants,
                'batches'    => $createdBatches,
            ], 201);

        });
    }
}