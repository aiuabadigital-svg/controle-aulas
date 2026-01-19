let dados = { alunos: {} };
let alunoAtual = null;
let aulasHoje = 1;

const aulas = [
  {titulo:"1ª Aula – Conhecimento do Veículo",itens:[
    {titulo:"Orientações iniciais",descricao:"Primeiro contato do aluno com o veículo em ambiente real de rua, focando adaptação, confiança e controle emocional."},
    {titulo:"Orientações de segurança",descricao:"Uso do cinto, execução apenas de manobras autorizadas e parada em local seguro em caso de dúvida."},
    {titulo:"Ajustes do condutor",descricao:"Ajuste correto do banco, volante e retrovisores garantindo conforto e segurança."},
    {titulo:"Conhecimento dos comandos",descricao:"Apresentação dos pedais, câmbio, painel e freio de estacionamento."},
    {titulo:"Ligar e desligar o veículo",descricao:"Procedimento correto de partida e desligamento seguro do motor."},
    {titulo:"Movimentação inicial",descricao:"Arranque em primeira marcha e controle do ponto da embreagem."}
  ]},
  {titulo:"2ª Aula – Controle do Veículo",itens:[
    {titulo:"Revisão de segurança",descricao:"Revisão completa dos ajustes e postura do condutor."},
    {titulo:"Saída segura",descricao:"Observação do entorno e uso correto da seta."},
    {titulo:"Controle da embreagem",descricao:"Evitar trancos e apagões do motor."},
    {titulo:"Trocas de marcha",descricao:"Passagem correta da 1ª para a 2ª marcha."},
    {titulo:"Paradas reais",descricao:"Paradas suaves em esquinas e cruzamentos."}
  ]},
  {titulo:"3ª Aula – Conversões à Direita",itens:[
    {titulo:"Uso da seta",descricao:"Indicar a intenção com antecedência."},
    {titulo:"Redução de velocidade",descricao:"Reduzir antes da conversão."},
    {titulo:"Execução",descricao:"Conversão segura e retomada suave."}
  ]},
  {titulo:"4ª Aula – Conversões à Esquerda",itens:[
    {titulo:"Leitura do cruzamento",descricao:"Identificação da via preferencial."},
    {titulo:"Parada obrigatória",descricao:"Parada total em PARE."},
    {titulo:"Execução",descricao:"Conversão observando o fluxo contrário."}
  ]},
  {titulo:"5ª Aula – Controle de Velocidade",itens:[
    {titulo:"3ª marcha",descricao:"Introdução da terceira marcha."},
    {titulo:"Velocidade adequada",descricao:"Adequação conforme a via."},
    {titulo:"Reduções",descricao:"Reduções progressivas de marcha."}
  ]},
  {titulo:"6ª Aula – Semáforos",itens:[
    {titulo:"Aproximação",descricao:"Antecipação da parada."},
    {titulo:"Parada correta",descricao:"Antes da faixa."},
    {titulo:"Arranque",descricao:"Saída suave no verde."}
  ]},
  {titulo:"7ª Aula – Fluxo Urbano",itens:[
    {titulo:"Leitura",descricao:"Observação do trânsito."},
    {titulo:"Faixa",descricao:"Manutenção da faixa."},
    {titulo:"Controle emocional",descricao:"Calma e segurança."}
  ]},
  {titulo:"8ª Aula – Mudança de Faixa",itens:[
    {titulo:"Retrovisores",descricao:"Observação completa."},
    {titulo:"Seta",descricao:"Uso antecipado."},
    {titulo:"Execução",descricao:"Mudança segura."}
  ]},
  {titulo:"9ª Aula – Reduções",itens:[
    {titulo:"Antecipação",descricao:"Antecipar situações."},
    {titulo:"Redução correta",descricao:"Uso de freio e marcha."}
  ]},
  {titulo:"10ª Aula – Marcha à Ré",itens:[
    {titulo:"Retrovisores",descricao:"Uso correto."},
    {titulo:"Ré reta",descricao:"Controle do veículo."}
  ]},
  {titulo:"11ª Aula – Baliza Simples",itens:[
    {titulo:"Posicionamento",descricao:"Posição inicial correta."},
    {titulo:"Referências",descricao:"Uso dos pontos de referência."}
  ]},
  {titulo:"12ª Aula – Baliza Completa",itens:[
    {titulo:"Entrada",descricao:"Entrada correta na vaga."},
    {titulo:"Correções",descricao:"Ajustes necessários."},
    {titulo:"Finalização",descricao:"Conclusão correta."}
  ]},
  {titulo:"13ª Aula – Estacionamento Perpendicular",itens:[
    {titulo:"Posicionamento",descricao:"Alinhamento do veículo."},
    {titulo:"Finalização",descricao:"Conclusão segura."}
  ]},
  {titulo:"14ª Aula – Estacionamento em Ângulo",itens:[
    {titulo:"Entrada",descricao:"Entrada correta."}
  ]},
  {titulo:"15ª Aula – Vias de Maior Fluxo",itens:[
    {titulo:"Leitura",descricao:"Análise do trânsito intenso."},
    {titulo:"Antecipação",descricao:"Prevenção de riscos."}
  ]},
  {titulo:"16ª Aula – Condução Defensiva",itens:[
    {titulo:"Distância",descricao:"Manter distância segura."},
    {titulo:"Riscos",descricao:"Identificar perigos."}
  ]},
  {titulo:"17ª Aula – Simulação de Exame",itens:[
    {titulo:"Sinalização",descricao:"Cumprimento rigoroso."},
    {titulo:"Baliza",descricao:"Padrão DETRAN."}
  ]},
  {titulo:"18ª Aula – Correção de Dificuldades",itens:[
    {titulo:"Reforço",descricao:"Trabalhar pontos fracos."}
  ]},
  {titulo:"19ª Aula – Simulado Completo",itens:[
    {titulo:"Avaliação",descricao:"Avaliação geral."},
    {titulo:"Emocional",descricao:"Controle emocional."}
  ]},
  {titulo:"20ª Aula – Revisão Final",itens:[
    {titulo:"Revisão geral",descricao:"Revisão completa."},
    {titulo:"Orientações finais",descricao:"Preparação para o exame."}
  ]}
];

