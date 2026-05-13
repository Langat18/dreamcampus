<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn('name');

            $table->string('first_name')->after('id');
            $table->string('last_name')->after('first_name');

            $table->enum('role', ['super_admin', 'campus_admin', 'dept_head', 'staff'])
                  ->default('staff')
                  ->after('email');

            $table->boolean('is_active')->default(true)->after('role');

            $table->string('phone')->nullable()->after('is_active');

            $table->string('campus_id')->nullable()->after('phone');
            $table->foreignId('department_id')
                  ->nullable()
                  ->constrained()
                  ->nullOnDelete()
                  ->after('campus_id');

            $table->foreignId('section_id')
                  ->nullable()
                  ->constrained()
                  ->nullOnDelete()
                  ->after('department_id');

            $table->foreign('campus_id')
                  ->references('id')
                  ->on('campuses')
                  ->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropForeign(['campus_id']);
            $table->dropForeign(['department_id']);
            $table->dropForeign(['section_id']);
            $table->dropColumn([
                'first_name', 'last_name', 'role', 'is_active',
                'phone', 'campus_id', 'department_id', 'section_id',
            ]);
            $table->string('name')->after('id');
        });
    }
};