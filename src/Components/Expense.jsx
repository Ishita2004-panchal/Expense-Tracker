import React, { useState, useEffect } from 'react'
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';


function Expense() {
    const [name, setName] = useState("");
    const [amount, setAmount] = useState("");
    const [date, setDate] = useState("");
    const [expense, setExpense] = useState([]);
    const [editId, setEditId] = useState(null);
    const [balance, setBalance] = useState('');
    const [balanceinput, setBalanceInput] = useState("");


    const handleAdd = (e) => {
        e.preventDefault();

        if (!name || !amount || !date) {
            alert("Please fill all the fields!");
            return;
        }

        if (editId !== null) {
            const updateExpenses = expense.map((item) =>
                item.id === editId ?
                    { ...item, name, amount: Number(amount), date }
                    : item
            );
            setExpense(updateExpenses);
            setEditId(null);
        } else {
            const newExpense = {
                id: Date.now(),
                name,
                amount: Number(amount),
                date
            };
            setExpense([...expense, newExpense]);
        }
        setName("");
        setAmount("");
        setDate("");
    };

    const handleDelete = (id) => {
        const remove = expense.filter((item) => item.id !== id);
        setExpense(remove);
    }
    const handleEdit = (item) => {
        setName(item.name);
        setAmount(item.amount);
        setDate(item.date);
        setEditId(item.id);
    }

    const totalExpense = expense.reduce(
        (total, item) => total + item.amount,
        0
    );
    const addBalance = () => {
        if (!balanceinput) {
            alert("Please enter balance");
            return;
        }
        setBalance(Number(balanceinput));
        setBalanceInput("");
    };
    const remainBalance = Number(balance) - totalExpense;

    useEffect(() => {
        const savedExpenses = JSON.parse(localStorage.getItem("expense"));
        const savedBalance = JSON.parse(localStorage.getItem("balance"));

        if (savedExpenses) setExpense(savedExpenses);
        if (savedBalance !== null) setBalance(savedBalance);
    }, [])

    useEffect(() => {
        localStorage.setItem("expense", JSON.stringify(expense));
    }, [expense]);
    useEffect(() => {
        localStorage.setItem("balance", JSON.stringify(balance));
    }, [balance]);

    const chartData = [
        { name: "Expense", value: totalExpense },
        { name: "Remaining Balance", value: remainBalance > 0 ? remainBalance : 0 }
    ];
    const colors = ["#ef4444", "#22c55e"];

    return (
        <div className='px-5'>
            <h1 className='text-center text-4xl font-bold p-4 text-green-600 '>Expense Tracker</h1>
            <div className='py-10'>
                <div className='flex justify-around '>

                    <div className='pb-4'>
                        <h1 className='text-2xl font-bold text '>Balance</h1>
                        <div>
                            <input placeholder='enter balance' type="text" value={balanceinput} onChange={(e) => setBalanceInput(e.target.value)} className='border py-2 px-3 w-70 rounded mt-10' />
                            <button className='m-4 py-2 bg-green-600 px-15 rounded cursor-pointer text-lg' onClick={addBalance}>Add Balance</button>
                        </div>


                        <div>
                            <PieChart width={350} height={300}>
                                <Pie
                                    data={chartData}
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={100}
                                    dataKey="value"
                                    label>
                                    {chartData.map((entry, index) => (
                                        <Cell key={index} fill={colors[index]} />
                                    ))}

                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </div>


                    </div>
                    <form className='bg-gray-700 w-[700px] px-5 py-3  rounded ' onSubmit={handleAdd}>
                        <h1 className='text-2xl font-bold py-4 text-center'>Add New</h1>
                        <div className=''>
                            <div className='py-4 flex'>
                                <label className='text-xl px-3'>Expense:</label>
                                <input name='expense' type="text" placeholder='add name ' className='border py-2 px-3 w-full  rounded' value={name} onChange={(e) => setName(e.target.value)} />
                            </div>
                            <div className='py-4 flex'>
                                <label className='text-xl px-3'>Amount:</label>
                                <input name='amount' type='text' placeholder='add amount' className='border py-2 px-3 w-full rounded' value={amount} onChange={(e) => setAmount(e.target.value)} />
                            </div>
                            <div className='py-4 flex'>
                                <label className='text-xl px-3'>Date:</label>
                                <input name='expense' type="date" placeholder='Add name here' className='border py-2 px-2 w-full rounded' value={date} onChange={(e) => setDate(e.target.value)} />
                            </div>
                        </div>
                        <div className='flex items-center justify-center'>
                            <button className='m-4 py-3 bg-green-600 px-15 rounded cursor-pointer text-lg'>Add Item</button>

                        </div>
                    </form>
                </div>

                <div className='mt-10  px-4 lg:px-10 '>
                    <div className=" ">
                        <h1 className='text-2xl font-bold '>Expense List</h1>

                        {expense.length === 0 ? (
                            <p className='mt-10 text-gray-400'>No expenses added yet.</p>
                        ) : (
                            <div className='overflow-x-auto mt-5'>
                                <table className='w-full'>
                                    <thead className='text-green-600'>
                                        <tr className=''>
                                            <th className='border py-2 px-5 '>Srno.</th>
                                            <th className='border py-2 px-5'>Name</th>
                                            <th className='border py-2 px-5'>Amount</th>
                                            <th className='border py-2 px-5'>Date</th>
                                            <th className='border py-2 px-5'>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {expense.map((item, index) => {
                                            return (
                                                <tr key={item.id} >
                                                    <td className='border py-2 px-5  text-center'>{index + 1}</td>
                                                    <td className='border py-2 px-5  text-center'>{item.name}</td>
                                                    <td className='border py-2 px-5  text-center'>{item.amount}</td>
                                                    <td className='border py-2 px-5  text-center'>{item.date}</td>
                                                    <td className='border py-2 px-5 text-center'>
                                                        <button
                                                            onClick={() => handleEdit(item)}
                                                            className='bg-gray-500 px-3 py-1 cursor-pointer rounded'
                                                        >Edit</button>
                                                        <button
                                                            onClick={() => handleDelete(item.id)}
                                                            className='bg-red-500 px-3 py-1 mx-2 cursor-pointer rounded'
                                                        >Delete</button>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Expense