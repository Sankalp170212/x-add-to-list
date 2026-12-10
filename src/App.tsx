import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

interface ListItem {
  id: number
  text: string
}

function App() {
  const [inputValue, setInputValue] = useState('')
  const [items, setItems] = useState<ListItem[]>([])
  const nextIdRef = useRef(1)

  const handleAddItem = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const trimmed = inputValue.trim()
    if (!trimmed) return

    setItems((prev) => [...prev, { id: nextIdRef.current++, text: trimmed }])
    setInputValue('')
  }

  const handleRemoveItem = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <main className="app-container">
      <div className="card">
        <h1 className="title">Add Items to List</h1>

        <form className="input-form" onSubmit={handleAddItem}>
          <input
            type="text"
            name="item"
            className="item-input"
            placeholder="Type something and press Enter"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            aria-label="Add item"
          />
          <button type="submit" className="add-button">
            Add
          </button>
        </form>

        {items.length > 0 && (
          <ul className="item-list">
            {items.map((item) => (
              <li key={item.id} className="item-row">
                <span className="item-text">{item.text}</span>
                <button
                  type="button"
                  className="remove-button"
                  onClick={() => handleRemoveItem(item.id)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  )
}

export default App
