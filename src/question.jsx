import { AiOutlinePlus, AiOutlineMinus } from "react-icons/ai";
import {useState , useRef} from 'react'

const question = ({ item, toggleQuestion, activeId }) => {
    const {id, title, info,} = item
    const [open, setOpen] = useState(false)

  const isActive = activeId === id ? null : id
    const handleOpen = (id) => {
        if(id === isActive){
            setOpen(!open)
        }
    }

    console.log(open, "here")
  return (
    <>
          <div className="question" onClick={() => handleOpen(id)}>
        <div className="title">
            <h4>{title}</h4>
                  <span style={{ padding: '5px', borderRadius: "50%", color: 'white', background: 'lightblue' }}>{open ? <AiOutlineMinus /> : <AiOutlinePlus /> }</span>
        </div>
         <p className={`q-body ${open ? "q-open" : ""}`}>{info}</p>

    </div>
          
      </>
  )
}

export default question