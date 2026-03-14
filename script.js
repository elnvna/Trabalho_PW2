let disciplinas = JSON.parse(localStorage.getItem("disciplinas")) || [];

const form = document.querySelector("#disciplinaForm");
const lista = document.querySelector("#listaDisciplinas");

function salvar(){
localStorage.setItem("disciplinas", JSON.stringify(disciplinas));
}

function renderizar(){

lista.innerHTML="";

if(disciplinas.length === 0){
lista.innerHTML="<p>Nenhuma disciplina cadastrada.</p>";
return;
}

disciplinas.forEach((disciplina,index)=>{

const progresso = (disciplina.horas / disciplina.carga) * 100;

const div = document.createElement("div");
div.classList.add("disciplina");

div.innerHTML = `
<h3>${disciplina.nome}</h3>

<p><strong>Professor:</strong> ${disciplina.professor}</p>

<p><strong>Área:</strong> ${disciplina.area}</p>

<p><strong>Carga Horária:</strong> ${disciplina.carga}h</p>

<p><strong>Horas Estudadas:</strong> ${disciplina.horas}h</p>

<p><strong>Progresso:</strong> ${progresso.toFixed(1)}%</p>

<div class="progresso">
<div class="barra" style="width:${progresso}%"></div>
</div>

<br>

<button onclick="registrarHoras(${index})">Registrar Horas</button>
<button onclick="editarDisciplina(${index})">Editar</button>
<button onclick="excluirDisciplina(${index})">Excluir</button>
`;

lista.appendChild(div);

});

}

form.addEventListener("submit", function(e){

e.preventDefault();

const nome = document.querySelector("#nome").value.trim();
const professor = document.querySelector("#professor").value.trim();
const carga = parseFloat(document.querySelector("#carga").value);
const area = document.querySelector("#area").value;

if(nome==="" || professor==="" || !carga){
alert("Preencha todos os campos!");
return;
}

const nova = {
nome,
professor,
carga,
area,
horas:0
};

disciplinas.push(nova);

salvar();
renderizar();

form.reset();

});

function registrarHoras(index){

const disciplina = disciplinas[index];

// se já concluiu
if(disciplina.horas >= disciplina.carga){
    alert("Esta disciplina já atingiu 100% da carga horária.");
    return;
}

const horas = parseFloat(prompt("Quantas horas estudou?"));

if(!horas || horas <= 0){
    alert("Digite um valor válido.");
    return;
}

// calcula horas restantes
const horasRestantes = disciplina.carga - disciplina.horas;

// impede ultrapassar
if(horas > horasRestantes){
    alert("Você só pode registrar até " + horasRestantes + " horas para completar a carga.");
    return;
}

// adiciona as horas
disciplina.horas += horas;

salvar();
renderizar();
}

function editarDisciplina(index){

const nome = prompt("Nome:", disciplinas[index].nome);
const professor = prompt("Professor:", disciplinas[index].professor);
const carga = prompt("Carga Horária:", disciplinas[index].carga);
const area = prompt("Área (Exatas, Humanas, Biológicas, Tecnologia):", disciplinas[index].area);

if(nome && professor && carga && area){

disciplinas[index].nome = nome;
disciplinas[index].professor = professor;
disciplinas[index].carga = parseFloat(carga);
disciplinas[index].area = area;

salvar();
renderizar();

}

}

function excluirDisciplina(index){

if(confirm("Excluir disciplina?")){

disciplinas.splice(index,1);

salvar();
renderizar();

}

}

renderizar();