export const Search = ({searchTerm, setSearchTerm})=>{
  return(<input type="search" autoFocus
  placeholder="create react app"
  className=" w-full"
  onChange={(e)=>{setSearchTerm(e.target.value)}} 
    value={searchTerm} required/>)
}

export const Selector = ({categories, currentCategory, setCurrentCategory})=>{
  return(<>
    <div>
      {currentCategory || 'None'}
    </div>
      {Array.isArray(categories) ? (
        <div id="boo" className="absolute top-full bg-surface w-99/100">{categories.map(eachCategory=>(
          <button className="block hover:bg-muted text-left w-full" 
          value={eachCategory} 
          onClick={() => {setCurrentCategory(eachCategory)}}>
          {eachCategory}
          </button>))}</div>
      ): (<button>{categories}</button>)}
    </>)
}

export const ActionButton = ({setModalType, type})=>{
  return(
    <button className="py-4 px-6 font-extrabold text-3xl border fixed bg-primary rounded-full right-5 bottom-5" 
    onClick={() => {
      setModalType(type)
    }}> + </button>
  )}