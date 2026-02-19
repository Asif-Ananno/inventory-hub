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
    // Validate request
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

        // Generate or reuse batch code
        $batchCode = $this->generateBatchCode(
            $request->supplier_id,
            $request->location_id,
            $variantData['product_variant_id'],
            $request->purchase_date
        );

        // Check if batch already exists for this variant to prevent duplicates
        $exists = PurchaseBatch::where('product_variant_id', $variantData['product_variant_id'])
            ->where('batch_code', $batchCode)
            ->exists();

        if ($exists) continue; // skip duplicate

        $batch = PurchaseBatch::create([
            'product_variant_id' => $variantData['product_variant_id'],
            'supplier_id'        => $request->supplier_id,
            'location_id'        => $request->location_id,
            'batch_code'         => $batchCode,
            'quantity'           => $variantData['quantity'],
            'remaining_quantity' => $variantData['quantity'],
            'purchase_rate'      => $variantData['purchase_rate'],
            'sale_rate'          => $variantData['sale_rate'] ?? null,
            'purchase_date'      => $request->purchase_date,
            'is_active'          => $request->is_active ?? true,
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

    // ===== Private helper =====
     /**
 * Generate or reuse batch code for a specific delivery
 * based on supplier, location, variant, and purchase date
 */
private function generateBatchCode($supplierId, $locationId, $variantId, $purchaseDate)
{
    // Check if batch already exists for this variant, supplier, location, and purchase date
    $existingBatch = PurchaseBatch::where('supplier_id', $supplierId)
        ->where('location_id', $locationId)
        ->where('product_variant_id', $variantId)
        ->where('purchase_date', $purchaseDate)
        ->first();

    if ($existingBatch) {
        return $existingBatch->batch_code; // reuse existing batch code
    }

    // Generate new batch code
    $number = PurchaseBatch::count() + 1; // simple incremental number
    return 'LOT-' . str_pad($number, 4, '0', STR_PAD_LEFT);
}

}
