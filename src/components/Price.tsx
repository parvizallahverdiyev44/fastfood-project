"use client";
import { it } from 'node:test';
import React, { useEffect, useState } from 'react'

type Props = {
    price: number;
    id: number;
    options?: { title: string; additionalPrice: number }[]
}

function Price({ price, id, options }: Props) {
    const [total, setTotal] = useState(price);
    const [quantity, setQuantity] = useState(1);
    const [selected, setSelected] = useState(0);

    useEffect(() => {
        setTotal(
            quantity * (options ? price + options[selected].additionalPrice : price)
        );
    }, [quantity, selected, options, price]);
    return (
        <div>
            <h2 className="text-2xl font-bold">${total.toFixed(2)}</h2>
            <div className='flex gap-4'>
                {options?.map((item, index) => (
                    <button onClick={() => setSelected(index)} style={{ background: selected === index ? "rgb(248 113 113)" : "white", color: selected === index ? "white" : "red", }} className='min-w-[6rem] p-2 ring-1 ring-red-400 rounded-md' key={item.title}>{item.title}</button>
                ))}
            </div>
            {/* QUANTITY AND ADD BUTTON CONTAINER */}
            <div className='flex justify-between items-center mt-6'>
                <div className='flex justify-between w-full p-3 ring-1 ring-red-500'>
                    <span>Quantity</span>
                    <div className='flex gap-4 items-center'>
                        <button onClick={() => setQuantity(prev => prev > 1 ? prev - 1 : 1)}>{"<"}</button>
                        <span>{quantity}</span>
                        <button onClick={() => setQuantity(prev => prev < 9 ? prev + 1 : 1)}>{">"}</button>
                    </div>
                </div>
                <button className="uppercase w-56 bg-red-500 text-white p-3 ring-1 ring-red-500">
                    Add to Cart
                </button>
            </div>
        </div>
    )
}

export default Price