import { useContext } from "react";
import { SomeContext } from "../components/HookUseContext";

const About = () => {
    const { contextValue } = useContext(SomeContext);

    return (
        <>
            <h3>About</h3>
            <p>Valor do contexto: {contextValue}</p>
            <hr />
        </>
    );
};

export default About;