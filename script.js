const alunos = []; //vai guardar todos os alunos cadastrados 
const notas = []; //vai guardar as notas de cada aluno

const alunoForm = document.getElementById("alunoForm");
const notaForm = document.getElementById("notaForm");

alunoForm.addEventListener("submit",
    cadastrarAluno
);//espera enviar o formulario do aluno para chamar a funcao do cadastro

notaForm.addEventListener("submit",
    cadastrarNota
);//tbm espera o envio do formulario 

document.getElementById("boletimSelect").addEventListener("change",
    mostrarBoletim
);//espera a mudanca do select do boletim para mostrar o boletim do aluno selecionado

function cadastrarAluno(event) {
    event.preventDefault(); //nao recarrega a pagina

    const nome = document.getElementById("nomeAluno").value;//pega o valor do nome
    const matricula = document.getElementById("matriculaAluno").value;
    const turma = document.getElementById("turmaAluno").value;
 
    const aluno = {//objeto que guarda as informacoes do aluno, pra depois ser adicionado na array de alunos
        nome,
        matricula,
        turma
    };
        
    alunos.push(aluno);//adiciona o aluno como um elemento da array de alunos
    atualizarSelects();
    alunoForm.reset(); //limpa o form apos o cadastro
    // console.log(alunos);
    alert("Aluno cadastrado com sucesso!");//mostra um alerta de sucesso

};

function atualizarSelects() {

    const alunoSelect = document.getElementById("alunoSelect");
    const boletimSelect = document.getElementById("boletimSelect");

    alunoSelect.innerHTML = '<option value="">Selecione um aluno</option>';
    boletimSelect.innerHTML = '<option value="">Selecione um aluno</option>';

    alunos.forEach(aluno => {
        alunoSelect.innerHTML += `<option value="${aluno.matricula}">${aluno.nome}</option>`;//adiciona uma opcao pra cada aluno
        boletimSelect.innerHTML += `<option value="${aluno.matricula}">${aluno.nome}</option>`;

    });
};

function cadastrarNota(event) {
    event.preventDefault();

    const matricula = document.getElementById("alunoSelect").value;//pega o valor da matricula do aluno selecionado
    const disciplina = document.getElementById("disciplinaSelect").value;
    const nota = Number(document.getElementById("notaInput").value); //pra ter certeza que a nota sera um numero
    const bimestre = document.getElementById("bimestreSelect").value;

    const registro = {//objeto que guarda as informacoes da nota, pra depois ser adicionado na array de notas
        matricula,
        disciplina,
        bimestre,
        nota
    };

    notas.push(registro);//adiciona o registro como um elemento da array de notas
    notaForm.reset();
    // console.log(notas);
    alert("Nota cadastrada com sucesso!");//mostra um alerta de sucesso
};

function mostrarBoletim() {
    const matricula = document.getElementById("boletimSelect").value;
    // console.log(matricula);
    const notasAluno = notas.filter(nota => nota.matricula === matricula);//filtra as notas pra pegar somente as do aluno selecionado, ou seja, as que tem a mesma matricula
    const tabela = document.getElementById("tabelaBoletim");
    tabela.innerHTML ="";//limpa a tabela

    // console.log(notasAluno);

    const disciplinas = [];
    notasAluno.forEach(nota => {
        if(!disciplinas.includes(nota.disciplina)){//se a disciplina ainda nao foi adicionada, ai adiciona
            disciplinas.push(nota.disciplina);
        }
    });

    disciplinas.forEach(disciplina => {
        // console.log(disciplina);

        const nota1 = notasAluno.find(nota => nota.disciplina === disciplina && nota.bimestre === "1");
        //nota1 vai ser o que corresponde com disciplina e bimestre1
        const nota2 = notasAluno.find(nota => nota.disciplina === disciplina && nota.bimestre === "2");
        const nota3 = notasAluno.find(nota => nota.disciplina === disciplina && nota.bimestre === "3");
        const nota4 = notasAluno.find(nota => nota.disciplina === disciplina && nota.bimestre === "4");
        
        let valor1 = 0, valor2 = 0, valor3 = 0, valor4 = 0;//nas notas sao inicializadas como 0
        if(nota1){//aqui verifica se nota1 esta definido ou se é undefined
            valor1 = nota1.nota; //se a nota 1 existe, entao valor 1 recebe a nota, senao continua 0
        } 
        if(nota2){
            valor2 = nota2.nota;
        }
        if(nota3) {
            valor3 = nota3.nota;
        }
        if(nota4) {
            valor4 = nota4.nota;
        } 
        
    const media = (valor1*1 + valor2*2 + valor3*3 + valor4*4)/ 10;
    //1° bimestre tem peso 1, 2° tem peso 2, 3° tem peso 3 e 4° tem peso 4
    let situacao = "";
    if(media >= 6){//se a media for maior ou igual a 6, o aluno esta aprovado
        situacao = "Aprovado";
    }else if(media > 3 && media < 6){//se a media for maior que 3 e menor que 6, o aluno esta em recuperacao
        situacao = "Recuperacao";
    }else{//se a media for menor ou igual a 3, o aluno esta reprovado
        situacao = "Reprovado";
    }

    tabela.innerHTML += `
    <tr>
        <td>${disciplina}</td>
        <td>${valor1 || "-"}</td>
        <td>${valor2 || "-"}</td>
        <td>${valor3 || "-"}</td>
        <td>${valor4 || "-"}</td>
        <td>${media}</td>
        <td>${situacao}</td>
    </tr>`;//adiciona uma linha pra cada materia com notas, media e situacao
    });
}