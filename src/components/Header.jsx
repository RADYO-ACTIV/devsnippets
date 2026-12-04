import {useState} from 'react'
import {Search, Selector} from '@components/Elements.jsx'
import {DarkModeIcon, LightModeIcon, SearchIcon, CancelIcon} from '@components/IconLibrary.jsx'

function Header ({categories, currentCategory, setCurrentCategory, searchTerm, setSearchTerm}){
  
  const [showSelector, setshowSelector] = useState(true)
  const [theme, setTheme] = useState(document.documentElement.getAttribute('class'))
  
  return(
    <header className=" py-8 px-4 flex flex-wrap gap-4 justify-between sticky top-0 bg-background">
      <h1 className="w-full text-4xl font-extrabold">DevSnippets</h1>
      
      <section id="carr" className="relative w-7/10 px-1 py-0.5 border">
      {showSelector ? (<Selector
      categories={categories}
      currentCategory={currentCategory}
      setCurrentCategory={setCurrentCategory}/>):(<Search searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}/>)}
      </section>
      <button className="justify-self-end" onClick={() => {setshowSelector((prevState)=>!prevState)
        setSearchTerm('')
      }}>{showSelector && <SearchIcon/> || <CancelIcon/>}</button>
      <button onClick={() => {document.documentElement.classList.toggle("dark")
        setTheme(document.documentElement.getAttribute('class'))}}>
        {theme=='dark' && <LightModeIcon/> || <DarkModeIcon/>}
        </button>
    </header>
)}

export default Header