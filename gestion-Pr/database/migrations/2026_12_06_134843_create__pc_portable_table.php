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
        Schema::create('_pc_portable', function (Blueprint $table) {
            $table->id();
            $table->string('NOM');
            $table->string('CPU');
            $table->string("GPU");
            $table->string("RAM");
            $table->string("Stockage");
            $table->string("Ecran");
            $table->string("Battrie");
            $table->string("Price");
            $table->string("photo");
            $table->string('status');
            $table->string('type');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('_pc_portable');
    }
};
