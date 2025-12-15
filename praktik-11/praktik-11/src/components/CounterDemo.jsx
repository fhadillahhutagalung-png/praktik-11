import React from 'react';
import useCounter from '../hooks/useCounter';

function CounterDemo() {
    const counter1 = useCounter(0);
    const counter2 = useCounter(10);

    const buttonStyle = {
        padding: '10px 15px',
        margin: '5px',
        fontSize: '16px',
        fontWeight: 'bold',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer'
    };

    const incrementStyle = {
        ...buttonStyle,
        backgroundColor: '#28a745',
        color: 'white'
    };

    const decrementStyle = {
        ...buttonStyle,
        backgroundColor: '#dc3545',
        color: 'white'
    };

    const resetStyle = {
        ...buttonStyle,
        backgroundColor: '#6c757d',
        color: 'white'
    };

    return (
        <div className="counter-demo">
            <div className="counter-group">
                <h3>Counter 1 (Start: 0)</h3>
                <p>Count: {counter1.count}</p>
                <div>
                    <button style={incrementStyle} onClick={counter1.increment}>+</button>
                    <button style={decrementStyle} onClick={counter1.decrement}>-</button>
                    <button style={resetStyle} onClick={counter1.reset}>Reset</button>
                </div>
            </div>

            <div className="counter-group">
                <h3>Counter 2 (Start: 10)</h3>
                <p>Count: {counter2.count}</p>
                <div>
                    <button style={incrementStyle} onClick={counter2.increment}>+</button>
                    <button style={decrementStyle} onClick={counter2.decrement}>-</button>
                    <button style={resetStyle} onClick={counter2.reset}>Reset</button>
                </div>
            </div>

            <p className="demo-note">
                &#9989; Same hook logic, different instances with separate state
            </p>
        </div>
    );
}

export default CounterDemo;