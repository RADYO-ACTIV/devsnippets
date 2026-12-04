function Card ({content}){
  return(<>
  <h2 className="font-black">{content?.Title}</h2>
  <p className="text-muted py-2 overflow-hidden">  {content?.Content.slice(0, 80)}...</p>
  <span className="text-muted">Language: {content?.Language}</span>
  </>)}
  
function SnippetModal ({content}){
  return(<section className="m-auto bg-background">
  <h2 className="bg-surface">{content?.Title}</h2>
  <code className="bg-surface">{content?.Content}</code>
  <p className="bg-surface">{content?.Description}</p>
  <span className="bg-surface">{content?.Language}</span>
  </section>)
}

function Mode({choice, content}){
  const options = {
    'card': Card,
    'snippetModal': SnippetModal,
  }
  const Selected = options[choice]
  if(!Selected) {return null}
  return(<Selected content={content}/>)
}

export default Mode