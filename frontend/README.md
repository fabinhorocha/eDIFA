# Introdução
Front-End eDifa - Responsável por exibir as Dashboards de Produtividade, Eficiência, Interrupção e Qualidade

# Configurações iniciais
Segue abaixo os passos a seguir:
1.	Processo de Instalação
    - Abra o projeto pelo VSCode, abra o terminal do VSCode localizado nos menus superiores e execute o comando -> npm install 
2.	Dependências
    - Com a execução do comando acima todos os módulos que a aplicação possui dependência serão instalados (podem ocorrer alguns erros porém podemos seguir)
3.	API referencias
    - Para que o Front-End exiba os dados corretamente, o Back-End do eDifa deverá estar em execução localmente ou o atributo apiUrl do arquivo environment.ts deverá ser alterado para o endereço onde API está sendo executada.

# Build
- No terminal do VSCode execute o comando -> ng serve 
- Após o comando todo fonte será compilado e no final deveremos receber a mensagem Compiled successfully acompanhado do link local http://localhost:4200 
- Para gerar o pacote de distruibuição para deploy em produção execute o comando no terminal do VSCode-> ng build --base-href "/eDifa/" --prod
- O Pacote será gerado na pasta dist

# Contribuições
Tecnologia e ferramenta utilizada:
- [Angular 8](Visual Studio Code)