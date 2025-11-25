import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar>
        <Hero greet="Hello Typescript" />
      </Navbar>
    </>
  );
}

export default App;
