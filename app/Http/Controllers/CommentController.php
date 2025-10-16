<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Comment;
use App\Models\Video;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;

class CommentController extends Controller
{
    //
     public function index(Request $request, $videoId)
    {
        $video = Video::findOrFail($videoId);
        $comments = $video->comments()
            ->whereNull('parent_id')
            ->with(['user', 'replies.user'])
            ->latest()
            ->paginate(20);

        return response()->json($comments);
    }

    public function store(Request $request, $videoId)
    {
        $request->validate([
            'body' => 'required|string|max:2000',
            'parent_id' => 'nullable|exists:comments,id',
        ]);

        $user = Auth::user();
        $video = Video::findOrFail($videoId);

        return DB::transaction(function () use ($video, $user, $request) {
            $comment = new Comment([
                'user_id' => $user->id,
                'body' => $request->body,
                'parent_id' => $request->parent_id,
            ]);
            $video->comments()->save($comment);

            $video->increment('comments_count');

            return response()->json([
                'comment' => $comment->load('user'),
                'comments_count' => $video->comments_count
            ], 201);
        });
    }

    public function destroy(Request $request, $videoId, $commentId)
    {
        $user = Auth::user();
        $comment = Comment::findOrFail($commentId);

        // authorize: only comment owner or video owner or admin
        if ($comment->user_id !== $user->id && $comment->commentable->user_id !== $user->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        return DB::transaction(function () use ($comment) {
            $video = $comment->commentable;
            $comment->delete();
            if ($video) {
                $video->decrement('comments_count');
            }
            return response()->json(['message' => 'Deleted']);
        });
    }
}
