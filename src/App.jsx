import './App.css';
import DataGrid from './components/DataGrid.jsx';

function App() {
    // sample data for our grid
    const people = [
        { name: "Alice", age: 30, city: "Lahore" },
        { name: "Bob", age: 25, city: "Karachi" },
        { name: "Carol", age: 35, city: "Islamabad" },
        { name: "David", age: 28, city: "Faisalabad" },
        { name: "Eve", age: 42, city: "Rawalpindi" },
    ];

    // column configuration for our grid
    const columns = [
        { key: "name", header: "Name", sortable: true },
        {
            key: "age",
            header: "Age",
            sortable: true,
            render: (value) => value ? `${value} years` : '—', // Handle potential missing age
        },
        {
            key: "city",
            header: "City",
            sortable: false,
            render: (value) => value ? value.toUpperCase() : '—', // Handle potential missing city
        },
    ];

    const handleRowClick = (row) => {
        // Alert message
        alert(`You clicked on ${row.name}, who is ${row.age} years old and lives in ${row.city}.`);
        console.log("Clicked Row Data:", row);
    };

    return (
        <div className="App">
            <h1>Dynamic Data Grid</h1>
            <DataGrid
                data={people}
                columns={columns}
                onRowClick={handleRowClick}
            />
        </div>
    );
}

export default App;
