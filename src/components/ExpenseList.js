import React from 'react';

function ExpenseList({ expenses, deleteExpense }) {
  return (
    <ul className="expense-list">
      {expenses.map(exp => (
        <li key={exp.id}>
          <span>{exp.desc} - ${exp.amount.toFixed(2)} [{exp.category}]</span>
          <button onClick={() => deleteExpense(exp.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}

export default ExpenseList;
