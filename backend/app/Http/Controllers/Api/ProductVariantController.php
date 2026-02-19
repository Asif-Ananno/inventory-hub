<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\ProductVariant;
use App\Models\Product;


class ProductVariantController extends Controller
{
    public function index()
    {
        return ProductVariant::with('product')
               ->latest()
               ->paginate(15);
    }

    public function store(Request $request)
    {
        $validated = $request->validated([
            'product_id' => 'required|exists:products,id',
            'attributes' => 'required|array',
            'default_sale_price' => 'nullable|numeric|min:0',
            'is_active'          => 'boolean',
        ]);

        $product = Product::findOrFail($validated['product_id']);

        $sku = $this->generateSku($product->product_code, $validated['attributes']);

         if (ProductVariant::where('sku', $sku)->exists()) {
            return response()->json([
                'message' => 'Variant with same attributes already exists',
                'sku'     => $sku
            ], 422);
        }

        $variant = ProductVariant::create([
            'product_id'         => $product->id,
            'sku'                => $sku,
            'attributes'         => $validated['attributes'],
            'default_sale_price' => $validated['default_sale_price'] ?? null,
            'is_active'          => $validated['is_active'] ?? true,
        ]);

        return response()->json([
            'message' => 'Product variant created successfully',
            'data'    => $variant,
        ], 201);
    }


    public function show($id)
    {
            $variant = ProductVariant::with('product')->findOrFail($id);

            return response()->json($variant);
    }

    public function update(Request $request, $id)
    {
        $variant = ProductVariant::findOrFail($id);

        $data = $request->validate([
        'attributes'         => 'sometimes|required|array',
        'default_sale_price' => 'sometimes|nullable|numeric|min:0',
        'is_active'          => 'sometimes|boolean',
        ]);

        if (isset($data['attributes'])){
            $product = $variant->product;
        $newSku = $this->generateSku($product->product_code, $data['attributes']);

        // Check for duplicate SKU
        if (ProductVariant::where('sku', $newSku)->where('id', '!=', $variant->id)->exists()) {
            return response()->json([
                'message' => 'Variant with these attributes already exists.',
                'sku' => $newSku
            ], 422);
        }

          $data['sku'] = $newSku;
    
        }

         $variant->update($data);

        return response()->json([
            'message' => 'Product variant updated successfully',
            'data'    => $variant
        ]);
        
    }

    // public function destroy($id)
    // {
    //     $variant = ProductVariant::findOrFail($id);

    //     // Optional: check if variant has stock in batches
    //     if ($variant->purchaseBatches()->exists()) {
    //         return response()->json([
    //             'message' => 'Cannot delete variant with existing stock batches.'
    //         ], 400);
    //     }

    //     $variant->delete();

    //     return response()->json([
    //         'message' => 'Product variant deleted successfully.'
    //     ]);
    // }



    private function generateSku(string $productCode, array $attributes): string
    {
        $parts = [];

        foreach ($attributes as $value) {
            $parts[] = strtoupper(Str::slug($value, ''));
        }

        return strtoupper($productCode . '-' . implode('-', $parts));
    }
    
}
