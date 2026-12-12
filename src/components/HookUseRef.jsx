import { useEffect, useRef, useState } from "react";

const HookUseRef = () => {
    // 1 - useRef básico
    const numberRef = useRef(0);
    const [counterA, setCounterA] = useState(0);
    const [counterB, setCounterB] = useState(0);

    useEffect(() => {
        numberRef.current = numberRef.current + 1;
    });

    return (
        <div>
            <h2>useRef</h2>
            {/* 1 - useRef */}
            <p>O componente renderizou: {numberRef.current} vezes.</p>
            <p>Counter 1: {counterA}</p>
            <button onClick={() => setCounterA(counterA + 1)}>Contador A</button>
            <p>Counter 2: {counterB}</p>
            <button onClick={() => setCounterB(counterB + 1)}>Contador B</button>
        </div>
    );
};

export default HookUseRef;