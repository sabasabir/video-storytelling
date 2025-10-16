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
        Schema::create('video_views', function (Blueprint $table) {
            $table->bigIncrements('id');
            $table->foreignId('video_id')->constrained('videos')->onDelete('cascade');
            $table->foreignId('user_id')->nullable()->constrained()->onDelete('cascade'); // null for guests
            $table->string('session_id')->nullable(); // optional session dedupe
            $table->string('ip')->nullable();
            $table->string('user_agent')->nullable();
            $table->timestamp('last_viewed_at')->useCurrent();
            // for deduplication, allow a unique constraint on (video_id, user_id) when user_id exists
            // can't make conditional unique easily; create indexes instead
            $table->index(['video_id', 'user_id']);
            $table->index(['video_id', 'ip']);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('video_views');
    }
};
