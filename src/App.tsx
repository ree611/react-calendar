
import './App.css'
import Calendar from './components/Calendar/Calendar';


function App() {
  return (
    <div style={{ padding: 20, background: '#071018', minHeight: '100vh' }}>
      <h1 style={{ color: '#dfeaf2' }}>Calendar previews</h1>

      <div style={{ display: 'flex', gap: 20 }}>
        <Calendar date={new Date(2020, 2, 23)} />
        <Calendar date={new Date(2022, 9, 3)} />
      </div>
    </div>
  );
}

export default App
