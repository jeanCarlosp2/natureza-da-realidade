# 🌌 Natureza da Realidade

> Ecossistema multimídia open-source para explorar os mistérios da física quântica, espiritualidade e a natureza fundamental da realidade.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-brightgreen)](https://jeancarlosp2.github.io/natureza-da-realidade/)
[![Python 3.11+](https://img.shields.io/badge/python-3.11+-blue.svg)](https://www.python.org/downloads/)
[![Node.js 18+](https://img.shields.io/badge/node.js-18+-green.svg)](https://nodejs.org/)

## 🎯 Visão Geral

O projeto "Natureza da Realidade" é um ecossistema automatizado que gera conteúdo multimídia educativo sobre física quântica, espiritualidade e os mistérios do universo. Utilizando apenas tecnologias open-source, o sistema converte roteiros em Markdown para áudio narrado em português brasileiro, cria visualizações cinematográficas e publica automaticamente em um site interativo.

### ✨ Características Principais

- **🎙️ Narração Automática**: Síntese de voz natural em pt-BR usando Piper TTS
- **🎬 Vídeos Cinematográficos**: Geração automática de vídeos com imagens AI e narração sincronizada
- **🌐 Site Interativo**: Landing page e blog responsivos construídos com Astro
- **⚡ Automação Completa**: Pipeline CI/CD com GitHub Actions para geração e deploy automático
- **📖 100% Open Source**: Todas as dependências utilizam licenças permissivas

## 🏗️ Arquitetura do Sistema

```
natureza-da-realidade/
├── 📁 audio/              # Arquivos de áudio gerados
├── 📁 video/              # Vídeos e imagens geradas
├── 📁 site/               # Site Astro (landing + blog)
├── 📁 prompts/            # Roteiros em Markdown
├── 📁 scripts/            # Scripts de geração
│   ├── gen_audio.py       # Geração de áudio com Piper TTS
│   └── gen_video.py       # Montagem de vídeos
├── 📁 docs/               # Documentação
└── 📁 .github/workflows/  # Automação GitHub Actions
```

## 🚀 Instalação e Configuração

### Pré-requisitos

- Python 3.11+
- Node.js 18+
- FFmpeg
- Git

### 1. Clone o Repositório

```bash
git clone https://github.com/jeanCarlosp2/natureza-da-realidade.git
cd natureza-da-realidade
```

### 2. Configuração do Ambiente Python

```bash
# Instalar dependências Python
pip install piper-tts pydub moviepy

# Baixar modelo de voz em português
cd audio
wget https://huggingface.co/rhasspy/piper-voices/resolve/main/pt/pt_BR/edresson/low/pt_BR-edresson-low.onnx
wget https://huggingface.co/rhasspy/piper-voices/resolve/main/pt/pt_BR/edresson/low/pt_BR-edresson-low.onnx.json
cd ..
```

### 3. Configuração do Site

```bash
# Instalar dependências do site
cd site
npm install
cd ..
```

### 4. Verificação da Instalação

```bash
# Testar o site localmente
cd site
npm run dev
```

## 📝 Como Usar

### Criando Novo Conteúdo

1. **Escreva o Roteiro**: Crie um arquivo `.md` na pasta `prompts/`
2. **Defina as Cenas**: Crie um arquivo `_prompts.json` correspondente com descrições das imagens
3. **Commit e Push**: O GitHub Actions automaticamente gerará áudio, vídeo e atualizará o site

### Exemplo de Roteiro

```markdown
# Título do Episódio

Seu texto de narração aqui. Cada parágrafo será convertido em áudio natural.

A física quântica revela que a realidade é muito mais estranha do que imaginamos...
```

### Exemplo de Prompts de Imagem

```json
{
  "scenes": [
    {
      "prompt": "Visualização científica de partículas quânticas flutuando no espaço, luz azul etérea, atmosfera mística e científica"
    }
  ]
}
```

## 🔧 Scripts Disponíveis

### Geração de Áudio

```bash
python scripts/gen_audio.py <arquivo_roteiro.md> --output_dir audio --voice_model_path audio/pt_BR-edresson-low.onnx
```

### Geração de Vídeo

```bash
python scripts/gen_video.py <arquivo_audio.wav> <arquivo_prompts.json> --output_video_path video/output.mp4
```

### Desenvolvimento do Site

```bash
cd site
npm run dev      # Servidor de desenvolvimento
npm run build    # Build para produção
npm run preview  # Preview do build
```

## 🤖 Automação GitHub Actions

O projeto inclui automação completa que:

1. **Monitora** commits na pasta `prompts/`
2. **Gera** áudio automaticamente usando Piper TTS
3. **Cria** vídeos com imagens AI sincronizadas
4. **Atualiza** o site com novo conteúdo
5. **Deploya** automaticamente no GitHub Pages

### Configuração da Automação

A automação é ativada por:
- Commits que modificam arquivos em `prompts/`
- Execução manual via GitHub Actions
- Agendamento semanal (segundas-feiras às 9:00 UTC)

## 📊 Tecnologias Utilizadas

### Backend e Processamento
- **Piper TTS**: Síntese de voz em português brasileiro
- **MoviePy**: Edição e montagem de vídeos
- **FFmpeg**: Processamento de áudio e vídeo
- **Python 3.11**: Linguagem principal dos scripts

### Frontend
- **Astro**: Framework para site estático
- **HTML5/CSS3**: Estrutura e estilização responsiva
- **JavaScript**: Interatividade e animações

### DevOps e Automação
- **GitHub Actions**: CI/CD e automação
- **GitHub Pages**: Hospedagem do site
- **Git**: Controle de versão

### IA e Geração de Conteúdo
- **HiDream-I1**: Geração de imagens cinematográficas
- **Modelos Piper**: Vozes naturais em português

## 📄 Licenciamento

Este projeto utiliza a licença MIT e depende exclusivamente de software open-source. Consulte [docs/LICENSES.md](docs/LICENSES.md) para detalhes completos sobre todas as dependências e suas licenças.

## 🤝 Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

### Diretrizes de Contribuição

- Mantenha a compatibilidade com licenças open-source
- Documente novas funcionalidades
- Teste localmente antes de submeter
- Siga as convenções de código existentes

## 🐛 Relatando Problemas

Encontrou um bug ou tem uma sugestão? Abra uma [issue](https://github.com/jeanCarlosp2/natureza-da-realidade/issues) descrevendo:

- Descrição clara do problema
- Passos para reproduzir
- Comportamento esperado vs atual
- Screenshots (se aplicável)
- Informações do ambiente (OS, Python, Node.js)

## 🌟 Roadmap

### Próximas Funcionalidades

- [ ] Suporte a múltiplas vozes e idiomas
- [ ] Interface web para criação de roteiros
- [ ] Integração com plataformas de vídeo
- [ ] Sistema de comentários no blog
- [ ] Analytics de engajamento
- [ ] Exportação para podcast

### Melhorias Técnicas

- [ ] Otimização de performance dos vídeos
- [ ] Cache inteligente de assets
- [ ] Testes automatizados
- [ ] Documentação interativa
- [ ] Monitoramento de qualidade

## 📞 Contato e Suporte

- **GitHub**: [jeanCarlosp2/natureza-da-realidade](https://github.com/jeanCarlosp2/natureza-da-realidade)
- **Issues**: [Reportar problemas](https://github.com/jeanCarlosp2/natureza-da-realidade/issues)
- **Discussões**: [GitHub Discussions](https://github.com/jeanCarlosp2/natureza-da-realidade/discussions)

## 🙏 Agradecimentos

- **Rhasspy Team** pelo excelente Piper TTS
- **Astro Team** pelo framework moderno e eficiente
- **Comunidade Open Source** por tornar este projeto possível
- **Contribuidores** que ajudam a melhorar o projeto

---

<div align="center">

**🌌 Explorando os Mistérios do Universo através da Tecnologia Open Source 🌌**

[Site](https://jeancarlosp2.github.io/natureza-da-realidade/) • [Documentação](docs/) • [Contribuir](CONTRIBUTING.md) • [Licença](LICENSE)

</div>

