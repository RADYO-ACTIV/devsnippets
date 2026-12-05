import {ClipboardIcon, BookmarkIcon} from '@components/IconLibrary'

function Card ({content}){
  return(<>
  <h2 className="font-black">{content?.Title}</h2>
  <p className="text-muted py-2 overflow-hidden">  {content?.Content.slice(0, 80)}...</p>
  <span className="text-muted">Language: {content?.Language}</span>
  </>)}
  
function SnippetModal ({content, setContent}){
  return(<section className="m-auto p-4 border bg-background">
  <div className="flex justify-between items-center">
       <h2 className="text-2xl font-extrabold">{content?.Title}</h2>
       <BookmarkIcon filled={content.Bookmarked} onClick={() => {
         setContent(prev => prev.map(s => s.Title === content.Title ? {...s, Bookmarked: !s.Bookmarked} : s))}}/>
    </div>
  <pre className="bg-surface my-6 p-4 overflow-auto relative">
    <button onClick={()=>{navigator.clipboard.writeText(content?.Content) 
      alert('copied to clipboard')}} className="sticky block mb-2 right-5 border left-0 rounded"><ClipboardIcon/></button>
    {content?.Content}
  </pre>
  <p className="my-4">{content?.Description}</p>
  <span className="font-bold text-lg">Language: {content?.Language}</span>
  </section>)
}

function Mode({choice, content, setContent}){
  const options = {
    'card': Card,
    'snippetModal': SnippetModal,
  }
  const Selected = options[choice]
  if(!Selected) {return null}
  return(<Selected content={content} setContent={setContent}/>)
}

export default Mode