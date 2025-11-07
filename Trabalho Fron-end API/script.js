document.getElementById('cep-form').addEventListener('submit', function (event) {
  event.preventDefault(); // Impede o envio padrão do formulário

  const cep = document.getElementById('cep').value.trim();
  const resultadoDiv = document.getElementById('resultado');

  // Validação do CEP: não vazio
  if (!cep) {
    resultadoDiv.innerHTML = "<p>Por favor, digite um CEP válido.</p>";
    return;
  }

  // Expressão regular para validar o formato do CEP
  const cepRegex = /^[0-9]{5}-?[0-9]{3}$/;
  if (!cepRegex.test(cep)) {
    resultadoDiv.innerHTML = "<p>CEP inválido! Use o formato correto (Ex: 01001‑000 ou 01001000).</p>";
    return;
  }

  resultadoDiv.innerHTML = "<p>Carregando...</p>";

  // Função para buscar o CEP na API ViaCEP
  function buscarViaCEP() {
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
      .then(response => response.json())
      .then(data => {
        if (data.erro) {
          resultadoDiv.innerHTML = "<p>CEP não encontrado ou dados inválidos.</p>";
        } else {
          resultadoDiv.innerHTML = `
            <p><strong>Logradouro:</strong> ${data.logradouro}</p>
            <p><strong>Bairro:</strong> ${data.bairro}</p>
            <p><strong>Cidade:</strong> ${data.localidade}</p>
            <p><strong>Estado:</strong> ${data.uf}</p>
          `;
        }
      })
      .catch(error => {
        resultadoDiv.innerHTML = "<p>Erro ao buscar o CEP. Tente novamente.</p>";
        console.error('Erro no ViaCEP:', error);
      });
  }

  // requisição API BrasilAPI
  fetch(`https://brasilapi.com.br/api/cep/v1/${cep}`)
    .then(response => {
      if (!response.ok) {
        throw new Error('Erro na consulta da API BrasilAPI');
      }
      return response.json();
    })
    .then(data => {
      console.log('Resposta da API BrasilAPI:', data); // Exibe a resposta no console para depuração
      // Verificando resposta 
      if (data && data.street && data.neighborhood && data.city && data.state) {
        resultadoDiv.innerHTML = `
          <p><strong>Logradouro:</strong> ${data.street}</p>
          <p><strong>Bairro:</strong> ${data.neighborhood}</p>
          <p><strong>Cidade:</strong> ${data.city}</p>
          <p><strong>Estado:</strong> ${data.state}</p>
        `;
      } else {
        // API BrasilAPI não retornou os dados, tentamos ViaCEP
        buscarViaCEP();
      }
    })
    .catch(error => {
      console.error('Erro na BrasilAPI:', error);
      // Consulta à BrasilAPI falhe, buscamos no ViaCEP
       buscarViaCEP();
    });
});
