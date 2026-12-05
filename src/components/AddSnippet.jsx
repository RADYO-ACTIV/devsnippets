import {useState} from 'react'
import {formToSnippet} from '@/utils/save.js'

export default function AddSnippet({onAdd, existing}){
  const [error, setError] = useState(null)
  return(<form className="text-xl rounded gap-4 bg-background w-9/10 m-auto border p-2"
  onSubmit={(e) => {
    e.preventDefault()
    const { snippet, missing, duplicate } = formToSnippet(e.currentTarget)
    if (missing.length) return setError(`Please fill in: ${missing.join(', ')}`)
    if (duplicate) return setError(`Asnippet called ${snippet.Title} exists. use a new name`)
    setError('')
    onAdd(snippet); e.currentTarget.reset()
  }} onReset={()=>setError('')}>
  <h2 className="font-black text-xl text-center">Add Snippet</h2>
  {error && <p className="border text-red-400 rounded p-2 m-2">{error}</p>}
  <label>
  Title <br />
  <input className="p-2 bg-surface w-full" type="text" name="Title" placeholder="HELLO WORLD" required autoFocus/>
  </label>
  
  <label className="block my-4">
  Code <br />
  <textarea className="p-2 bg-surface w-full" name="Content" rows="10" placeholder="print('hello world')" required></textarea>
  </label>
  
  <label>
  Description (optional) <br />
  <textarea className="p-2 bg-surface w-full" name="Description" placeholder="prints 'hello world' on the terminal"></textarea>
  </label>
  
  <div className="flex flex-wrap gap-2 justify-evenly my-6">
      <label><input type="radio" name="Language" value="JavaScript"/>JavaScript</label>
      <label><input type="radio" name="Language" value="Java"/>Java</label>
      <label><input type="radio" name="Language" value="Python"/>Python</label>
      <label><input type="radio" name="Language" value="SQL"/>SQL</label>
    </div>
    <div className="flex justify-evenly">
    <button className="p-3 bg-surface rounded">SUBMIT</button>
    <button className="p-2.5 border rounded" type="reset">CLEAR FORM</button>
    </div>
  </form>)
}