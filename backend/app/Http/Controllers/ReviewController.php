<?php

namespace App\Http\Controllers;

use App\Models\Review;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function index()
    {
        return response()->json(Review::latest()->get(), 200);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string',
            'comment' => 'required|string',
            'rating' => 'nullable|integer|min:1|max:5',
        ]);

        $review = Review::create([
            'name' => $request->name,
            'comment' => $request->comment,
            'rating' => $request->rating ?? 5,
            'approved' => false, // Review needs admin approval
        ]);

        return response()->json(['message' => 'Ulasan berhasil ditambahkan dan menunggu persetujuan admin.', 'data' => $review], 201);
    }

    public function update(Request $request, Review $review)
    {
        if ($request->user()->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $request->validate([
            'approved' => 'nullable|boolean',
        ]);

        $review->update(['approved' => $request->approved ?? !$review->approved]);

        return response()->json(['message' => 'Status ulasan diperbarui.', 'data' => $review]);
    }

    public function destroy(Request $request, Review $review)
    {
        if ($request->user()->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $review->delete();

        return response()->json(['message' => 'Ulasan berhasil dihapus.']);
    }
}
