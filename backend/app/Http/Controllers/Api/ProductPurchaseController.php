<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\ProductVariant;
use App\Models\PurchaseBatch;
use Illuminate\Support\Str;

class ProductPurchaseController extends Controller
{
    public function index(Request $request)
    {
        $perPage = $request->get('per_page',10);

        $query = PurchaseBatch::with(['variant.product','supplier','location'])->latest();

        if ($request->filled('search')){
            $query->where('batch_code', 'like', "%{$request->search}%");
        }

         return response()->json($query->paginate($perPage));
    }

    public function store(Request $request)
{
    $request->validate([
        'supplier_id'   => 'required|exists:suppliers,id',
        'location_id'   => 'required|exists:locations,id',
        'purchase_date' => 'required|date',
        'is_active'     => 'boolean',
        'variants'      => 'required|array|min:1',
        'variants.*.product_variant_id' => 'required|exists:product_variants,id',
        'variants.*.quantity'           => 'required|integer|min:1',
        'variants.*.purchase_rate'      => 'required|numeric|min:0',
        'variants.*.sale_rate'          => 'nullable|numeric|min:0',
    ]);

    $createdBatches = [];

    foreach ($request->variants as $variantData) {

        $batchCode = $this->generateBatchCode(
            $request->supplier_id,
            $request->location_id,
            $variantData['product_variant_id'],
            $request->purchase_date
        );

        $batch = PurchaseBatch::create([
            'product_variant_id' => $variantData['product_variant_id'],
            'supplier_id'        => $request->supplier_id,
            'location_id'        => $request->location_id,
            'batch_code'         => $batchCode,
            'quantity'           => $variantData['quantity'],
            'purchase_rate'      => $variantData['purchase_rate'],
            'sale_rate'          => $variantData['sale_rate'] ?? null,
            'purchase_date'      => $request->purchase_date,
            'is_active'          => isset($request->is_active) ? boolval($request->is_active) : true,
        ]);

        $createdBatches[] = $batch;
    }

    return response()->json([
        'message'  => 'Purchase batch(es) created successfully',
        'lot_code' => $createdBatches[0]->batch_code ?? null,
        'data'     => $createdBatches
    ], 201);
}



     public function show($id)
    {
        $batch = PurchaseBatch::with(['variant.product', 'supplier', 'location'])->findOrFail($id);
        return response()->json($batch);
    }

    public function update(Request $request, $id)
    {
        $batch = PurchaseBatch::findOrFail($id);

        $data = $request->validate([
            'quantity'      => 'sometimes|required|integer|min:0',
            'purchase_rate' => 'sometimes|required|numeric|min:0',
            'sale_rate'     => 'sometimes|nullable|numeric|min:0',
            'purchase_date' => 'sometimes|nullable|date',
            'is_active'     => 'sometimes|boolean',
        ]);

        $batch->update($data);

        return response()->json([
            'message' => 'Purchase batch updated successfully',
            'data'    => $batch
        ]);
    }

     public function destroy($id)
    {
        $batch = PurchaseBatch::findOrFail($id);
        $batch->delete();

        return response()->json([
            'message' => 'Purchase batch deleted successfully.'
        ]);
    }

    public function storeVariantAndBatch(Request $request)
{
    // --- 1. Validate the request ---
    $request->validate([
        'product_id'   => 'required|exists:products,id',
        'supplier_id'  => 'required|exists:suppliers,id',
        'location_id'  => 'required|exists:locations,id',
        'purchase_date'=> 'required|date',
        'is_active'    => 'boolean',
        'variants'     => 'required|array|min:1',
        'variants.*.attributes'    => 'required|array',
        'variants.*.quantity'      => 'required|integer|min:1',
        'variants.*.purchase_rate' => 'required|numeric|min:0',
        'variants.*.sale_rate'     => 'nullable|numeric|min:0',
    ]);

    $createdBatches = [];

    foreach ($request->variants as $row) {

        // --- 2. Check if variant exists, else create ---
        $variant = ProductVariant::firstOrCreate(
            [
                'product_id' => $request->product_id,
                'attributes' => $row['attributes'],
            ],
            [
                'sku' => $this->generateSku($request->product_id, $row['attributes']),
                'default_sale_price' => $row['sale_rate'] ?? null,
                'is_active' => true,
            ]
        );

        // --- 3. Generate human-readable batch code ---
        $batchCode = $this->generateBatchCode(
            $request->supplier_id,
            $request->location_id,
            $variant->id,
            $request->purchase_date
        );

        // --- 4. Create purchase batch ---
        $batch = PurchaseBatch::create([
            'product_variant_id' => $variant->id,
            'supplier_id'        => $request->supplier_id,
            'location_id'        => $request->location_id,
            'batch_code'         => $batchCode,
            'quantity'           => $row['quantity'],
            'purchase_rate'      => $row['purchase_rate'],
            'sale_rate'          => $row['sale_rate'] ?? null,
            'purchase_date'      => $request->purchase_date,
            'is_active'          => isset($request->is_active) ? boolval($request->is_active) : true,
        ]);

        $createdBatches[] = $batch;
    }

    // --- 5. Return response ---
    return response()->json([
        'message' => 'Variants and purchase batches created successfully',
        'data'    => $createdBatches
    ], 201);
}

    private function generateBatchCode($supplierId, $locationId, $variantId, $purchaseDate)
    {
        $datePart = date('Ymd', strtotime($purchaseDate));

        do {
            $randomSuffix = rand(100, 999); // ensures uniqueness
            $batchCode = "S{$supplierId}-L{$locationId}-V{$variantId}-{$datePart}-{$randomSuffix}";
        } while (PurchaseBatch::where('batch_code', $batchCode)->exists());

        return $batchCode;
    }

 private function generateSku(string $productCode, array $attributes): string
    {
        $parts = [];

        foreach ($attributes as $value) {
            $parts[] = strtoupper(Str::slug($value, ''));
        }

        return strtoupper($productCode . '-' . implode('-', $parts));
    }


}
