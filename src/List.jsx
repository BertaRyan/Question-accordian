import Question from './question'

const List = ({data, toggleQuestion, activeId}) => {
    
  return (
      <main>
          <h1>Questions</h1>
          <div className="question-list-container">
              {data.map(item => <Question key={item.id} item={item} toggleQuestion={toggleQuestion} activeId={activeId} />)}
          </div>
      </main>
  )
}

export default List