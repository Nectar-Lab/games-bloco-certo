# 🎮 Bloco Certo - Origami

Jogo educativo interativo focado em raciocínio, regras e desafios visuais com origamis e blocos.

---

## 🕹️ Jogue Online (Web)
O jogo possui uma versão web jogável diretamente no navegador:
👉 **[Jogar Bloco Certo - Origami](https://nectar-lab.github.io/games-origami/)** *(requer GitHub Pages ativado no branch main / pasta docs)*

---

## 📁 Estrutura do Repositório

- **`/` (Raiz):** Código-fonte completo do projeto Godot Engine (`.tscn`, `.gd`, `.godot`).
- **`/docs` e `/web`:** Build exportada em HTML5 / JavaScript (jogável via navegador).

---

## 🚀 Como Executar Localmente

### Opção 1: Jogar no Navegador
Abra a pasta `docs/` ou `web/` e inicie um servidor local HTTP simples:
```bash
npx serve docs
# Ou com Python
python -m http.server 8080 --directory docs
```
Acesse `http://localhost:8080` no seu navegador.

### Opção 2: Abrir no Godot Engine
1. Baixe e instale o [Godot Engine 4.x](https://godotengine.org/).
2. Abra o Godot e escolha **Importar**.
3. Selecione o arquivo `project.godot` na raiz deste repositório.
4. Clique em **Editar e Executar**.

---

## 🛠️ Tecnologias Utilizadas
- **Godot Engine 4.x** (GDScript)
- **HTML5 / Canvas / JavaScript ES6**
- **Nectar Lab**

---

Desenvolvido e mantido por **Nectar Lab** com suporte de **Hermes Agent**.
