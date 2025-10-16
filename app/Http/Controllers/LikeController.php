<?php

namespace App\Http\Controllers;

use App\Models\Like;
use App\Models\Video;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class LikeController extends Controller
{
    public function toggle(Request $request, $videoId)
    {
        $user = Auth::user();
        $video = Video::findOrFail($videoId);

        // Type can be used for reactions; default 'like'
        $type = $request->input('type', 'like');

        return DB::transaction(function () use ($user, $video, $type) {
            // try to find existing
            $existing = $video->likes()->where('user_id', $user->id)->where('type', $type)->first();

            if ($existing) {
                $existing->delete();
                $video->decrement('likes_count');
                return response()->json(['action' => 'unliked', 'likes_count' => $video->likes_count]);
            }

            $video->likes()->create([
                'user_id' => $user->id,
                'type' => $type,
            ]);

            // atomic increment
            $video->increment('likes_count');

            return response()->json(['action' => 'liked', 'likes_count' => $video->likes_count], 201);
        });
    }
    public function status($videoId)
    {
        $user = Auth::user();
        $video = Video::findOrFail($videoId);

        $liked = $video->likes()
            ->where('user_id', $user->id)
            ->exists();

        return response()->json([
            'liked' => $liked,
            'likes_count' => $video->likes_count,
        ]);
    }

    // optional: list users who liked
    public function index(Request $request, $videoId)
    {
        $video = Video::findOrFail($videoId);
        $likes = $video->likes()->with('user')->latest()->paginate(30);

        return response()->json($likes);
    }
}
