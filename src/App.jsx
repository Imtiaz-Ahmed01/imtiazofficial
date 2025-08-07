import { Toaster } from "react-hot-toast";
import Routing from "./router/Routing";

function App() {
  return (
    <>
      <Toaster position="top-right" />
      <Routing />
    </>
  );
}

export default App;
