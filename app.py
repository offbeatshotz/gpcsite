from flask import Flask, render_template, jsonify, request

app = Flask(__name__)

# --- Simulated Data (replace with database interaction in a real app) ---
posts_db = [
    {"id": 1, "title": "The Future of Web Development", "content": "Exploring the latest trends in web technologies..."},
    {"id": 2, "title": "Building Scalable APIs with Python", "content": "A deep dive into Flask and FastAPI for backend development."},
    {"id": 3, "title": "Introduction to Headless CMS", "content": "Understanding the benefits of decoupling frontend and backend."},
]

plugins_db = [
    {"id": "seo_plugin", "name": "SEO Optimization", "description": "Enhance your search engine ranking."},
    {"id": "security_suite", "name": "Security Suite Pro", "description": "Protect your site from common threats."},
    {"id": "analytics_tool", "name": "Advanced Analytics", "description": "Track user behavior and site performance."},
    {"id": "contact_form", "name": "Contact Form Builder", "description": "Create custom contact forms easily."},
]

# --- Routes ---

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/posts')
def get_posts():
    return jsonify(posts_db)

@app.route('/api/plugins')
def get_plugins():
    return jsonify(plugins_db)

@app.route('/api/generate-page', methods=['POST'])
def generate_page():
    data = request.json
    selected_plugins = data.get('plugins', [])
    page_title = data.get('pageTitle', 'New Page')

    # In a real WordPress integration, you would use a WordPress API client
    # to create a page and potentially activate plugins based on selected_plugins.
    # For this simulation, we just return a success message.

    print(f"Generating page '{page_title}' with plugins: {selected_plugins}")

    return jsonify({
        "message": f"Page '{page_title}' generated successfully with selected plugins: {", ".join(selected_plugins)}."
    })

if __name__ == '__main__':
    app.run(debug=True)
