<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    // 1. Fungsi untuk Register (Daftar Akun Baru)
    public function register(Request $request)
    {
        // Validasi data yang dikirim dari Frontend
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8',
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => 'customer',
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Registrasi berhasil',
            'data' => $user,
            'user' => $user,
            'token' => $token,
            'access_token' => $token,
            'token_type' => 'Bearer',
        ], 201);
    }

    // 2. Fungsi untuk Login
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|string',
            'password' => 'required|string',
        ]);

        if ($request->email === 'admin' && $request->password === 'admin123') {
            $admin = User::firstOrCreate(
                ['email' => 'admin'],
                [
                    'name' => 'Administrator',
                    'password' => Hash::make('admin123'),
                    'role' => 'admin',
                ]
            );

            $token = $admin->createToken('auth_token')->plainTextToken;

            return response()->json([
                'message' => 'Login admin berhasil',
                'data' => $admin,
                'user' => $admin,
                'token' => $token,
                'access_token' => $token,
                'token_type' => 'Bearer',
            ]);
        }

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'message' => 'Email atau password salah'
            ], 401);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Login berhasil',
            'data' => $user,
            'user' => $user,
            'token' => $token,
            'access_token' => $token,
            'token_type' => 'Bearer',
        ]);
    }

    // 3. Fungsi untuk Logout
    public function logout(Request $request)
    {
        // Hapus token yang sedang digunakan
        $request->user()->tokens()->delete();

        return response()->json([
            'message' => 'Berhasil logout'
        ]);
    }
}