<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('rooms', function (Blueprint $table) {
            $table->id();
            $table->foreignId('hostel_id')->constrained()->cascadeOnDelete();
            $table->string('room_number');
            $table->enum('class', ['standard', 'deluxe', 'executive'])->default('standard');
            $table->enum('status', ['available', 'booked', 'occupied'])->default('available');
            $table->unsignedTinyInteger('capacity')->default(1);
            $table->decimal('price', 10, 2);
            $table->json('amenities')->nullable();  // stored as JSON, cast to array in model
            $table->string('image')->nullable();
            $table->text('description')->nullable();
            $table->timestamps();

            // Room numbers must be unique within a hostel
            $table->unique(['hostel_id', 'room_number']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('rooms');
    }
};