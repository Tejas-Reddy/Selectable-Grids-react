import './App.css'
import SelectableGrid from './components/selectable-grid'

function App() {

  return (
   <div>
     <h1>Selectable Grid</h1>
     <SelectableGrid rows={15} columns={15} />
   </div>
  )
}

export default App
