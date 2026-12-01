const areatext = document.getElementById("area-text");

 const btnadd = document.getElementById("btn-add");

  const listaTarefas =document.getElementById("lista-tarefas")

 btnadd.addEventListener("click", function(){

   const tarefa = areatext.value

   //Não deixa adicionar tarefas vazias 
  if(tarefa === ""){
    alert("Digite uma tarefa!")
    return;
  }

  //Cria tarefa
  const li = document.createElement("li");
 li.textContent = tarefa;

 //Adicona tarefa na lista
listaTarefas.appendChild(li);
   
 //Criar um botão apagar 

   const btnApagar = document.createElement("button");
  btnApagar.textContent = "Apagar";  

  //Adiciona o botão dentro da tarefa
  li.appendChild(btnApagar);

  //Função para apagar a tarefa
  
  btnApagar.addEventListener("click", function(){
    li.remove();
  })
   //Limpa o campo de texto
   areatext.value =  "";

   //Volta o cursor para o campo
   areatext.focus();
});