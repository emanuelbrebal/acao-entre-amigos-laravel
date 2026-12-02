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
        Schema::create('numero', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('descricao');
            $table->boolean('comprado')->default(false);

            $table->bigInteger('comprador')->nullable();
            $table->foreign('comprador')->references('id')->on('usuarios');

            $table->unsignedBigInteger('id_rifa');
            $table->foreign('id_rifa')->references('id')->on('rifa')->onDelete('cascade');
            $table->timestamps();

            // Um número existe uma única vez por rifa; é a última linha de defesa contra venda duplicada.
            $table->unique(['id_rifa', 'descricao']);
            $table->index(['id_rifa', 'comprado']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('numero');
    }
};
