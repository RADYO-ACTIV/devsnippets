import {useState, useMemo} from 'react'
import {ActionButton} from '@components/Elements.jsx'
import Header from '@components/Header.jsx'
import Mode from '@components/SnippetCard.jsx'
import AddSnippet from '@components/AddSnippet.jsx'
import initialSnippets from '@/assets/snippets.json'

const CATEGORIES = ['All', 'My Snippets', 'Bookmarks']
const MODAL_TYPES = ['addSnippet', 'snippetModal']

function App(){
  const [content, setContent] = useState(initialSnippets)
  const [category, setCategory] = useState(CATEGORIES[0])
  const [searchTerm, setSearchTerm] = useState('')
  const [modalType, setModalType]=useState(null)
  const [modalContent, setModalContent] = useState(null)
  
  const visible = useMemo(() => {
  const q = searchTerm.trim().toLowerCase()
  return content
    .filter(s =>
      category === 'My Snippets' ? s.OwnedByMe :
      category === 'Bookmarks'   ? s.Bookmarked : true)
    .filter(s => !q ||
      s.Title?.toLowerCase().includes(q) ||
      s.Content?.toLowerCase().includes(q))
  }, [content, category, searchTerm])

  return(<>
    <Header categories={CATEGORIES}
    currentCategory={category}
    setCurrentCategory={setCategory}
    searchTerm={searchTerm}
    setSearchTerm={setSearchTerm}/>
    {searchTerm && <h2>Showing {visible.length} results for {searchTerm}</h2>}
    
    {modalType &&(<div className="fixed inset-0 p-4 pt-16 bg-black/60 z-20 overflow-y-auto"
    onClick={(e) => {if (e.target === e.currentTarget) setModalType(null)}}>
    <button className="text-xl absolute right-4 top-4 p-2 rounded bg-surface" 
    onClick={() => {setModalType(null)}}>close</button>
    {modalType == MODAL_TYPES[0]?(<AddSnippet/>): modalType == MODAL_TYPES[1]?(
      <Mode choice={MODAL_TYPES[1]}
      content={modalContent}/>):null}</div>)}
    
    <ActionButton setModalType={setModalType}
    type={MODAL_TYPES[0]}/>
    
    <main className="px-3">
    <ul className="flex flex-wrap gap-3">
    {visible.map(eachOne=>(
      <li key={eachOne.Title} className="bg-surface max-w-full grow shrink w-[min(100%,40rem)] rounded-2xl p-2" onClick={() => {setModalContent(eachOne) 
        setModalType(MODAL_TYPES[1])}}>
      <Mode choice='card'
      content={(eachOne)}/>
      </li>))}
    </ul>
      
    </main>
  </>)}

export default App