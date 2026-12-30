import { useState } from 'react';

export default function MyButton() {
    const [count, setCount] = useState(0);

    return (
        <button
            onClick={() => setCount(count + 1)}
            className="bg-blue-600 hover:bg-blue-800 text-white font-bold py-2 px-6 rounded-lg shadow-md transition duration-300"
        >
            Likes: {count}
        </button>
    );
}