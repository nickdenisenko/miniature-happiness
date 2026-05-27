import { useState, useEffect } from 'react'
import './FruitSearch.css'

type Item = {
    id: number
    name: string
}

function FruitSearch({ items }: { items: Item[] }) {
    const [inputValue, setInputValue] = useState('')
    const [searchTerm, setSearchTerm] = useState('')

    useEffect(() => {
        const timer = setTimeout(() => {
            setSearchTerm(inputValue.toLowerCase())
        }, 400)

        return () => clearTimeout(timer)
    }, [inputValue])

    const sorted = [...items].sort((a, b) => a.name.localeCompare(b.name))
    const filteredItems = searchTerm
        ? sorted.filter(item => item.name.toLowerCase().includes(searchTerm))
        : sorted.slice(0, 10)

    return (
        <div className="container">
            <input
                className="input"
                type="text"
                value={inputValue}
                placeholder="Search fruits..."
                onChange={(e) => setInputValue(e.target.value)}
            />
            <ul className="list">
                {filteredItems.length > 0
                    ? filteredItems.map((item) => (
                        <li key={item.id} className="item">{item.name}</li>
                    ))
                    : <li className="empty">No fruits found</li>
                }
            </ul>
        </div>
    )
}

export default FruitSearch