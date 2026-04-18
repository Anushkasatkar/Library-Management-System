const API_BASE = 'http://localhost:8000/api';

// ─── BOOKS API ─────────────────────────────────────────────────────────────

export async function fetchBooks() {
  try {
    const response = await fetch(`${API_BASE}/books`);
    if (!response.ok) throw new Error('Failed to fetch books');
    return await response.json();
  } catch (error) {
    console.error('Error fetching books:', error);
    return [];
  }
}

export async function fetchBook(id) {
  try {
    const response = await fetch(`${API_BASE}/books/${id}`);
    if (!response.ok) throw new Error('Failed to fetch book');
    return await response.json();
  } catch (error) {
    console.error('Error fetching book:', error);
    return null;
  }
}

export async function createBook(bookData) {
  try {
    const response = await fetch(`${API_BASE}/books`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookData),
    });
    if (!response.ok) throw new Error('Failed to create book');
    return await response.json();
  } catch (error) {
    console.error('Error creating book:', error);
    throw error;
  }
}

export async function updateBook(id, bookData) {
  try {
    const response = await fetch(`${API_BASE}/books/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookData),
    });
    if (!response.ok) throw new Error('Failed to update book');
    return await response.json();
  } catch (error) {
    console.error('Error updating book:', error);
    throw error;
  }
}

export async function deleteBook(id) {
  try {
    const response = await fetch(`${API_BASE}/books/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete book');
    return await response.json();
  } catch (error) {
    console.error('Error deleting book:', error);
    throw error;
  }
}

// ─── MEMBERS API ───────────────────────────────────────────────────────────

export async function fetchMembers() {
  try {
    const response = await fetch(`${API_BASE}/members`);
    if (!response.ok) throw new Error('Failed to fetch members');
    return await response.json();
  } catch (error) {
    console.error('Error fetching members:', error);
    return [];
  }
}

export async function fetchMember(id) {
  try {
    const response = await fetch(`${API_BASE}/members/${id}`);
    if (!response.ok) throw new Error('Failed to fetch member');
    return await response.json();
  } catch (error) {
    console.error('Error fetching member:', error);
    return null;
  }
}

export async function createMember(memberData) {
  try {
    const response = await fetch(`${API_BASE}/members`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(memberData),
    });
    if (!response.ok) throw new Error('Failed to create member');
    return await response.json();
  } catch (error) {
    console.error('Error creating member:', error);
    throw error;
  }
}

export async function updateMember(id, memberData) {
  try {
    const response = await fetch(`${API_BASE}/members/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(memberData),
    });
    if (!response.ok) throw new Error('Failed to update member');
    return await response.json();
  } catch (error) {
    console.error('Error updating member:', error);
    throw error;
  }
}

export async function deleteMember(id) {
  try {
    const response = await fetch(`${API_BASE}/members/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete member');
    return await response.json();
  } catch (error) {
    console.error('Error deleting member:', error);
    throw error;
  }
}

// ─── RENTALS API ───────────────────────────────────────────────────────────

export async function fetchRentals() {
  try {
    const response = await fetch(`${API_BASE}/rentals`);
    if (!response.ok) throw new Error('Failed to fetch rentals');
    return await response.json();
  } catch (error) {
    console.error('Error fetching rentals:', error);
    return [];
  }
}

// ─── HEALTH CHECK ──────────────────────────────────────────────────────────

export async function checkHealth() {
  try {
    const response = await fetch(`${API_BASE}/health`);
    return response.ok;
  } catch (error) {
    console.error('Server is not available:', error);
    return false;
  }
}
