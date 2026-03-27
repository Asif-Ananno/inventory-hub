<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Supplier;
use Illuminate\Support\Str;

class SupplierController extends Controller
{
    public function index(Request $request)
    {
        $perPage = $request->get('per_page',10);
        $query = Supplier::query();

        if($request->has('search') && $request->search != ""){
            $search = $request->search;
            $query->where(function($q) use($search) {
                $q->where('name','like',"%{$search}%")
                  ->orWhere('email','like',"%{$search}%")
                  ->orWhere('phone','like',"%{$search}%")
                  ->orWhere('address','like',"%{$search}%");
            });
        }

        if($request->filled('location')){
            $query->where('address','like','%'. $request->location . '%');
        }
        
        $suppliers = $query->latest()->paginate($perPage);
        return response()->json($suppliers);
        
    }

    public function store(Request $request)
        {
            $validated = $request->validate([
                'name' => 'required|string|max:255',
                'phone' => 'required|string|unique:suppliers,phone',
                'email' => 'nullable|email|unique:suppliers,email',
                'address' => 'nullable|string',
            ]);

            // Create first
            $supplier = Supplier::create($validated);

            // Now safely generate code from real ID
            $supplier->supplier_code = 'SUP-' . str_pad($supplier->id, 4, '0', STR_PAD_LEFT);
            $supplier->save();

            return response()->json([
                'message' => 'Supplier created successfully',
                'supplier' => $supplier
            ], 201);
        }
    public function show($id)
    {
        $supplier = Supplier::findOrFail($id);
        return response()->json($supplier);

    }

  public function update(Request $request, $id)
    {
        $supplier = Supplier::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'required|string|unique:suppliers,phone,' . $supplier->id,
            'email' => 'nullable|email|unique:suppliers,email,' . $supplier->id,
            'address' => 'nullable|string',
            'is_active' => 'nullable|boolean',
        ], [
            'phone.unique' => 'A supplier with this phone already exists.',
            'email.unique' => 'This email is already used by another supplier.',
        ]);

        // Ensure supplier_code never changes
        unset($validated['supplier_code']);

        $supplier->update($validated);

        return response()->json([
            'message' => 'Supplier updated successfully',
            'supplier' => $supplier
        ]);
    }

    public function destroy($id)
    {
        $supplier = Supplier::findOrFail($id);
        $supplier->delete();

        return response()->json(['message' => 'Supplier deleted successfully']);
    }
}
