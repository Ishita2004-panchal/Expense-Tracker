import React, { useState } from 'react'

function Practice() {
    const [name, setName] = useState("");
    const [amount, setAmount] = useState("");
    const [date, setDate] = useState("");
    const [expense, setExpense] = useState([]);

    const handleAdd = (e) => {

        e.preventDefault();

        const newExpense = {
            id: Date.now(),
            name,
            amount: Number(amount),
            date
        }
        setExpense([...expense, newExpense]);


        setName("");
        setAmount("");
        setDate("");
    }
    return (
        <div className='p-5'>
            <h1>Add new</h1>
            <div>
                <form onSubmit={handleAdd}>
                    <div className='p-3 '>
                        <label>Expense:</label>
                        <input placeholder='add item here' type='text' value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div className='p-3 '>
                        <label>Amount:</label>
                        <input placeholder='add amount here' type='text' value={amount} onChange={(e) => setAmount(e.target.value)} />
                    </div>
                    <div className='p-3 '>
                        <label>Date:</label>
                        <input type='date' value={date} onChange={(e) => setDate(e.target.value)} />
                    </div>
                    <div className='p-3 '>
                        <button className='cursor-pointer'>Add New</button>
                    </div>
                </form>

                <div>
                    <h2>Expense</h2>
                    {expense.length === 0 ? (
                        <p>no expense yet</p>
                    ) : (
                        <div>
                            <table>
                                <thead>
                                    <tr>
                                        <th>Srno</th>
                                        <th>Name</th>
                                        <th>Amount</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {expense.map((item, idx) => {
                                        return (
                                            <tr key={item.id}>
                                                <td>{idx + 1}</td>
                                                <td>{item.name}</td>
                                                <td>{item.amount}</td>
                                                <td>{item.date}</td>
                                            </tr>
                                        )
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

            </div>
        </div>
    )
}

export default Practice