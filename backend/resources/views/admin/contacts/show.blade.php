@extends('admin.layout')

@section('title', 'Enquiry')
@section('heading', $contact->name)
@section('subheading', 'Enquiry #'.$contact->id.' · received '.$contact->created_at->format('M j, Y \a\t g:i A'))

@section('actions')
    <a href="{{ route('admin.contacts.index') }}" class="btn btn-ghost">← Back to inbox</a>
@endsection

@section('content')
    <div class="grid grid-2" style="align-items:start;">
        <div class="card card-pad">
            <h2 style="font-size:15px; margin-bottom:18px;">Details</h2>
            <dl class="dl">
                <dt>Name</dt><dd>{{ $contact->name }}</dd>
                <dt>Email</dt><dd><a href="mailto:{{ $contact->email }}">{{ $contact->email }}</a></dd>
                <dt>Phone</dt><dd><a href="tel:{{ $contact->phone }}">{{ $contact->phone }}</a></dd>
                <dt>Course</dt><dd>{{ $contact->course ?: '—' }}</dd>
                <dt>Message</dt><dd>{{ $contact->message ?: '—' }}</dd>
                <dt>Received</dt><dd>{{ $contact->created_at->format('M j, Y g:i A') }} ({{ $contact->created_at->diffForHumans() }})</dd>
                <dt>IP address</dt><dd class="muted">{{ $contact->ip_address ?: '—' }}</dd>
            </dl>

            <div style="margin-top:22px; display:flex; gap:10px; flex-wrap:wrap;">
                <a href="https://wa.me/{{ preg_replace('/\D/', '', $contact->phone) }}" target="_blank" rel="noopener"
                   class="btn btn-primary">WhatsApp</a>
                <a href="mailto:{{ $contact->email }}?subject=ElevAIte Academy — your enquiry" class="btn btn-ghost">Send email</a>
                <form method="POST" action="{{ route('admin.contacts.destroy', $contact) }}"
                      onsubmit="return confirm('Delete this enquiry?');">
                    @csrf @method('DELETE')
                    <button type="submit" class="btn btn-danger">Delete</button>
                </form>
            </div>
        </div>

        <div class="card card-pad">
            <h2 style="font-size:15px; margin-bottom:18px;">Follow-up</h2>
            <form method="POST" action="{{ route('admin.contacts.update', $contact) }}">
                @csrf @method('PUT')

                <div class="field">
                    <label for="status">Status</label>
                    <select id="status" class="select" name="status">
                        @foreach (\App\Models\Contact::STATUSES as $s)
                            <option value="{{ $s }}" @selected(old('status', $contact->status) === $s)>{{ ucfirst($s) }}</option>
                        @endforeach
                    </select>
                    @error('status') <div class="error">{{ $message }}</div> @enderror
                </div>

                <div class="field">
                    <label for="admin_note">Internal note</label>
                    <textarea id="admin_note" class="textarea" name="admin_note" rows="7"
                              placeholder="Counselor notes, call outcome, next steps…">{{ old('admin_note', $contact->admin_note) }}</textarea>
                    <div class="hint">Only visible to admins.</div>
                    @error('admin_note') <div class="error">{{ $message }}</div> @enderror
                </div>

                <button type="submit" class="btn btn-primary">Save</button>
            </form>
        </div>
    </div>
@endsection
