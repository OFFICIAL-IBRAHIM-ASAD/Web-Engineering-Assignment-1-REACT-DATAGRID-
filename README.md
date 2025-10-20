<u>**Dynamic React DataGrid Component**</u>

This assignment is an implementation of a dynamic and reusable DataGrid component in React, built as part of the Web Engineering course (Fall 2025). The component can render array of objects, supports sorting, custom cell rendering, and event handling.

**How to Run This Project:**

1. Clone or download the source code.

2. Open a terminal in the project's root directory.

3. Install the necessary dependencies by running:- [npm install]

4. Start the development server by running:-   [npm run dev]

5. Open your web browser and navigate to http://localhost:5173 .

**DataGrid Component API**

The **DataGrid** component is designed to be flexible and is controlled via props.

**Props**

We can control the DataGrid by passing it "props" (properties).

1. _data_: This is the most important prop. It's an array of data, where each object in the array represents a single row in the table.

2. _columns_: This prop is an array of configuration objects that tells the grid how to build itself. Each object defines a column's title, which data to show, and other behaviors.

3. _onRowClick_: You can pass a function to this prop. The DataGrid will run your function whenever a user clicks on a row, sending the data for that specific row back to you.

**ColumnDef Object Structure**

The _columns_ prop is an array of special "column definition" objects. Each object acts as a blueprint for one column in the table.

1. _key_: The link between the column and data. This string must exactly match the property name in data objects. For example, if in data there is { name: 'Alice' }, the key for the name column must be 'name'.

2. _header_: The title text that will be displayed at the top of the column (e.g., "Full Name").

3. _sortable_: A simple true or false value. If set to true, the user will be able to click the header to sort the table by that column.

4. _render_: We can provide a function that tells the grid how to display the data in a custom way. For example, instead of just showing the number 25, we can use a render function to display it as "$25.00".

**Example Usage**:

const myData = [ { name: "Alice", age: 30 }, { name: "Bob", age: 25 } ];

const myColumns = [

{ key: "name", header: "Full Name", sortable: true },
{ key: "age", header: "Age", sortable: true, render: (value) => `${value} years old` }

];

<DataGrid data={myData} columns={myColumns} onRowClick={(row) => alert(row.name)} />


**Implementation Details**

**Sorting Logic**

1. _Sorting_ is managed internally within the DataGrid component using React's useState hook.

2. _State Management_: Two state variables, sortKey and sortDirection, are initialized to track which column is being sorted and in what direction ('asc' or 'desc').

3. _Click Handler_: An onClick event is attached to each sortable table header (<th>). When clicked, the **handleHeaderClick** function updates the state. The logic cycles through ascending, descending, and unsorted states.

4. _Data Rendering_: Before rendering, a shallow copy of the data prop is created and sorted using the current state. This ensures the original data prop is never mutated. The UI automatically re-renders with the sorted data whenever the sort state changes. A visual indicator (▲/▼) is displayed next to the active sort column.

**Event Callbacks**

To communicate user actions back to the parent component, the DataGrid uses a callback pattern.

1. _Prop Passing_: The parent component (App.jsx) defines a function (e.g., handleRowClick) and passes it to the DataGrid via the onRowClick prop.

2. _Event Trigger_: An onClick event listener is placed on each table row (<tr>).

3. _Execution_: When a row is clicked, the DataGrid component calls the function it received in the onRowClick prop, passing the full data object for that specific row and its index as arguments. This allows the parent component to react to events happening inside the child.

**Edge Cases Handled**

The component was built to be robust and handle common edge cases gracefully:

1. **_Empty Data Set_**: If the data prop is an empty array ([]), the component will not render an empty table. Instead, it displays a user-friendly message: "No data to display".

2. **_Missing Data in Rows_**: If an object in the data array is missing a property that a column expects, the component will render a dash ('—') as a fallback instead of crashing or showing a blank space. This provides clear visual feedback that the data is not available.