<?php

namespace App\Http\Controllers;

use App\Models\Gallery;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class GalleryController extends Controller
{
    public function index()
    {
        $galleries = Gallery::latest()->get()->map(function ($item) {
            // Tambahkan full URL untuk gambar yang disimpan lokal
            $item->before_image_url = $this->resolveImageUrl($item->before_image);
            $item->after_image_url  = $this->resolveImageUrl($item->after_image);
            return $item;
        });

        return response()->json($galleries, 200);
    }

    public function store(Request $request)
    {
        if ($request->user()->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $request->validate([
            'title'        => 'required|string|max:255',
            'before_image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
            'after_image'  => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
        ]);

        $beforePath = $request->hasFile('before_image')
            ? $request->file('before_image')->store('gallery', 'public')
            : null;

        $afterPath = $request->hasFile('after_image')
            ? $request->file('after_image')->store('gallery', 'public')
            : null;

        $gallery = Gallery::create([
            'title'        => $request->title,
            'before_image' => $beforePath ?? '',
            'after_image'  => $afterPath ?? '',
        ]);

        $gallery->before_image_url = $this->resolveImageUrl($gallery->before_image);
        $gallery->after_image_url  = $this->resolveImageUrl($gallery->after_image);

        return response()->json([
            'message' => 'Galeri berhasil ditambahkan.',
            'data'    => $gallery,
        ], 201);
    }

    public function update(Request $request, Gallery $gallery)
    {
        if ($request->user()->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $request->validate([
            'title'        => 'sometimes|string|max:255',
            'before_image' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
            'after_image'  => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
        ]);

        if ($request->filled('title')) {
            $gallery->title = $request->title;
        }

        if ($request->hasFile('before_image')) {
            // Hapus file lama jika ada
            if ($gallery->before_image && Storage::disk('public')->exists($gallery->before_image)) {
                Storage::disk('public')->delete($gallery->before_image);
            }
            $gallery->before_image = $request->file('before_image')->store('gallery', 'public');
        }

        if ($request->hasFile('after_image')) {
            if ($gallery->after_image && Storage::disk('public')->exists($gallery->after_image)) {
                Storage::disk('public')->delete($gallery->after_image);
            }
            $gallery->after_image = $request->file('after_image')->store('gallery', 'public');
        }

        $gallery->save();

        $gallery->before_image_url = $this->resolveImageUrl($gallery->before_image);
        $gallery->after_image_url  = $this->resolveImageUrl($gallery->after_image);

        return response()->json([
            'message' => 'Galeri berhasil diperbarui.',
            'data'    => $gallery,
        ]);
    }

    public function destroy(Request $request, Gallery $gallery)
    {
        if ($request->user()->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        // Hapus file dari storage
        foreach (['before_image', 'after_image'] as $field) {
            if ($gallery->$field && Storage::disk('public')->exists($gallery->$field)) {
                Storage::disk('public')->delete($gallery->$field);
            }
        }

        $gallery->delete();

        return response()->json(['message' => 'Galeri berhasil dihapus.']);
    }

    /**
     * Ubah path relatif menjadi URL penuh, atau kembalikan apa adanya jika sudah URL.
     */
    private function resolveImageUrl(?string $path): string
    {
        if (!$path) return '';
        if (str_starts_with($path, 'http')) return $path;
        return Storage::disk('public')->url($path);
    }
}
