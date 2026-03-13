[span_6](start_span)// Predefined list as per requirement[span_6](end_span)
const activityData = [
    [span_7](start_span){ id: 101, name: "Project Ideation", desc: "Define the problem statement[span_7](end_span).", status: "Pending" },
    [span_8](start_span){ id: 102, name: "UI Wireframing", desc: "Design the high-level UI flow[span_8](end_span).", status: "Pending" },
    { id: 103, name: "HTML Setup", desc: "Create the base semantic structure.", status: "Pending" },
    [span_9](start_span){ id: 104, name: "CSS Styling", desc: "Implement responsive layouts[span_9](end_span).", status: "Pending" }
];

let state = JSON.parse(localStorage.getItem('studentTracker')) || activityData;

function render() {
    const pendingContainer = document.getElementById('pending-tasks');
    const completedContainer = document.getElementById('completed-tasks');
    
    pendingContainer.innerHTML = '';
    completedContainer.innerHTML = '';

    state.forEach(item => {
        const card = document.createElement('div');
        card.className = 'activity-item';
        card.innerHTML = `
            <h3>${item.name}</h3>
            <p>${item.desc}</p>
            ${item.status === 'Pending' ? `<button class="btn-complete" onclick="markDone(${item.id})">Complete</button>` : ''}
        `;

        if (item.status === 'Pending') {
            pendingContainer.appendChild(card);
        } else {
            completedContainer.appendChild(card);
        }
    });

    updateStats();
}

function updateStats() {
    const done = state.filter(s => s.status === 'Completed').length;
    const total = state.length;
    [span_10](start_span)document.getElementById('stats-text').innerText = `${done} out of ${total} activities completed[span_10](end_span)`;
    document.getElementById('progress-bar').style.width = `${(done / total) * 100}%`;
    localStorage.setItem('studentTracker', JSON.stringify(state));
}

function markDone(id) {
    state = state.map(item => item.id === id ? {...item, status: 'Completed'} : item);
    render();
}

// Initial Call
render();
