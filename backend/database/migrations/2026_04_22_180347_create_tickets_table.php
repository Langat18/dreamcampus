<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tickets', function (Blueprint $table) {
            $table->id();

            // Auto-generated in the model: KSG-2025-00001
            $table->string('reference')->unique();

            $table->string('title');
            $table->text('description');

            $table->enum('status', ['open', 'in_progress', 'resolved', 'closed'])
                  ->default('open');

            $table->enum('priority', ['low', 'normal', 'high', 'urgent'])
                  ->default('normal');

            $table->foreignId('service_id')->constrained()->cascadeOnDelete();

            // String foreign key to campuses
            $table->string('campus_id');
            $table->foreign('campus_id')->references('id')->on('campuses');

            // Stored here for fast querying — resolved from service on creation
            $table->foreignId('department_id')->constrained()->cascadeOnDelete();

            $table->foreignId('raised_by')->constrained('users')->cascadeOnDelete();
            $table->foreignId('assigned_to')->nullable()->constrained('users')->nullOnDelete();

            // Automatically stamped when status changes to 'resolved'
            $table->timestamp('resolved_at')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tickets');
    }
};