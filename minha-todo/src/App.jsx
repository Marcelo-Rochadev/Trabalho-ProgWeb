import { useState, useEffect } from 'react';

const HEADERS = {
  'X-Parse-Application-Id': import.meta.env.VITE_APP_ID,
  'X-Parse-REST-API-Key': import.meta.env.VITE_REST_KEY,
  'Content-Type': 'application/json'
};
const URL = 'https://parseapi.back4app.com/parse/classes/Tarefa';

function App() {
  console.log('APP_ID:', import.meta.env.VITE_APP_ID, '| REST_KEY:', import.meta.env.VITE_REST_KEY);
  const [tarefas, setTarefas] = useState([]);
  const [novoTitulo, setNovoTitulo] = useState('');

  // READ (GET): carrega as tarefas ao abrir a página
  useEffect(() => {
    fetch(URL, { headers: HEADERS })
      .then(r => r.json())
      .then(dados => setTarefas(dados.results));
  }, []);

  // CREATE (POST): salva a nova tarefa no Back4App
  function adicionar() {
    if (novoTitulo.trim() === '') return;

    fetch(URL, {
      method: 'POST',
      headers: HEADERS,
      body: JSON.stringify({ titulo: novoTitulo, concluida: false })
    })
      .then(r => r.json())
      .then(dados => {
        setTarefas(atuais => [
          ...atuais,
          { objectId: dados.objectId, titulo: novoTitulo, concluida: false }
        ]);
        setNovoTitulo('');
      });
  }

  // UPDATE (PUT): marca ou desmarca a tarefa como concluída
  function alternar(tarefa) {
    const novoValor = !tarefa.concluida;

    fetch(`${URL}/${tarefa.objectId}`, {
      method: 'PUT',
      headers: HEADERS,
      body: JSON.stringify({ concluida: novoValor })
    })
      .then(r => r.json())
      .then(() => {
        setTarefas(atuais =>
          atuais.map(t =>
            t.objectId === tarefa.objectId ? { ...t, concluida: novoValor } : t
          )
        );
      });
  }

  // DELETE: apaga do Back4App e da lista
  function excluir(objectId) {
    fetch(`${URL}/${objectId}`, { method: 'DELETE', headers: HEADERS })
      .then(() => {
        setTarefas(atuais => atuais.filter(t => t.objectId !== objectId));
      });
  }

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h1>Minha To-Do</h1>

      <input
        value={novoTitulo}
        onChange={e => setNovoTitulo(e.target.value)}
        placeholder="Nova tarefa"
      />
      <button onClick={adicionar}>Adicionar</button>

      <ul>
        {tarefas.map(tarefa => (
          <li key={tarefa.objectId}>
            <input
              type="checkbox"
              checked={!!tarefa.concluida}
              onChange={() => alternar(tarefa)}
            />{' '}
            <span
              style={{
                textDecoration: tarefa.concluida ? 'line-through' : 'none'
              }}
            >
              {tarefa.titulo}
            </span>{' '}
            <button onClick={() => excluir(tarefa.objectId)}>Excluir</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;