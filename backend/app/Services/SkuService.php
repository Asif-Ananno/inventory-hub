<?php

namespace App\Services;
use Illuminate\Support\Str;

class SkuService
{
    public function generate(string $productCode, array $attributes): string
    {
         ksort($attributes);

        $attributePart = collect($attributes)
            ->map(fn ($value) => strtoupper(Str::slug($value)))
            ->implode('-');

        return strtoupper($productCode . '-' . $attributePart);
    }
}