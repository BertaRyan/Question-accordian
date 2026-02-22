import {useState} from 'react'
import questionData from './data'
import List from './List'



const App = () => {
  const [data, setData] = useState(questionData);
  const [activeId, setActiveId] = useState(null)

  const toggleQuestion = (id) => {
   const newActiveId = activeId === id ? null : id
   setActiveId(newActiveId)
   
  }
  
  return <List data={data} toggleQuestion={toggleQuestion} activeId={activeId} />
};
export default App;
