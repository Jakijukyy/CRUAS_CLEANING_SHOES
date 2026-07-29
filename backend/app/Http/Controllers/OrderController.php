<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;

class OrderController extends Controller
{
    private function ensureOrderColumns(): void
    {
        if (!Schema::hasTable('orders')) {
            return;
        }

        $columns = Schema::getColumnListing('orders');

        Schema::table('orders', function (Blueprint $table) use ($columns): void {
            if (!in_array('service_name', $columns, true)) {
                $table->string('service_name')->nullable();
            }
            if (!in_array('quantity', $columns, true)) {
                $table->integer('quantity')->default(1);
            }
            if (!in_array('pickup_method', $columns, true)) {
                $table->string('pickup_method')->default('Ambil Sendiri');
            }
            if (!in_array('customer_name', $columns, true)) {
                $table->string('customer_name')->nullable();
            }
            if (!in_array('phone', $columns, true)) {
                $table->string('phone')->nullable();
            }
            if (!in_array('address', $columns, true)) {
                $table->text('address')->nullable();
            }
            if (!in_array('notes', $columns, true)) {
                $table->text('notes')->nullable();
            }
        });
    }

    public function index(Request $request)
    {
        $this->ensureOrderColumns();

        $user = $request->user();

        if ($user->role === 'admin') {
            $orders = Order::with('user')->latest()->get();
        } else {
            $orders = Order::where('user_id', $user->id)->latest()->get();
        }

        return response()->json($orders, 200);
    }

    public function store(Request $request)
    {
        $this->ensureOrderColumns();

        $request->validate([
            'service_name' => 'required|string',
            'quantity' => 'required|integer|min:1',
            'pickup_method' => 'required|string',
            'total_price' => 'nullable|integer',
            'customer_name' => 'nullable|string|max:255',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string',
            'notes' => 'nullable|string',
        ]);

        $columns = Schema::hasTable('orders') ? Schema::getColumnListing('orders') : [];
        $payload = [
            'user_id' => $request->user()->id,
            'quantity' => $request->quantity,
            'pickup_method' => $request->pickup_method,
            'total_price' => $request->total_price ?? 0,
            'status' => 'Pending',
        ];

        if (in_array('service_name', $columns, true)) {
            $payload['service_name'] = $request->input('service_name', $request->input('service', 'Fast Clean'));
        }

        if (in_array('customer_name', $columns, true)) {
            $payload['customer_name'] = $request->customer_name ?? $request->user()->name;
        }

        if (in_array('phone', $columns, true)) {
            $payload['phone'] = $request->phone ?? '-';
        }

        if (in_array('address', $columns, true)) {
            $payload['address'] = $request->address ?? '-';
        }

        if (in_array('notes', $columns, true)) {
            $payload['notes'] = $request->notes ?? '-';
        }

        $order = Order::create($payload);

        return response()->json([
            'message' => 'Pesanan berhasil dibuat!',
            'order' => $order,
        ], 201);
    }

    public function update(Request $request, Order $order)
    {
        if ($request->user()->role !== 'admin') {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $request->validate([
            'status' => 'required|in:Pending,Proses,Selesai',
        ]);

        $order->update([
            'status' => $request->status,
        ]);

        return response()->json([
            'message' => 'Status pesanan berhasil diperbarui',
            'order' => $order,
        ]);
    }
}