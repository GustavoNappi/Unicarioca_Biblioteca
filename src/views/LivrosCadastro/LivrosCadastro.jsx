import {useState} from 'react'
import Header from '../../components/Header/Header'
import "./index.scss"
import SubmenuLivros from '../../components/SubmenuLivros/SubmenuLivros'
import { LivrosService } from '../../api/LivrosService'
import { useNavigate } from 'react-router-dom'
import { useNotification } from '../../hooks/useNotification'
import { handleApiError } from '../../utils/apiErrorHandler'
import NotificationContainer from '../../components/NotificationContainer/NotificationContainer'

const LivrosCadastro = () => {
  const navigate = useNavigate();
  const { notifications, removeNotification, showSuccess, showError, showWarning } = useNotification();
  const [livro, setLivro] = useState({
    titulo: '',
    num_paginas: '',
    isbn: '',
    editora: ''
  })
  const [loading, setLoading] = useState(false)

  async function createLivro(e){
    e.preventDefault();
    
    const body = {
      titulo: livro.titulo,
      num_paginas: Number(livro.num_paginas),
      isbn: livro.isbn,
      editora: livro.editora
    }

    if(livro.titulo && livro.num_paginas && livro.isbn && livro.editora){
      setLoading(true);
      try {
        await LivrosService.createLivro(body);
        showSuccess(`Livro "${livro.titulo}" cadastrado com sucesso!`);
        document.getElementById('formulario').reset();
        setLivro({
          titulo: '',
          num_paginas: '',
          isbn: '',
          editora: ''
        });
        setTimeout(() => {
          navigate('/');
        }, 1500);
      } catch (err) {
        const errorInfo = handleApiError(err);
        showError(errorInfo.message);
      } finally {
        setLoading(false);
      }
    } else {
      showWarning('Por favor, preencha todos os campos obrigatórios.');
    }
  }

  return (
  <>
    <NotificationContainer 
      notifications={notifications} 
      removeNotification={removeNotification} 
    />
    <Header/>    
    <SubmenuLivros/>
    <div className='livrosCadastro'>
        <div className="cadastro-container">
          <h1>Cadastrar Novo Livro</h1>
          <p className="subtitle">Preencha os dados do livro abaixo</p>
          
          <form id="formulario" onSubmit={createLivro}>
            <div className='form-group'>
              <label>Título do Livro *</label>
              <input 
                type="text" 
                id='titulo' 
                required 
                value={livro.titulo}
                onChange={(event)=>{ setLivro({...livro, titulo: event.target.value})}}
                placeholder="Digite o título do livro"
              />
            </div>
            <div className='form-group'>
              <label>Número de Páginas *</label>
              <input 
                type="number" 
                id='num' 
                required 
                min="1"
                value={livro.num_paginas}
                onChange={(event)=>{ setLivro({...livro, num_paginas: event.target.value})}}
                placeholder="Ex: 250"
              />
            </div>
            <div className='form-group'>
              <label>ISBN *</label>
              <input 
                type="text" 
                id='isbn' 
                required 
                value={livro.isbn}
                onChange={(event)=>{ setLivro({...livro, isbn: event.target.value})}}
                placeholder="Ex: 978-85-123-4567-8"
              />
            </div>
            <div className='form-group'>
              <label>Editora *</label>
              <input 
                type="text" 
                id='editora' 
                required 
                value={livro.editora}
                onChange={(event)=>{ setLivro({...livro, editora: event.target.value})}}
                placeholder="Digite o nome da editora"
              />
            </div> 
            <div className='form-actions'>
              <button 
                type="submit" 
                className="btn-submit"
                disabled={loading}
              >
                {loading ? 'Cadastrando...' : 'Cadastrar Livro'}
              </button>
              <button 
                type="button" 
                className="btn-cancel"
                onClick={() => navigate('/livros')}
              >
                Cancelar
              </button>
            </div>         
          </form>
        </div>
    </div>
  </>)
  
}

export default LivrosCadastro