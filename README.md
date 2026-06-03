# Casa de Festas Vô Pedrinho — Site

Site institucional e de conversão do **Vô Pedrinho Buffet Infantil** (Hortolândia/SP).
Mobile-first, em português, com foco em gerar contato via WhatsApp.

## Como rodar

É um site estático — não precisa de build. Basta abrir `index.html` no navegador.

Para servir localmente (recomendado, evita restrições do `file://`):

```bash
python3 -m http.server 8000
# acesse http://localhost:8000
```

## Estrutura

```
.
├── index.html        # Página única com todas as seções
├── css/styles.css    # Estilos (mobile-first, paleta da marca)
├── js/main.js        # Menu mobile, filtro de temas, scroll reveal, form → WhatsApp
└── README.md
```

## Seções

Header fixo · Hero · Diferenciais · Cardápio · Brinquedos · Decoração (filtrável) ·
Galeria · Depoimentos · Contato (form → WhatsApp + mapa) · Footer · WhatsApp flutuante.

## Personalização

- **Fotos:** os blocos com classe `.ph` são placeholders em gradiente. Substitua por
  `<img loading="lazy" alt="...">` quando as fotos reais estiverem prontas.
- **WhatsApp principal:** `5519996555549` (em `index.html` e `js/main.js`).
- **Cores da marca:** variáveis CSS no topo de `css/styles.css` (`:root`).
- **Mapa:** iframe do Google Maps na seção de contato.

## Contatos

- WhatsApp: (19) 99655-5549 · (19) 99205-5606 · (19) 98405-7989
- E-mail: contato@vopedrinho.com.br
- Endereço: Rua Carlos Roberto de Melo, 190 — Parque Gabriel, Hortolândia/SP
- Instagram: [@vopedrinhobuffet](https://www.instagram.com/vopedrinhobuffet)
