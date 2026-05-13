<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('feedback', function (Blueprint $table) {
            $table->id();
            $table->string('reference')->unique();
            $table->string('category');
            $table->string('subject');
            $table->text('message');
            $table->string('campus_id')->nullable();
            $table->foreign('campus_id')->references('id')->on('campuses')->nullOnDelete();
            $table->unsignedTinyInteger('rating')->nullable();
            $table->enum('status', ['new', 'reviewed', 'actioned'])->default('new');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('feedback');
    }
};