import { useState, useEffect } from 'react'
import './App.css'
import blogService from './services/blogs'

function App() {
  const [blogs, setBlogs] = useState([])
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')
  const [likesCount, setLikesCount] = useState('')
  const [editingBlogId, setEditingBlogId] = useState(null)
  const [updatedTitle, setUpdatedTitle] = useState('')

  useEffect(()=>{
    blogService.getAll().then((allBlogs)=>{
      setBlogs(allBlogs)
    }).catch(error => {
      throw error
    })
  },[])
  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validate likes field
    const likesValue = likesCount.trim() === '' ? 0 : Number(likesCount)
    if (isNaN(likesValue)) {
      alert('Please enter a valid number for likes')
      return
    }
    
    const blogObj = {
      title: title,
      author: author,
      url: url,
      likes: likesValue
    }
    blogService.create(blogObj).then(createdBlog => {
      setBlogs(blogs.concat(createdBlog))
      setTitle('')
      setAuthor('')
      setUrl('')
      setLikesCount('')
    }).catch(error => {
      console.error('Error creating blog:', error)
      alert('Error creating blog. Please try again.')
    })
  }

  const handleUpdate = (id) => {
    if(editingBlogId === id){
      // Save the changes
      const selectedBlog = blogs.find(blog => blog.id === id)
      const editedBlog = {...selectedBlog, title: updatedTitle}    
      blogService.update(id, editedBlog).then(()=>{
        setBlogs(blogs.map(blog => blog.id === id ? editedBlog : blog))
        setEditingBlogId(null)
        setUpdatedTitle('')
      }).catch(error => {
        console.error(error)
        alert('Error updating blog. Please try again.')
      })
    } else {
      // Enter edit mode
      const blogToEdit = blogs.find(blog => blog.id === id)
      setEditingBlogId(id)
      setUpdatedTitle(blogToEdit.title)
    }
  }


  const handleDelete = (id) => {
    blogService.deleted(id)
    .then(() => {
      setBlogs(blogs.filter(blog => blog.id !== id))
    })
    .catch(error => { throw error })
  }



  return (
    <>

      <h1>Bloglist</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor='title' className='labelWidth'>Title: </label>
          <input type="text" name='title' value={title} onChange={(e)=> setTitle(e.target.value) } />
        </div>
        <div>
          <label htmlFor='author' className='labelWidth'>Author: </label>
          <input type="text" name='author' value={author} onChange={(e)=> setAuthor(e.target.value)} />
        </div>
        <div>
          <label htmlFor='url' className='labelWidth'>URL: </label>
          <input type="text" name='url' value={url} onChange={(e)=> setUrl(e.target.value)} />
        </div>
        <div>
          <label htmlFor='likes' className='labelWidth'>Likes: </label>
          <input type="number" name='likes' value={likesCount} onChange={(e)=> setLikesCount(e.target.value)} />
        </div>
              <button className='submitBtn'>
                Add blog
              </button>
        
      </form>
      <ul>
        {
          blogs.map((b) => <li key={b.id}>
            {editingBlogId === b.id ? (
              <input type="text" value={updatedTitle} onChange={(e)=> setUpdatedTitle(e.target.value)} />
            ) : (
              b.title
            )}
            {' '}by {b.author} with {b.likes} likes and the link: {b.url} 
            <button onClick={() => handleDelete(b.id) }>Delete</button> 
            <button onClick={()=> handleUpdate(b.id)}>{editingBlogId === b.id ? 'Save' : 'Edit'}</button>
          </li>)
        }
     
      </ul>
    
    </>
  )
}

export default App
