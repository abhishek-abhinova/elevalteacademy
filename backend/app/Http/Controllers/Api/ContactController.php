<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreContactRequest;
use App\Models\Contact;
use Illuminate\Http\JsonResponse;

class ContactController extends Controller
{
    /** POST /api/contact */
    public function store(StoreContactRequest $request): JsonResponse
    {
        $contact = Contact::create($request->validated() + [
            'status' => 'new',
            'ip_address' => $request->ip(),
        ]);

        return response()->json([
            'message' => "Thank you! We'll contact you within 24 hours.",
            'data' => ['id' => $contact->id],
        ], 201);
    }
}
