import { useState } from 'react';
import axios from 'axios';

// Interface para definir a estrutura de um usuário
interface User {
  id: number;
  nome: string;
  email: string;
  phone: string;
}

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const backendApiUrl = 'http://localhost:3001/execute';
  const clearApiUrl = 'http://localhost:3001/clear';

  const handleExecute = async () => {
    setIsLoading(true);
    setError(null);
    setUsers([]); 

    try {
      const response = await axios.post(backendApiUrl);
      setUsers(response.data);
    } catch (err) {
      setError('Falha ao buscar e processar os dados. Verifique os logs dos terminais.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = async () => {
    setIsLoading(true);
    setError(null);

    try {
      await axios.post(clearApiUrl);
      setUsers([]);
    } catch (err) {
      setError('Falha ao limpar os dados. Verifique o endpoint /clear no backend.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    // Container principal com o fundo escuro e padding
    <div className="bg-red-900 text-white min-h-screen font-sans p-4 sm:p-8">
      <div className="max-w-5xl mx-auto">
        
        {/* Cabeçalho estilizado */}
        <header className="mb-8 p-6 bg-red-900 rounded-lg shadow-lg flex flex-col sm:flex-row justify-between items-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-cyan-400 mb-4 sm:mb-0">
            Desafio Fullstack H&W
          </h1>
          <div className="flex space-x-4">
            <button 
              onClick={handleExecute} 
              disabled={isLoading} 
              className="px-6 py-2 bg-red-900 hover:bg-cyan-600 rounded-md font-semibold text-white transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed shadow-md"
            >
              {isLoading ? 'Executando...' : 'Executar'}
            </button>
            <button 
              onClick={handleClear} 
              disabled={isLoading} 
              className="px-6 py-2 bg-red-500 hover:bg-red-600 rounded-md font-semibold text-white transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed shadow-md"
            >
              {isLoading ? 'Limpando...' : 'Limpar'}
            </button>
          </div>
        </header>

        {/* Mensagem de erro estilizada */}
        {error && (
          <div className="bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded-md mb-6 shadow-lg" role="alert">
            <p className="font-bold">Erro</p>
            <p>{error}</p>
          </div>
        )}

        {/* Container principal da tabela */}
        <main className="bg-red-900 rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="-bggray-700/50">
                <tr>
                  <th className="p-4 text-sm font-semibold text-gray-300 uppercase tracking-wider">ID</th>
                  <th className="p-4 text-sm font-semibold text-gray-300 uppercase tracking-wider">Nome</th>
                  <th className="p-4 text-sm font-semibold text-gray-300 uppercase tracking-wider">Email</th>
                  <th className="p-4 text-sm font-semibold text-gray-300 uppercase tracking-wider">Telefone</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {users.length > 0 ? (
                  users.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-700/50 transition-colors duration-200">
                      <td className="p-4 whitespace-nowrap">{user.id}</td>
                      <td className="p-4 whitespace-nowrap">{user.nome}</td>
                      <td className="p-4 whitespace-nowrap">{user.email}</td>
                      <td className="p-4 whitespace-nowrap">{user.phone}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="text-center p-16 text-gray-500">
                      {isLoading ? 'Carregando dados...' : 'Nenhum dado para exibir. Clique em "Executar".'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;

