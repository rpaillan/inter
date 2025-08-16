import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('quo')
  const [filteredPosts, setFilteredPosts] = useState([])

  // Fetch posts from API
  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true)
      setError(null)
      
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts?title_like=${searchTerm}`)
        if (!response.ok) {
          throw new Error('Failed to fetch posts')
        }
        const data = await response.json()
        setPosts(data)
        setFilteredPosts(data)
      } catch (err) {
        setError(err.message)
        setPosts([])
        setFilteredPosts([])
      } finally {
        setLoading(false)
      }
    }

    fetchPosts()
  }, [searchTerm])

  // Filter posts based on search input
  const handleSearch = (e) => {
    const value = e.target.value
    setSearchTerm(value)
  }

  // Filter posts locally for better UX
  const handleLocalSearch = (e) => {
    const value = e.target.value.toLowerCase()
    if (value === '') {
      setFilteredPosts(posts)
    } else {
      const filtered = posts.filter(post => 
        post.title.toLowerCase().includes(value) || 
        post.body.toLowerCase().includes(value)
      )
      setFilteredPosts(filtered)
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Posts Search with useState & useEffect</h1>
        <p>Demonstrating API calls and state management in React</p>
      </header>

      <main className="app-main">
        <div className="search-section">
          <div className="search-group">
            <label htmlFor="api-search">Search via API:</label>
            <input
              id="api-search"
              type="text"
              value={searchTerm}
              onChange={handleSearch}
              placeholder="Enter search term for API call..."
              className="search-input"
            />
            <small>This will trigger a new API call</small>
          </div>

          <div className="search-group">
            <label htmlFor="local-search">Local Search:</label>
            <input
              id="local-search"
              type="text"
              onChange={handleLocalSearch}
              placeholder="Search within loaded posts..."
              className="search-input"
            />
            <small>This filters posts locally without API calls</small>
          </div>
        </div>

        <div className="status-section">
          {loading && <div className="loading">Loading posts...</div>}
          {error && <div className="error">Error: {error}</div>}
          {!loading && !error && (
            <div className="results-info">
              Showing {filteredPosts.length} of {posts.length} posts
            </div>
          )}
        </div>

        <div className="posts-grid">
          {filteredPosts.map(post => (
            <article key={post.id} className="post-card">
              <h3 className="post-title">{post.title}</h3>
              <p className="post-body">{post.body}</p>
              <div className="post-meta">
                <span className="post-user">User ID: {post.userId}</span>
                <span className="post-id">Post ID: {post.id}</span>
              </div>
            </article>
          ))}
        </div>

        {!loading && !error && filteredPosts.length === 0 && (
          <div className="no-results">
            <p>No posts found matching your search criteria.</p>
          </div>
        )}
      </main>
    </div>
  )
}

export default App 