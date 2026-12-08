<div align="center">

  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=26&pause=1000&color=38BDF8&center=true&vCenter=true&width=750&lines=My+Personal+Web+Site+%F0%9F%8C%90;Operações%2C+Logística+%26+Análise+de+Dados+%F0%9F%93%8A;Portfólio+Centralizado+%26+Guia+Interativo+%F0%9F%A4%96" alt="Typing SVG" />

  <br/>

  <a href="https://guilhermescarduzi.netlify.app" target="_blank">
    <img src="https://img.shields.io/badge/ACESSAR_SITE_ONLINE-00C7B7?style=for-the-badge&logo=netlify&logoColor=white" alt="Acessar Site" />
  </a>
  <img src="https://img.shields.io/badge/STATUS-CONCLUÍDO-2EA44F?style=for-the-badge" alt="Status Concluído" />

</div>

---

### 🎯 Sobre o Projeto:

Criei este site pessoal para ir além do currículo estático e centralizar minha identidade profissional em um único endereço:

* 🚀 **Por que criei:** Antes, meus projetos no GitHub, análises e publicações ficavam espalhados no feed do LinkedIn, dificultando uma visão rápida do meu trabalho.
* 💡 **O que ele resolve:** Reúne meu posicionamento em **Operações, Logística e Manutenção Industrial**, meus repositórios técnicos e canais diretos de contato em uma navegação objetiva.
* 🤖 **Diferencial Interativo (Guia Inteligente):** Possui um assistente conversacional integrado que responde dúvidas sobre minha trajetória em linguagem natural e entrega meu **CV sob demanda** no próprio chat — sem depender de APIs externas.

<div align="center">
  <img src="assets/hero.jpg" alt="Preview do Site Guilherme Scardazi" width="100%" />
</div>

---

### 🧭 Estrutura do Site (Começo, Meio e Fim):

* 🏠 **Início & Sobre:** Proposta de valor direta conectando dados operacionais a decisões estratégicas.
* 🛠️ **Hard & Soft Skills:** Competências organizadas por contexto real de aplicação (experiência profissional, eventos industriais e projetos próprios).
* 📰 **Insights:** Curadoria visual de publicações e análises técnicas relevantes do setor.
* 💻 **Vitrine GitHub:** Hub centralizador da stack técnica com redirecionamento direto para meus repositórios.
* 📬 **Contato 1-Clique + Guia Inteligente:** Atalhos rápidos para Gmail, Outlook, LinkedIn, botão de cópia instantânea de e-mail e assistente interativo.

---

<details>
<summary><b>📌 Arquitetura, Decisões Técnicas e Execução (Clique aqui)</b></summary>
<br/>

* **Arquitetura 100% Client-Side (SPA):** Construído como Single Page Application e hospedado via CDN do Netlify, garantindo carregamento rápido e deploy contínuo a cada atualização no GitHub.
* **Assistente sem Dependência de API Externa:** O *Guia Inteligente* opera localmente no frontend sobre uma base estruturada com fatos reais do meu perfil — garantindo respostas instantâneas, custo zero e nenhuma chave de API exposta.
* **Trade-offs & Limitações:** Atualizações de projetos e insights são feitas manualmente no código; o assistente responde estritamente dentro do escopo estruturado do portfólio.
* **Como rodar localmente:**
  ```bash
  git clone [https://github.com/Scardazii26/My_personal_Web_site.git](https://github.com/Scardazii26/My_personal_Web_site.git)
  cd My_personal_Web_site
  npm install
  npm run dev