function atualizarSelect(){
  const s=document.getElementById("alunoSelect");
  s.innerHTML="";
  Object.keys(dados.alunos).forEach(n=>{
    const o=document.createElement("option");
    o.value=n;
    o.textContent=`${n} (Aula ${dados.alunos[n].aula+1})`;
    s.appendChild(o);
  });
}

function adicionarAluno(){
  const nome=document.getElementById("novoAluno").value;
  if(!nome) return alert("Digite o nome do aluno");
  dados.alunos[nome]={aula:0,progresso:{}};
  atualizarSelect();
}

function aulaCompleta(aluno,idx){
  return (dados.alunos[aluno].progresso[idx]?.length||0) >= aulas[idx].itens.length;
}

function iniciarAula(){
  alunoAtual = document.getElementById("alunoSelect").value;
  if(!alunoAtual) return alert("Selecione o aluno");

  // ⚠️ Só pergunta se ainda não iniciou aulas no dia
  if(aulasHoje === 0){
    aulasHoje = confirm("Aula dupla hoje?") ? 2 : 1;
  }

  let idx = dados.alunos[alunoAtual].aula;

  // 🔁 Volta para aula incompleta anterior
  if(idx > 0 && !aulaCompleta(alunoAtual, idx - 1)){
    idx = idx - 1;
  }

  abrirAula(idx);
}

function abrirAula(idx){
  dados.alunos[alunoAtual].aulaAberta=idx;
  document.getElementById("conteudo").classList.remove("oculto");
  document.getElementById("tituloAula").innerText=aulas[idx].titulo;
  const c=document.getElementById("checklist");
  c.innerHTML="";

  aulas[idx].itens.forEach((it,i)=>{
    const l=document.createElement("label");
    const chk=document.createElement("input");
    chk.type="checkbox";
    chk.checked=dados.alunos[alunoAtual].progresso[idx]?.includes(i);
    chk.onchange=()=>{
      dados.alunos[alunoAtual].progresso[idx]??=[];
      if(chk.checked){
        if(!dados.alunos[alunoAtual].progresso[idx].includes(i))
          dados.alunos[alunoAtual].progresso[idx].push(i);
      }else{
        dados.alunos[alunoAtual].progresso[idx]=
          dados.alunos[alunoAtual].progresso[idx].filter(x=>x!==i);
      }
    };
    l.appendChild(chk);
    l.append(" "+it.titulo);
    const p=document.createElement("p");
    p.style.color="#ccc";
    p.style.margin="5px 0 0 25px";
    p.textContent=it.descricao;
    l.appendChild(p);
    c.appendChild(l);
  });
}

function concluirAula(){
  const idx = dados.alunos[alunoAtual].aulaAberta;

  // ✔️ Só avança se a aula estiver completa
  if(aulaCompleta(alunoAtual, idx) && dados.alunos[alunoAtual].aula === idx){
    dados.alunos[alunoAtual].aula++;
  }

  aulasHoje--;

  if(aulasHoje > 0){
    // 👉 Abre a próxima aula automaticamente
    abrirAula(dados.alunos[alunoAtual].aula);
  } else {
    alert("Aula(s) encerrada(s)");
    aulasHoje = 0; // reseta para o próximo dia
    document.getElementById("conteudo").classList.add("oculto");
  }
}


function mostrarProgresso(){
  const aluno=document.getElementById("alunoSelect").value;
  if(!aluno) return alert("Selecione o aluno");
  const l=document.getElementById("listaProgresso");
  l.innerHTML="";
  let concl=0;
  aulas.forEach((a,i)=>{
    const d=document.createElement("div");
    if(aulaCompleta(aluno,i)){d.textContent="✔ "+a.titulo;concl++;}
    else if(dados.alunos[aluno].progresso[i]) d.textContent="⚠ "+a.titulo;
    else d.textContent="⏳ "+a.titulo;
    l.appendChild(d);
  });
  const p=Math.round((concl/aulas.length)*100);
  document.getElementById("barra").style.width=p+"%";
  document.getElementById("percentual").textContent=`Progresso: ${p}%`;
  document.getElementById("painelProgresso").classList.remove("oculto");
}

function fecharProgresso(){
  document.getElementById("painelProgresso").classList.add("oculto");
}

function salvarJSON(){
  const agora = new Date();

  const data = agora.toISOString().slice(0,10); // YYYY-MM-DD
  const hora = agora.toTimeString().slice(0,8).replace(/:/g,"-"); // HH-MM-SS

  const nomeArquivo = `alunos_${data}_${hora}.json`;

  const blob = new Blob(
    [JSON.stringify(dados, null, 2)],
    { type: "application/json" }
  );

  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = nomeArquivo;
  a.click();
}


function carregarJSON(){
  const f=event.target.files[0];
  const r=new FileReader();
  r.onload=e=>{
    dados=JSON.parse(e.target.result);
    atualizarSelect();
    alert("Dados carregados!");
  };
  r.readAsText(f);
}
