
import React, { useState } from 'react'

function Cart({ cart, setCart }) {


    function removeItem(i) {
        let updated = cart.filter((x) => x.id != i);
        setCart(updated);
    }

    if (cart.length === 0) {
        return (
            <>
                <style>{`
                    h1 {
                        text-align: center;
                        color: #777;
                        margin-top: 80px;
                        font-family: Arial;
                    }
                `}</style>
                <h1>No products added</h1>
            </>
        );
    }

   let total = cart.reduce(
    (sum, x) => sum + Number(x.price) * x.quantity, 0
);
    function incre(i) {
        setCart(cart.map(x =>
            x.id === i
                ? { ...x, quantity: x.quantity + 1 }
                : x
        ));
    }
    function decre(i) {
        setCart(cart.map(x =>
            x.id === i
                ? { ...x, quantity: Math.max(1, x.quantity - 1) }
                : x
        ));
    }
    return (
        <div>
            <style>{`
                div {
                    font-family: Arial, sans-serif;
                }

                h2 {
                    text-align: center;
                    color: #263b5e;
                    margin: 25px;
                    font-size: 28px;
                }

                table {
                    width: 90%;
                    margin: 20px auto;
                    border-collapse: collapse;
                    background: white;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                }

                th {
                    background-color: #263b5e;
                    color: white;
                    padding: 15px;
                }

                td {
                    padding: 15px;
                    text-align: center;
                    border: 1px solid #ddd;
                    color: #333;
                }

                tbody tr:nth-child(even) {
                    background-color: #f5f7fa;
                }

                tbody tr:hover {
                    background-color: #eaf0f8;
                }

                img {
                    width: 80px;
                    height: 80px;
                    object-fit: contain;
                    border-radius: 8px;
                }

                button {
                    background-color: #e63946;
                    color: white;
                    border: none;
                    padding: 9px 18px;
                    border-radius: 5px;
                    cursor: pointer;
                    transition: 0.3s;
                }

                button:hover {
                    background-color: #b91c2b;
                }
            `}</style>

            <h2>Shopping Cart</h2>

            <table border="1" cellPadding="10" cellSpacing="0">
                <thead>
                    <tr>

                        <th>Image</th>
                        <th>Product Name</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {cart.map((x) => (
                        <>
                            <tr key={x.id}>

                                <td>
                                    <img src={x.image} alt={x.name} width="80" height="80" />
                                </td>
                                <td>{x.name}</td>
                                <td>₹{x.price}</td>
                                <td >
                                    <button onClick={() => incre(x.id)}>+</button>

                                    {x.quantity}

                                    <button onClick={() => decre(x.id)} >-</button>
                                </td>
                                <td>
                                    <button onClick={() => removeItem(x.id)}>
                                        Remove
                                    </button>
                                </td>
                            </tr>
                        </>
                    ))}

                    <tr>
                        <td colSpan={4}>GrandTotal:{total}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}

export default Cart
