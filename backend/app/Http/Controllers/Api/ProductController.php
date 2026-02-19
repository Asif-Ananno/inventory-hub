<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Product;
use Illuminate\Support\Str;

class ProductController extends Controller
{
    public function index(Request $request)
    {
        $perPage = $request->get('per_page',1000);
        $query = Product::with('category')->latest();

        if ($request->filled('search')){
            $query->where('name','like',"%{$request->search}%");
        }
        if ($request->filled('category_id')) {
        $query->where('category_id', $request->category_id);
        }

        $product = $query->paginate($perPage);
        return response()->json($product);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'category_id'=>'required|exists:categories,id',
            'name' => 'required|string|max:255',
            'product_code' => 'nullable|string|max:10|unique:products,product_code', 
            'slug' => 'nullable|string|max:255|unique:products,slug',
            'description' => 'nullable|string',
            'is_active' => 'boolean'
        ]);

        if (empty($data['slug'])){
             $data['slug'] = Str::slug($data['name']);
        }
         // Generate product_code only if it's empty AND name exists
        if (empty($data['product_code']) && !empty($data['name'])) {
            $data['product_code'] = $this->generateProductCode($data['name']);
        }


        $product = Product::create($data);

        return response()->json($product, 201);

    }

    public function show($id)
    {
        $product = Product::with('category','variants')->findOrFail($id);
        return response()->json($product);
    }

    public function update(Request $request, $id)
{
    $product = Product::findOrFail($id);

    $data = $request->validate([
        'category_id'  => 'sometimes|required|exists:categories,id',
        'name'         => 'sometimes|required|string|max:255',
        'product_code' => 'nullable|string|max:10|unique:products,product_code,' . $id,
        'slug'         => 'sometimes|nullable|string|max:255|unique:products,slug,' . $id,
        'description'  => 'nullable|string',
        'is_active'    => 'boolean'
    ]);

    // Generate slug if not provided and name exists
    if (empty($data['slug']) && !empty($data['name'])) {
        $data['slug'] = Str::slug($data['name']);
    }

    // Generate product_code only if it's empty AND name exists
    if (empty($data['product_code']) && !empty($data['name'])) {
        $data['product_code'] = $this->generateProductCode($data['name']);
    }

    $product->update($data);

    return response()->json($product);
}


    public function destroy($id)
    {
        $product = Product::findOrFail($id);

        if ($product->variants()->exists()) {
            return response()->json([
                'message' => 'Cannot delete product with existing variants.'
            ], 400);
        }

        $product->delete();

        return response()->json([
            'message' => 'Product deleted successfully.'
        ]);
    }

    public function restore($id)
    {
        $product = Product::withTrashed()->findOrFail($id);
        $product->restore();

        return response()->json([
            'message' => 'Product restored successfully',
            'product' => $product
        ]);
    }

    private function generateProductCode(string $productName):string
    {
        $words = explode(' ',$productName);
        $code = '';

        foreach ($words as $word){
            $code .= strtoupper(substr($word,0,2));
        }

        $code = preg_replace('/[^A-Z0-9]/', '', $code);

        $originalCode = $code;
        $i = 1;
        while (Product::where('product_code',$code)->exists()){
            $code = $originalCode . $i;
            $i++;
        }

        return $code;
    }
}
