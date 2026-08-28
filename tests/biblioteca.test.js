import { cadastrarLivro, livroExiste, livroDisponivel, listarLivros,contarLivros, obterInformacoes, calcularTaxaAtraso,
} from '../src/biblioteca.js';

describe('Investigação da Biblioteca', () => {
    describe('Livros', () => {
        it('deve listar todos os livros cadastrados na biblioteca', () => {
            const lista = listarLivros();
            expect(lista).toHaveLength(5);
        });

        it('deve confirmar a existência de um livro cadastrado', () => {
            expect(livroExiste('É Assim que Acaba')).toBeTruthy();
        });

        it('deve identificar corretamente quando um livro não existe', () => {
            expect(livroExiste('O Senhor dos Anéis')).toBeFalsy();
        });

        it('deve conter o título do livro pesquisado na lista de títulos', () => {
            const titulos = listarLivros().map((livro) => livro.titulo);
            expect(titulos).toContain('Percy Jackson e o Ladrão de Raios');
        });

        it('deve cadastrar um novo livro disponível por padrão', () => {
            const novoLivro = cadastrarLivro({
                titulo: 'O Hobbit',
                autor: 'J.R.R. Tolkien',
            });
            expect(novoLivro.disponivel).toBe(true);
        });
    });

    describe('Disponibilidade', () => {
        it('deve identificar um livro disponível como disponível', () => {
            expect(livroDisponivel('A Culpa é das Estrelas')).toBe(true);
        });

        it('não deve considerar um livro emprestado como disponível', () => {
            expect(livroDisponivel('One Piece, Vol. 1')).toBe(false);
        });

        it('nunca deve considerar um livro inexistente como disponível', () => {
            expect(livroDisponivel('O Alquimista')).toBe(false);
        });
    });

    describe('Quantidade', () => {
        it('deve informar a quantidade total correta de livros', () => {
            const total = contarLivros();
            const lista = listarLivros();
            expect(total).toBe(lista.length);
        });
    });

    describe('Informações dos livros', () => {
        it('deve possuir o nome esperado da biblioteca', () => {
            const info = obterInformacoes();
            expect(info.nome).toBe('Biblioteca Codeverse');
        });

        it('deve retornar a estrutura de informações completa e exata', () => {
            const info = obterInformacoes();
            expect(info).toEqual({
                nome: 'Biblioteca Codeverse',
                totalLivros: contarLivros(),
                cidade: 'London',
                provincia: 'ON',
            });
        });
    });

    describe('Taxa de Atraso', () => {
        it('deve calcular a taxa de atraso corretamente para diferentes dias', () => {
            expect(calcularTaxaAtraso(1)).toBeCloseTo(1.5);
            expect(calcularTaxaAtraso(2)).toBeCloseTo(3.0);
            expect(calcularTaxaAtraso(5)).toBeCloseTo(7.5);
        });
    });
});
