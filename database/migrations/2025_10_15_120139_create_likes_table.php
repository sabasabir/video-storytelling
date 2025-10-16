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
        Schema::create('likes', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            // polymorphic: likeable_type, likeable_id
            $table->morphs('likeable');
            // support different reaction types later (like, love, usw)
            $table->string('type')->default('like');
            $table->timestamps();

            // ensure a user can only like a target once for a given type
            $table->unique(['user_id', 'likeable_type', 'likeable_id', 'type'], 'user_like_unique');

        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('likes');
    }
};
