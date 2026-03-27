<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('purchase_batches', function (Blueprint $table) {

            // remove unique constraint from batch_code
            $table->dropUnique(['batch_code']);

            // add sold_quantity
            $table->integer('sold_quantity')->default(0)->after('quantity');

            // add composite unique key
            $table->unique(['product_variant_id', 'batch_code']);

            // add indexes
            $table->index('batch_code');
            $table->index('supplier_id');
            $table->index('location_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('purchase_batches', function (Blueprint $table) {

            $table->dropUnique(['product_variant_id', 'batch_code']);

            $table->dropColumn('sold_quantity');

            $table->dropIndex(['batch_code']);
            $table->dropIndex(['supplier_id']);
            $table->dropIndex(['location_id']);

            // restore old unique constraint
            $table->unique('batch_code');
        });
    }
};
