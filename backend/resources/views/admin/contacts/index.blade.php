@extends('admin.layout')

@section('title', 'Enquiries')
@section('heading', 'Contact Enquiries')
@section('subheading', 'Every submission from the website contact form')

@section('actions')
    <a href="{{ route('admin.contacts.export') }}" class="btn btn-ghost">Export CSV</a>
@endsection

@section('content')
    <div class="toolbar">
        @php($status = request('status'))
        <a href="{{ route('admin.contacts.index') }}" class="chip {{ $status ? '' : 'active' }}">All ({{ $counts['all'] }})</a>
        <a href="{{ route('admin.contacts.index', ['status' => 'new']) }}" class="chip {{ $status === 'new' ? 'active' : '' }}">New ({{ $counts['new'] }})</a>
        <a href="{{ route('admin.contacts.index', ['status' => 'contacted']) }}" class="chip {{ $status === 'contacted' ? 'active' : '' }}">Contacted ({{ $counts['contacted'] }})</a>
        <a href="{{ route('admin.contacts.index', ['status' => 'closed']) }}" class="chip {{ $status === 'closed' ? 'active' : '' }}">Closed ({{ $counts['closed'] }})</a>

        <form method="GET" action="{{ route('admin.contacts.index') }}" style="margin-left:auto;">
            @if ($status)<input type="hidden" name="status" value="{{ $status }}">@endif
            <input class="input" type="search" name="q" value="{{ request('q') }}" placeholder="Search name, email, phone…">
            <button class="btn btn-ghost" type="submit">Search</button>
        </form>
    </div>

    <div class="card">
        @if ($contacts->isEmpty())
            <div class="empty">
                <h3>No enquiries here</h3>
                <p class="mb-0">Form submissions from the website will show up in this inbox.</p>
            </div>
        @else
            <div class="table-wrap">
                <table>
                    <thead>
                    <tr>
                        <th>Name</th><th>Contact</th><th>Course</th>
                        <th>Received</th><th>Status</th><th style="text-align:right;">Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    @foreach ($contacts as $contact)
                        <tr>
                            <td>
                                <a href="{{ route('admin.contacts.show', $contact) }}" class="cell-title">{{ $contact->name }}</a>
                                @if ($contact->message)
                                    <div class="cell-sub">{{ Str::limit($contact->message, 48) }}</div>
                                @endif
                            </td>
                            <td>
                                <div class="cell-sub"><a href="mailto:{{ $contact->email }}">{{ $contact->email }}</a></div>
                                <div class="cell-sub"><a href="tel:{{ $contact->phone }}">{{ $contact->phone }}</a></div>
                            </td>
                            <td class="cell-sub">{{ $contact->course ?: '—' }}</td>
                            <td class="cell-sub" title="{{ $contact->created_at }}">{{ $contact->created_at->format('M j, Y g:i A') }}</td>
                            <td>
                                <span class="badge {{ ['new' => 'badge-amber', 'contacted' => 'badge-blue', 'closed' => 'badge-green'][$contact->status] ?? 'badge-slate' }}">
                                    {{ ucfirst($contact->status) }}
                                </span>
                            </td>
                            <td>
                                <div class="row-actions">
                                    <a href="{{ route('admin.contacts.show', $contact) }}" class="btn btn-ghost btn-sm">Open</a>
                                    <form method="POST" action="{{ route('admin.contacts.destroy', $contact) }}"
                                          onsubmit="return confirm('Delete this enquiry from {{ $contact->name }}?');">
                                        @csrf @method('DELETE')
                                        <button type="submit" class="btn btn-danger btn-sm">Delete</button>
                                    </form>
                                </div>
                            </td>
                        </tr>
                    @endforeach
                    </tbody>
                </table>
            </div>
        @endif
    </div>

    <div class="pagination">{{ $contacts->links() }}</div>
@endsection
