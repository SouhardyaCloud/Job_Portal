// Using Arbeitnow API (Free, no API key required)
const API_URL = 'https://www.arbeitnow.com/api/job-boards-api';

// Global state to hold our fetched jobs
let allJobs = [];

// DOM Elements
const jobsContainer = document.getElementById('jobs-container');
const searchInput = document.getElementById('search-input');
const typeFilter = document.getElementById('type-filter');
const loader = document.getElementById('loader');

// ES6: Async/Await & Arrow Function for fetching data
const fetchJobs = async () => {
    try {
        const response = await fetch(API_URL);
        const jsonData = await response.json();
        
        // ES6: Object Destructuring & Renaming 'data' to 'jobs'
        // Arbeitnow stores the job list inside a 'data' property
        const { data: jobs } = jsonData; 
        allJobs = jobs; 
        
        loader.style.display = 'none'; // Hide loader
        renderJobs(allJobs);
    } catch (error) {
        loader.textContent = 'Failed to load jobs. Please try again later.';
        console.error('Error fetching jobs:', error);
    }
};

// ES6: Arrow Function 
const renderJobs = (jobs) => {
    if (jobs.length === 0) {
        jobsContainer.innerHTML = '<p>No jobs found matching your criteria.</p>';
        return;
    }

    // ES6: Array.map() and Template Literals
    const htmlString = jobs.map(job => {
        // ES6: Object Destructuring tailored to Arbeitnow's data structure
        const { title, company_name, job_types, url, location } = job;
        
        // ES6: Ternary operator. Arbeitnow returns job_types as an array, so we join it.
        const jobTypeString = job_types && job_types.length > 0 
            ? job_types.join(', ') 
            : 'Not Specified';

        return `
            <div class="job-card">
                <div>
                    <h3>${title}</h3>
                    <p><strong>${company_name}</strong> - 📍 ${location || 'Remote'}</p> 
                    <div class="job-tags">
                        <span>${jobTypeString}</span>
                    </div>
                </div>
                <a href="${url}" target="_blank" class="apply-btn">Apply Now</a>
            </div>
        `;
    }).join(''); // Turn array of strings into one big string

    jobsContainer.innerHTML = htmlString;
};

// ES6: Arrow Function for filtering logic
const filterJobs = () => {
    const searchTerm = searchInput.value.toLowerCase();
    
    // Format "full_time" (from our HTML) into "full time" so it matches the API's text
    const selectedType = typeFilter.value.toLowerCase().replace('_', ' '); 

    // ES6: Array.filter() and Array.some()
    const filteredJobs = allJobs.filter(job => {
        const matchesSearch = job.title.toLowerCase().includes(searchTerm) || 
                              job.company_name.toLowerCase().includes(searchTerm);
        
        // ES6 Array.some() checks if at least one item in the job_types array matches our dropdown
        const matchesType = selectedType === 'all' || 
                            (job.job_types && job.job_types.some(type => type.toLowerCase().includes(selectedType)));

        return matchesSearch && matchesType;
    });

    renderJobs(filteredJobs);
};

// Event Listeners
searchInput.addEventListener('input', filterJobs);
typeFilter.addEventListener('change', filterJobs);

// Initialize Dashboard
fetchJobs();