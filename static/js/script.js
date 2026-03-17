document.addEventListener('DOMContentLoaded', () => {
    const postsContainer = document.getElementById('posts-container');
    const pluginsContainer = document.getElementById('plugins-container');
    const generatePageButton = document.getElementById('generate-page-button');

    // Function to fetch and display posts
    async function fetchPosts() {
        try {
            const response = await fetch('/api/posts');
            const posts = await response.json();
            postsContainer.innerHTML = ''; // Clear existing content
            posts.forEach(post => {
                const postCard = document.createElement('div');
                postCard.className = 'post-card';
                postCard.innerHTML = `
                    <h4>${post.title}</h4>
                    <p>${post.content}</p>
                `;
                postsContainer.appendChild(postCard);
            });
        } catch (error) {
            console.error('Error fetching posts:', error);
            postsContainer.innerHTML = '<p>Error loading posts.</p>';
        }
    }

    // Function to fetch and display plugin options
    async function fetchPluginOptions() {
        try {
            const response = await fetch('/api/plugins');
            const plugins = await response.json();
            pluginsContainer.innerHTML = ''; // Clear existing content
            plugins.forEach(plugin => {
                const pluginCard = document.createElement('div');
                pluginCard.className = 'plugin-card';
                pluginCard.innerHTML = `
                    <h4>${plugin.name}</h4>
                    <p>${plugin.description}</p>
                    <label>
                        <input type="checkbox" value="${plugin.id}"> Select
                    </label>
                `;
                pluginsContainer.appendChild(pluginCard);
            });
        } catch (error) {
            console.error('Error fetching plugin options:', error);
            pluginsContainer.innerHTML = '<p>Error loading plugin options.</p>';
        }
    }

    // Function to handle page generation
    generatePageButton.addEventListener('click', async () => {
        const selectedPlugins = Array.from(document.querySelectorAll('#plugins-container input[type="checkbox"]:checked'))
            .map(checkbox => checkbox.value);

        try {
            const response = await fetch('/api/generate-page', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ plugins: selectedPlugins, pageTitle: "New Generated Page" }),
            });
            const result = await response.json();
            alert(result.message);
        } catch (error) {
            console.error('Error generating page:', error);
            alert('Error generating page.');
        }
    });

    // Initial data load
    fetchPosts();
    fetchPluginOptions();
});
