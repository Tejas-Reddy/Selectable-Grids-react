import React from 'react'
import { useCallback } from 'react';
import { useState } from 'react'
import './selectable-grid.css'

export default function SelectableGrid({ rows = 10, columns = 10 }) {

    const [isMouseDown, setIsMouseDown] = useState(false);
    const [selectedBox, setSelectedBox] = useState([])

    const handleMouseUp = () => {
        setIsMouseDown(false)
    }
    
    const handleMouseDown = (boxNumber) => {
        setIsMouseDown(true);
        setSelectedBox([boxNumber])
    }
    
    const handleMouseEnter = useCallback((boxNumber) => {
        if(isMouseDown) {
            const startBox = selectedBox[0];
            const endBox = boxNumber

            const startRow = Math.floor((startBox - 1) / columns)
            const startColumn = (startBox - 1) % columns

            const endRow = Math.floor((endBox - 1) / columns)
            const endColumn = (endBox - 1) % columns

            const minRow = Math.min(startRow, endRow)
            const maxRow = Math.max(startRow, endRow)

            const minColumn = Math.min(startColumn, endColumn)
            const maxColumn = Math.max(startColumn, endColumn)

            const selected = [];
            for (let row = minRow; row <= maxRow; row++) {
                for (let col = minColumn; col <= maxColumn; col++) {
                    selected.push(row * columns + col + 1)
                }
            }

            setSelectedBox(selected);
        }
    },[isMouseDown])

    return (
        <div className='grid' style={{ "--rows": rows, "--columns": columns }} onMouseUp={handleMouseUp}>
            {[...Array(rows * columns).keys()].map((_, i) => {
                return <div key={i} className={`box ${selectedBox.includes(i + 1) ? 'selected' : ''}`} onMouseDown={() => handleMouseDown(i + 1)}
                    onMouseEnter={() => handleMouseEnter(i + 1)}
                >{i + 1}</div>
            })}
        </div>
    )
}
