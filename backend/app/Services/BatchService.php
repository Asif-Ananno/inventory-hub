<?php
namespace App\Services;

use Illuminate\Support\Str;
use Carbon\Carbon;
use App\Models\PurchaseBatch;

class BatchService
{
    /**
     * Generate batch code for a purchase lot
     * @param int|null $variantId (optional for bulk, can be null)
     * @param string $purchaseDate
     * @param int|null $supplierId
     * @return string
     */
    public function generate($variantId = null, string $purchaseDate, $supplierId = null): string
    {
        $datePart = date('ymd', strtotime($purchaseDate));
        $supplierPart = $supplierId ? str_pad($supplierId, 2, '0', STR_PAD_LEFT) : '00';

        // Count existing batches for this day and supplier to increment
        $existingCount = PurchaseBatch::whereDate('purchase_date', $purchaseDate)
            ->where('supplier_id', $supplierId)
            ->count();

        $lotNumber = str_pad($existingCount + 1, 3, '0', STR_PAD_LEFT);

        return "BATCH-{$datePart}-{$supplierPart}-{$lotNumber}";
    }
}