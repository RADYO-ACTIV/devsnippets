export default function AddSnippet(){
  return(<form className="text-xl rounded gap-4 bg-background w-9/10 m-auto border p-2"
  onSubmit={(e) => {e.preventDefault()}}>
  <h2 className="font-black text-xl text-center">Add Snippet</h2>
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
      <label><input type="radio" name="Language" value="C#" required/>C#</label>
      <label><input type="radio" name="Language" value="Javascript"/>Javascript</label>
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