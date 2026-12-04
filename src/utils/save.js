const SNIPPET =   {
    "Title": "",
    "Content": "",
    "Description": "",
    "Language": "",
    "Bookmarked": false,
    "OwnedByMe": true
  }

function processFormData(form) {
  const formData = new FormData(form);
  if(SNIPPET){
  formData.forEach((value, fieldName) => {
  const trimmedValue=String(value).trim();
  SNIPPET[fieldName]=trimmedValue
})}else{alert('couldnt update, parameter does not exist')}
  Object.keys(SNIPPET).forEach(key =>{
    if (SNIPPET[key].length==0) throw new Error(`fill in missing field  ${key} `)})
}

function addToJSON(file){
  
}