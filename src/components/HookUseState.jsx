import { useState } from "react";

const HookUseState = () => {
    // 1 - useState
    let userName = "Marcos Antonio";

    const [name, setName] = useState("Luiz Fernando");

    const changeNames = () => {
        userName = "João Souza";
        setName("Matheus Battistuta");
        console.log(userName);
        console.log(name);
    };

    return (
        <div>
            {/* 1 - useState */}
            <h2>useState</h2>
            <p>Variável: {userName}</p>
            <p>useState: {name}</p>
            <button onClick={changeNames}>Change!</button>
        </div>
    );
};

export default HookUseState;