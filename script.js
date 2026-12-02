async function buscarPokemon() {
    const nome = document.getElementById('busca').value.toLowerCase().trim();
    const resultado = document.getElementById('resultado');
  
    if (!nome) return;
    resultado.innerHTML = '<p>Carregando...</p>';
  
    try {
      // Chamada para a PokéAPI
      const resposta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nome}`);
      if (!resposta.ok) throw new Error('Pokémon não encontrado');
      
      const dados = await resposta.json();
      const tipos = dados.types.map(t => t.type.name).join(', ');
  
      resultado.innerHTML = `
        <h2>#${dados.id} - ${dados.name.toUpperCase()}</h2>
        <img src="${dados.sprites.front_default}" alt="${dados.name}">
        <p><strong>Tipo:</strong> ${tipos}</p>
        <p><strong>Altura:</strong> ${dados.height / 10} m | <strong>Peso:</strong> ${dados.weight / 10} kg</p>
      `;
    } catch (erro) {
      resultado.innerHTML = `<p style="color:red;">${erro.message}</p>`;
    }
  }