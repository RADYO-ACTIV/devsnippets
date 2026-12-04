export default function AddSnippet(){
  return(<form className="text-xl m-auto rounded gap-4 bg-background w-4/5 border p-2"
  onSubmit={(e) => {e.preventDefault()}}>
  <h2 className="font-black text-xl text-center">Add Snippet</h2>
  <label>
  Title
  <input className="bg-surface" type="text" name="Title" required autoFocus/>
  </label>
  
  <label>
  Code
  <textarea className="bg-surface" name="Content" rows="10" required>hello world</textarea>
  </label>
  
  <label>
  Description (optional)
  <textarea className="bg-surface" name="Description">hello world</textarea>
  </label>
  
  <div>
      <label><input type="radio" name="Language" value="C#" required/>C#</label>
      <label><input type="radio" name="Language" value="javascript"/>javascript</label>
      <label><input type="radio" name="Language" value="java"/>java</label>
      <label><input type="radio" name="Language" value="Python"/>python</label>
      <label><input type="radio" name="Language" value="SQL"/>SQL</label>
    </div>
    <button className="m-auto p-3 bg-badge">SUBMIT</button>
  </form>)
}