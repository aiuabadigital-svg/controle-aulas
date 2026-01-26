let aulasDuplaRestantes = 0;

const sistema = { alunos: [], alunoAtivo: null };

const conteudoPedagogico = [
  // Aula 1
  [
    "Apresentação do veículo",
    "Ajuste correto do banco",
    "Ajuste dos espelhos retrovisores",
    "Conhecimento dos pedais",
    "Conhecimento do painel de instrumentos"
  ],

  // Aula 2
  [
    "Posição correta das mãos no volante",
    "Funcionamento da embreagem",
    "Partida do veículo",
    "Controle do acelerador em ponto morto"
  ],

  // Aula 3
  [
    "Arranque em local plano",
    "Controle da embreagem no ponto de fricção",
    "Troca de marchas em baixa velocidade",
    "Paradas suaves"
  ],

  // Aula 4
  [
    "Controle do volante em linha reta",
    "Coordenação entre embreagem e acelerador",
    "Paradas completas",
    "Uso correto do freio"
  ],

  // Aula 5
  [
    "Curvas à esquerda",
    "Curvas à direita",
    "Uso correto da sinalização (setas)",
    "Observação do entorno"
  ],

  // Aula 6
  [
    "Marcha à ré em linha reta",
    "Uso dos espelhos na marcha à ré",
    "Controle do volante em ré",
    "Paradas em ré"
  ],

  // Aula 7
  [
    "Estacionamento em vaga perpendicular",
    "Entrada em vaga",
    "Saída de vaga",
    "Correção de posicionamento"
  ],

  // Aula 8
  [
    "Estacionamento em vaga paralela (baliza)",
    "Referências visuais da baliza",
    "Controle de embreagem e volante",
    "Finalização correta da manobra"
  ],

  // Aula 9
  [
    "Parada e saída em aclive",
    "Uso correto do freio de mão",
    "Controle do veículo em subida",
    "Evitar tranco e apagamento"
  ],

  // Aula 10
  [
    "Parada e saída em declive",
    "Controle do veículo em descida",
    "Uso adequado do freio",
    "Manutenção da velocidade"
  ],

  // Aula 11
  [
    "Conversões em vias urbanas",
    "Respeito à preferência",
    "Uso correto das setas",
    "Observação de pedestres"
  ],

  // Aula 12
  [
    "Condução em vias de baixo fluxo",
    "Controle de velocidade",
    "Antecipação de situações",
    "Distância de segurança"
  ],

  // Aula 13
  [
    "Condução em vias de médio fluxo",
    "Tomada de decisão",
    "Observação de cruzamentos",
    "Respeito à sinalização"
  ],

  // Aula 14
  [
    "Condução em vias de alto fluxo",
    "Controle emocional",
    "Direção defensiva",
    "Atenção redobrada"
  ],

  // Aula 15
  [
    "Mudança de faixa",
    "Observação dos retrovisores",
    "Uso correto da seta",
    "Retorno seguro à faixa"
  ],

  // Aula 16
  [
    "Ultrapassagem em via permitida",
    "Avaliação de distância e tempo",
    "Execução segura da manobra",
    "Retorno à faixa"
  ],

  // Aula 17
  [
    "Condução em rodovias",
    "Entrada e saída de rodovia",
    "Manutenção de velocidade",
    "Distância de segurança em alta velocidade"
  ],

  // Aula 18
  [
    "Condução noturna",
    "Uso correto dos faróis",
    "Avaliação da visibilidade",
    "Atenção redobrada a pedestres"
  ],

  // Aula 19
  [
    "Condução sob condições adversas (chuva)",
    "Aderência dos pneus",
    "Frenagem segura",
    "Direção defensiva em condições adversas"
  ],

  // Aula 20
  [
    "Revisão geral das manobras",
    "Simulação de exame prático",
    "Correção de falhas",
    "Orientações finais"
  ]
];


const arquivoInput = document.getElementById("arquivoJson");

function cadastrarAluno() {
  const nome = nomeAluno.value.trim();
  if (!nome) return M.toast({ html: "Informe o nome" });

  sistema.alunos.push({
    nome,
    atual: 0,
    aulas: conteudoPedagogico.map(a => ({
      checks: a.map(() => false),
      concluida: false
    }))
  });

  nomeAluno.value = "";
  atualizarLista();
}

function atualizarLista() {
  listaAlunos.innerHTML = `<option disabled selected>Selecione</option>`;
  sistema.alunos.forEach((a, i) => {
    listaAlunos.innerHTML += `<option value="${i}">${a.nome}</option>`;
  });
  M.FormSelect.init(listaAlunos);
}

function selecionarAluno() {
  sistema.alunoAtivo = sistema.alunos[listaAlunos.value];
  atualizarProgresso();
}

function iniciarAula() {
  if (!sistema.alunoAtivo)
    return M.toast({ html: "Selecione um aluno" });

  // Se NÃO estiver em aula dupla em andamento, define agora
  if (aulasDuplaRestantes === 0) {
    const tipo = Number(
      document.querySelector('input[name="tipoAula"]:checked').value
    );
    aulasDuplaRestantes = tipo;
  }

  const idx = sistema.alunoAtivo.atual;
  if (idx >= 20)
    return M.toast({ html: "Todas as aulas concluídas" });

  const aula = sistema.alunoAtivo.aulas[idx];

  conteudo.innerHTML =
    `<h6>Aula ${idx + 1}</h6>` +
    conteudoPedagogico[idx]
      .map((t, i) => `
        <p>
          <label>
            <input type="checkbox"
              ${aula.checks[i] ? "checked" : ""}
              onchange="marcar(${i}, this.checked)">
            <span>${t}</span>
          </label>
        </p>`
      ).join("");
}


function marcar(indice, valor) {
  sistema.alunoAtivo.aulas[sistema.alunoAtivo.atual].checks[indice] = valor;
}


function salvarAulaParcial() {
  const aluno = sistema.alunoAtivo;
  const aula = aluno.aulas[aluno.atual];

  const aulaCompleta = aula.checks.every(c => c === true);

  if (aulaCompleta) {
    aula.concluida = true;
    aluno.atual++;
    aulasDuplaRestantes--;

    M.toast({ html: "Aula concluída com sucesso!" });
  } else {
    M.toast({ html: "Aula salva parcialmente" });
  }

  conteudo.innerHTML = "";
  atualizarProgresso();

  // Se ainda houver aulas da dupla, inicia automaticamente
  if (aulasDuplaRestantes > 0) {
    iniciarAula();
  } else {
    aulasDuplaRestantes = 0;
  }
}



function atualizarProgresso() {
  const c = sistema.alunoAtivo.aulas.filter(a => a.concluida).length;
  const pct = (c / 20) * 100;
  barra.style.width = pct + "%";
  progressoTexto.innerText = `${c}/20 aulas concluídas (${Math.round(pct)}%)`;
}

function salvarAulas() {
  const d = new Date().toISOString().replace(/[:.]/g, "-");
  const blob = new Blob([JSON.stringify(sistema, null, 2)], {
    type: "application/json"
  });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `aulas_${d}.json`;
  a.click();
}

function abrirArquivo() {
  arquivoInput.click();
}

arquivoInput.addEventListener("change", () => {
  const file = arquivoInput.files[0];
  const reader = new FileReader();
  reader.onload = () => {
    Object.assign(sistema, JSON.parse(reader.result));
    atualizarLista();
    M.toast({ html: "Aulas carregadas" });
  };
  reader.readAsText(file);
});
