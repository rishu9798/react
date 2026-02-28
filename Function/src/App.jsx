

import './App.css'
import FormHandling from './form-Handling/Form.Handling'
import Twoway from './form-Handling/Two.way'
import LocalStorage from './localStorage/Local.storage'
import Notes from './Notes/App'
import ObjectUseState from './UseState.jsx/ObjectUseState'
import UseState from './UseState.jsx/UseState'

import Axiosfetch from './API/Axios.fetch'
import UseEffect from './UseEffect/UseEffect'

function App() {
  // const [count, setCount] = useState(0)

  return(
    <>
    {/* <UseState /> */}
    {/* < ObjectUseState/> */}
    {/* <FormHandling /> */}
    {/* <Twoway /> */}
    {/* <Notes /> */}
    {/* <LocalStorage/> */}
    {/* <Axiosfetch/> */}
    <UseEffect/>
    </>
  )
}

export default App
