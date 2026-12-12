import HookUseEffect from "../components/HookUseEffect";
import HookUseReducer from "../components/HookUseReducer";
import HookUseState from "../components/HookUseState";

const Home = () => {

    return (
        <>
            <HookUseState />
            <HookUseReducer />
            <HookUseEffect />
        </>
    );
};

export default Home;