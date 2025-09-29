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
        Schema::create('trunks', function (Blueprint $table) {
            $table->id();
            $table->foreignId('customer_id')->constrained('customers'); // Relación con la tabla clientes
            $table->string('operacion');
            $table->string('DID');
            $table->string('troncales');
            $table->string('Operador');
            $table->string('proveedor');
            $table->text('Observaciones')->nullable();
            $table->enum('Estado', ['activo', 'inactivo'])->default('activo');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('trunks');
    }
};
