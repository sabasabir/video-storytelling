<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class VideoView extends Model
{
    protected $fillable = [
        'video_id', 'user_id', 'session_id', 'ip', 'user_agent', 'last_viewed_at'
    ];

    protected $dates = ['last_viewed_at'];

    public function video()
    {
        return $this->belongsTo(Video::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
