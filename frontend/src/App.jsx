// React hooks for state management and side effects
import { useState,useEffect,useRef } from 'react'
// Material Design icons for UI elements
import {MdOutlineDone} from "react-icons/md"
import {IoClose} from "react-icons/io5"
import {MdModeEditOutline} from "react-icons/md"
import {FaTrash} from "react-icons/fa6"
// HTTP client for API requests
import axios from "axios"

/**
 * Main Todo List Application Component
 * Provides CRUD operations for managing todo items with a modern UI
 */
const App = () => {
  // State for new todo input field
  const [newTodo,setNewTodo]=useState("")
  // Array of all todo items fetched from backend
  const [todos,setTodos]=useState([])
  // ID of currently editing todo (null when not editing)
  const [editingTodo,setEditingTodo]=useState(null)
  // Text content of todo being edited
  const [editedText,setEditedText]=useState("")
  // Reference to edit input field for focus management
  const inputRef = useRef(null);
  // Reference to main input field for auto-focus on page load
  const mainInputRef = useRef(null);
  /**
   * Fetch all todos from backend on component mount
   * Runs once when component initializes
   */
  useEffect(() => {
    const fetchTodos = async () => {
      try {
        // GET request to retrieve all todos from database
        const response = await axios.get("/api/todo")
        // Update state with fetched todos
        setTodos(response.data)
      } catch (error) {
        console.error("Error fetching todos:", error)
      }
    }

    fetchTodos()
    
    // Auto-focus main input field when page loads/refreshes
    if (mainInputRef.current) {
      mainInputRef.current.focus();
    }
  }, []) // Empty dependency array - runs only on mount
  /**
   * Add new todo item to the list
   * @param {Event} e - Form submit event
   */
  const addTodo=async(e)=>{
    e.preventDefault(); // Prevent form default submission
    // Validate input - reject empty or whitespace-only todos
    if(!newTodo.trim().replace(/\s+/g, ' ')) return;
    try {
      // POST request to create new todo in database
      const response=await axios.post("/api/todo",{text:newTodo})
      // Add new todo to existing list without re-fetching
      setTodos([...todos,response.data])
      // Clear input field after successful creation
      setNewTodo("")
    } catch (error) {
      console.error("Error adding todo:", error)
    }
  }
  /**
   * Enter edit mode for a specific todo item
   * @param {Object} todo - Todo object to edit
   */
  const startEditing=(todo)=>{
    // Set which todo is being edited
    setEditingTodo(todo._id)
    // Pre-populate edit field with current text
    setEditedText(todo.text)
    // Focus and position cursor at end of text after render
    setTimeout(() => {
      if (inputRef.current) {
        const len = inputRef.current.value.length;
        inputRef.current.focus();
        inputRef.current.setSelectionRange(len, len); // Move cursor to the end
      }
    }, 0);
  }
  /**
   * Save edited todo text to database
   * @param {string} id - ID of todo to update
   */
  const saveEdit=async(id)=>{
     // Validate edited text - reject empty or whitespace-only content
     if (!editedText.trim().replace(/\s+/g, ' ')) return;
    try {
      // PATCH request to update todo text in database
      const response= await axios.patch(`/api/todo/${id}`,{text:editedText})
      // Update local state with modified todo
      setTodos(todos.map((todo)=>(todo._id===id ? response.data : todo)))
      // Exit edit mode
      setEditingTodo(null)
    } catch (error) {
      console.error("Error saving edit:", error)
    }
  }
  /**
   * Handle keyboard events in edit mode
   * @param {KeyboardEvent} e - Keyboard event
   * @param {string} id - ID of todo being edited
   */
  const handleKeyDown = (e, id) => {
    // Save edit when Enter key is pressed
    if (e.key === 'Enter') {
      saveEdit(id);
    }
  }
  /**
   * Delete todo item from database and local state
   * @param {string} id - ID of todo to delete
   */
  const deleteTodo = async(id)=>{
    try {
      // DELETE request to remove todo from database
      await axios.delete(`/api/todo/${id}`)
      // Remove todo from local state
      setTodos(todos.filter((todo)=>todo._id!==id))
    } catch (error) {
      console.error("Error deleting todo:", error)
    }
  }
  /**
   * Toggle completion status of todo item
   * @param {string} id - ID of todo to toggle
   */
  const toggleTodo = async(id)=>{
    try {
      // Find todo in current state
      const todo=todos.find((todo)=>todo._id===id)
      // PATCH request to toggle completed status in database
      const response=await axios.patch(`/api/todo/${id}`,{completed:!todo.completed})
      // Update local state with toggled todo
      setTodos(todos.map((todo)=>todo._id===id? response.data:todo))
    } catch (error) {
      console.error("Error toggling todo:", error)
    }
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from gray-50 to-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-8">
        <h1 className="text-4xl font bold mb-8 text-gray-800 text-center">Task Manager</h1>
        <form onSubmit={addTodo} className='flex items-center gap-2 shadow-sm border border-gray-200 p-2 rounded-lg ' >
          <input ref={mainInputRef} className='px-3 flex-1 text-l outline-none text-gray-700 py-2' type="text" value={newTodo} onChange={(e)=>
          setNewTodo(e.target.value)} placeholder='Type Something...?' required />
          <button type="submit" className="bg-black hover:bg-gray-700 text-white rounded-md font-medium text-4xl px-4
          pb-2 cursor-pointer">+</button>
        </form>
        <div className='mt-4 max-h-70 overflow-y-auto'>{
          todos.length > 0 && (
            <div className='flex flex-col gap-4'>
              {
                todos.map((todo)=>(
                  <div key={todo._id}>{editingTodo===todo._id?(
                    <div className='flex items-center gap-x-3'>
                      <input type="text" ref={inputRef} value={editedText} className="px-3 py-1 flex-1 border border-gray-200 
                      outline-none focus:ring-2 focus:ring-blue-300 rounded text-gray-500 shadow-inner" 
                      onChange={(e)=>setEditedText(e.target.value)} onKeyDown={(e) => handleKeyDown(e, todo._id)}/>
                    <div className='flex gap-x-2 '>
                      <button onClick={()=>saveEdit(todo._id)} className='px-4 py-2 bg-green-500 text-white rounded-lg 
                      hover:bg-green-600 cursor-pointer'><MdOutlineDone/></button>
                      <button className='px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 cursor-pointer' 
                      onClick={()=>setEditingTodo(null)}><IoClose/></button>
                    </div>
                    </div>
                  ):(
                    <div >
                      <div className='flex items-center justify-between'>
                        <div className='flex items-center gap-x-4 overflow-hidden'>
                          <button onClick={()=>toggleTodo(todo._id)} className={`flex-shrink-0 h-6 w-6 border rounded-full flex items-center justify-center 
                            ${todo.completed ? "bg-green-500 border-green-500":"border-gray-300 hover:border-blue-400"}`}>
                              {todo.completed && <MdOutlineDone/>}</button>
                          <span className={` ${todo.completed ? "line-through text-gray-500":"text-gray-800 font-medium truncate"}`}>{todo.text}</span>
                        </div>
                        <div className='flex gap-x-2'>
                          <button onClick={()=>startEditing(todo)} className='p-2 rounded-lg text-blue-500 
                          hover:text-blue-700 cursor-pointer hover:bg-blue-50 duration-200'><MdModeEditOutline/></button>
                          <button onClick={()=>deleteTodo(todo._id)} className='p-2 rounded-lg text-red-500 hover:text-red-700 cursor-pointer 
                          hover:bg-red-50 duration-200'><FaTrash/></button>
                        </div>
                      </div>
                    </div>
                  )}</div>
                ))
              }
            </div>
          )
        }</div>
      </div>
    </div>
  )
}

export default App