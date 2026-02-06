<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Location;

class LocationsController extends Controller
{
    public function index(Request $request)
    {
        $perPage = $request->get('per_page',10);
        $query = Location::latest();

        if ($request->filled('search')){
            $query->where('name','like',"%{$request->search}%");
        }

        if ($request->filled('type')){
            $query->where('type',$request->type);
        }
        if ($request->filled('address')){
            $query->where('address',$request->address);
        }

        $locations = $query->paginate($perPage);
        return response()->json($locations);

            
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
                function ($attribute, $value, $fail) use ($request) {
                    $name = trim($value);
                    $type = trim($request->type);
                    
                    if (Location::where('name', $name)
                                ->where('type', $type)
                                ->exists()) {
                        $fail("A location with this name and type already exists.");
                    }
                },
            ],
            'type' => 'required|in:shop,warehouse',
            'address' => 'nullable|string',
            'contact_number' => 'nullable|string|unique:locations,contact_number',
            'is_active' => 'boolean',
        ]);

        $location = Location::create($validated);

        return response()->json([
            'message' => 'Location created successfully.',
            'data' => $location
        ], 201);
    }


    public function update(Request $request, $id)
    {
        $location = Location::findOrFail($id);

        $validated = $request->validate([
            'name' => [
                'sometimes',
                'required',
                'string',
                'max:255',
                function ($attribute, $value, $fail) use ($request, $location, $id) {
                    $name = trim($value);
                    // Use request type if provided, otherwise current location type
                    $typeToCheck = isset($request->type) ? trim($request->type) : $location->type;

                    if (Location::where('name', $name)
                                ->where('type', $typeToCheck)
                                ->where('id', '<>', $id)
                                ->exists()) {
                        $fail("A location with this name and type already exists.");
                    }
                },
            ],
            'type' => 'sometimes|required|in:shop,warehouse',
            'address' => 'nullable|string',
            'contact_number' => 'nullable|string|unique:locations,contact_number,' . $id,
            'is_active' => 'boolean',
        ]);

        $location->update($validated);

        return response()->json([
            'message' => 'Location updated successfully.',
            'data' => $location
        ]);
    }

    public function show($id)
    {
        $location = Location::findOrFail($id);
        return response()->json($location);
    }

    public function destroy($id)
    {
        $location = Location::findOrFail($id);
        $location->delete();

        return response()->json(['message' => 'Location deleted successfully']);
    }

    public function restore($id)
    {
        $location = Location::withTrashed()->findOrFail($id);

        $location->restore();

        return response()->json([
            'message' => 'Location restored successfully',
            'location' => $location
        ]);
    }



}
