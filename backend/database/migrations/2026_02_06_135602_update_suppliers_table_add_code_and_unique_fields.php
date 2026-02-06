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
        Schema::table('suppliers', function (Blueprint $table) {
            $table->string('supplier_code')->unique()->after('id'); // supplier code
            $table->string('phone')->unique()->change();             // phone unique
            $table->string('email')->nullable()->unique()->change();
            //
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('suppliers', function (Blueprint $table) {
            //
            $table->dropUnique(['supplier_code']);
            $table->dropUnique(['phone']);
            $table->dropUnique(['email']);
            $table->dropColumn('supplier_code');
        });
    }
};
