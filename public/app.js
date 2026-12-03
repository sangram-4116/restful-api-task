const API_URL = '/api/resources';
const resourceForm = document.getElementById('resourceForm');
const resourceList = document.getElementById('resourceList');

// Fetch and display all resources (GET)
async function fetchResources() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Failed to fetch resources');
        const data = await response.json();
        renderResources(data);
    } catch (error) {
        console.error('Error:', error);
    }
}

// Render resources to the DOM
function renderResources(resources) {
    resourceList.innerHTML = '';
    resources.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div>
                <strong>${item.title}</strong> <span class="badge">${item.status}</span>
                <p style="margin: 4px 0 0; color: #4b5563; font-size: 14px;">${item.description}</p>
            </div>
            <div class="actions">
                <button class="btn-toggle" onclick="toggleStatus(${item.id}, '${item.status}')">Toggle Status (PUT)</button>
                <button class="btn-delete" onclick="deleteResource(${item.id})">Delete</button>
            </div>
        `;
        resourceList.appendChild(card);
    });
}

// Create a new resource (POST)
resourceForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const status = document.getElementById('status').value;

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, description, status })
        });

        if (response.ok) {
            resourceForm.reset();
            fetchResources();
        }
    } catch (error) {
        console.error('Error creating resource:', error);
    }
});

// Update resource status (PUT)
async function toggleStatus(id, currentStatus) {
    const nextStatus = currentStatus === 'Completed' ? 'Pending' : 'Completed';
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: nextStatus })
        });

        if (response.ok) fetchResources();
    } catch (error) {
        console.error('Error updating resource:', error);
    }
}

// Delete a resource (DELETE)
async function deleteResource(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) fetchResources();
    } catch (error) {
        console.error('Error deleting resource:', error);
    }
}

// Initial load
fetchResources();
