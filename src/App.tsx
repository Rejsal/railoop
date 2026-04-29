import { Leva } from "leva";
import Experience from "./components/Experience";
import { Loader } from "@react-three/drei";

function App() {
  return (
    <>
      <Leva hidden={true} collapsed theme={{ sizes: { rootWidth: "350px" } }} />
      <Loader />
      <Experience />
    </>
  );
}

export default App;
