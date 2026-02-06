<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Category;
use Illuminate\Validation\Rule;
use Illuminate\Support\Str;


class CategoriesController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $perPage = $request->get('per_page',10);

        $query = Category::with('parent','children')->latest();

        if ($request->filled('search')){
            $query->where('name','like',"%{$request->search}%");
        }

        if ($request->filled('parent')) {
        $query->where('parent_id', $request->parent);
    }

        $categories = $query->paginate($perPage);
        return response()->json($categories);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'name'=>[
                'required',
                'string',
                'max:255',
                Rule::unique('categories')->where(function ($query) use ($request){
                    return $query->where('parent_id',$request->parent_id);
                }),
            ],
            'slug' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'parent_id' => 'nullable|exists:categories,id',
            'is_active' => 'boolean',

        ],[
            'name.unique' => 'A category with this name already exists in the selected parent category.',
            'slug.unique' => 'This slug is already taken, please choose a different name.',
            'parent_id.exists' => 'Selected parent category does not exist.',
        ]);

        $data['slug'] = $data['slug'] ?? Str::slug($data['name']);

    // Ensure slug is unique (append counter if needed)
        $originalSlug = $data['slug'];
        $counter = 1;
        while (Category::where('slug', $data['slug'])->exists()) {
            $data['slug'] = $originalSlug . '-' . $counter;
            $counter++;
        }

        // Create category
        $category = Category::create($data);

        return response()->json([
            'message' => 'Category created successfully',
            'category' => $category
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $category = Category::with('parent', 'children')->findOrFail($id);
        return response()->json($category);
        
    }

    /**
     * Update the specified resource in storage.
     */
   public function update(Request $request, $id)
{
    $category = Category::findOrFail($id);

    $data = $request->validate([
        'name' => [
            'sometimes',
            'required',
            'string',
            'max:255',
            Rule::unique('categories')->ignore($id)->where(function ($query) use ($request) {
                return $query->where('parent_id', $request->parent_id);
            }),
        ],
        'slug' => 'sometimes|nullable|string|max:255',
        'description' => 'nullable|string',
        'parent_id' => 'nullable|exists:categories,id',
        'is_active' => 'boolean'
    ], [
        'name.unique' => 'A category with this name already exists in the selected parent category.',
        'slug.unique' => 'This slug is already taken, please choose a different name.',
        'parent_id.exists' => 'Selected parent category does not exist.',
    ]);

    // Generate slug if not provided
    if (!isset($data['slug']) && isset($data['name'])) {
        $data['slug'] = Str::slug($data['name']);
        $originalSlug = $data['slug'];
        $counter = 1;
        while(Category::where('slug', $data['slug'])->where('id', '!=', $id)->exists()){
            $data['slug'] = $originalSlug . '-' . $counter;
            $counter++;
        }
    }

    $category->update($data);

    return response()->json([
        'message' => 'Category updated successfully',
        'category' => $category
    ]);
}


    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $category = Category::findOrFail($id);
        if ($category->children()->exists()) {
            return response()->json([
                'message' => 'Cannot delete category with children or products.'
            ],400);
        }

        $category->delete();
        return response()->json(['message' => 'Category deleted successfully']);
    }
    public function restore($id)
    {
        $category = Category::withTrashed()->findOrFail($id);

        $category->restore();

        return response()->json([
            'message' => 'Category restored successfully',
            'category' => $category
        ]);
    }
}
