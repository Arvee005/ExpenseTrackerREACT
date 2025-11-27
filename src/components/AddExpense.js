import React, { useState } from 'react';

function AddExpense({ addExpense }) {
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!desc || !amount) return alert('Enter description and amount!');
    addExpense({
      id: Date.now(),
      desc,
      amount: parseFloat(amount),
      category
    });
    setDesc('');
    setAmount('');
  };

  return (
    <form onSubmit={handleSubmit} className="add-expense">
      <input placeholder="Description" value={desc} onChange={e => setDesc(e.target.value)} />
      <input placeholder="Amount" type="number" value={amount} onChange={e => setAmount(e.target.value)} />
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option>Food</option>
        <option>Transport</option>
        <option>Shopping</option>
        <option>Other</option>
      </select>
      <button type="submit">Add</button>
    </form>
  );
}

export default AddExpense;
