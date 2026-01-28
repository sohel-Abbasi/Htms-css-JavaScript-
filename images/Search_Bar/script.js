const ul = document.querySelector('ul');
const list = document.querySelectorAll('li');
const searchInput = document.getElementById('searchInput');

searchInput.addEventListener('keyup',function(){
       const searchItem = searchInput.value.toLowerCase();
       const result = [];

       for (let i=0;i<list.length;i++){
        const item = list[i].textContent.toLowerCase();
        if (item.includes(searchItem)){
               result.push(list[i].textContent);
        }
    }
    
    displayResult(result,ul);
});
function displayResult(result,container){
    container.innerHTML = "";
    if (result.length===0){
        container.innerHTML = '<p>No Result Found</p>';
    }
    else{
           const newList = document.createElement('ul');
           result.forEach(item => {
                   const li  = document.createElement('li');
                   li.textContent = item;
                   newList.appendChild(li);
           });
           container.appendChild(newList);
    }
}