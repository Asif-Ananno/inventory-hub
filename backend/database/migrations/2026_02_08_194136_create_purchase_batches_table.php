<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('purchase_batches', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_variant_id')
                  ->constrained('product_variants')
                  ->cascadeOnDelete();
            $table->foreignId('supplier_id')
                  ->constrained()
                  ->cascadeOnDelete();
            $table->foreignId('location_id')
                  ->constrained()
                  ->cascadeOnDelete();
            $table->string('batch_code')->unique();
            $table->integer('quantity')->default(0);

            $table->decimal('purchase_rate', 10, 2); 
            $table->decimal('sale_rate', 10, 2)->nullable();

            $table->date('purchase_date')->nullable();
            $table->boolean('is_active')->default(true);

            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('purchase_batches');
    }
};
