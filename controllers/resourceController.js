// In-memory data store
let resources = [
    { id: 1, title: 'Learn REST APIs', description: 'Understand HTTP methods and status codes', status: 'Completed' },
    { id: 2, title: 'Build Express Server', description: 'Set up routes and controllers', status: 'In Progress' }
];
let nextId = 3;

// GET all resources
exports.getAllResources = (req, res) => {
    res.status(200).json(resources);
};

// GET single resource by ID
exports.getResourceById = (req, res) => {
    const id = parseInt(req.params.id);
    const resource = resources.find(r => r.id === id);

    if (!resource) {
        return res.status(404).json({ error: 'Resource not found' });
    }
    res.status(200).json(resource);
};

// POST create a new resource
exports.createResource = (req, res) => {
    const { title, description, status } = req.body;

    if (!title || !description) {
        return res.status(400).json({ error: 'Title and description are required' });
    }

    const newResource = {
        id: nextId++,
        title,
        description,
        status: status || 'Pending'
    };

    resources.push(newResource);
    res.status(201).json(newResource);
};

// PUT update an existing resource
exports.updateResource = (req, res) => {
    const id = parseInt(req.params.id);
    const resource = resources.find(r => r.id === id);

    if (!resource) {
        return res.status(404).json({ error: 'Resource not found' });
    }

    const { title, description, status } = req.body;
    if (title !== undefined) resource.title = title;
    if (description !== undefined) resource.description = description;
    if (status !== undefined) resource.status = status;

    res.status(200).json(resource);
};

// DELETE remove a resource
exports.deleteResource = (req, res) => {
    const id = parseInt(req.params.id);
    const index = resources.findIndex(r => r.id === id);

    if (index === -1) {
        return res.status(404).json({ error: 'Resource not found' });
    }

    const deleted = resources.splice(index, 1);
    res.status(200).json({ message: 'Resource deleted successfully', deleted: deleted[0] });
};
