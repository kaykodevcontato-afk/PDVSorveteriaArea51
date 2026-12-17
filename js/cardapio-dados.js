/*
 * ============================================================================
 * CATÁLOGO PUBLICADO: cardapio-dados.js — Edite aqui os produtos e preços
 * ============================================================================
 * Para alterar: name (nome), price (preço), image (foto), options (tamanhos).
 * Para adicionar categoria: copie um bloco em categories e altere id/name/items.
 * Fonte única de produtos publicados: o catálogo e o PDV carregam estes dados.
 * Use 4 espaços para indentar os objetos e preserve as vírgulas e aspas.
 * ============================================================================
 */
window.CARDAPIO_DADOS = {
    // ── 1. CONFIGURAÇÕES GERAIS DO CARDÁPIO ──────────────────
    "title": "Sorveteria — Cardápio completo",
    "currency": "BRL",
    "pricePerKg": 44.99,
    "generatedBy": "Dev.Okyak",
    "notes": [
        "Imagens ilustrativas geradas com IA a partir de referência visual enviada.",
        "Produtos e fotos publicados são sincronizados com o PDV. Estoque, vendas e alterações feitas somente no navegador permanecem locais."
    ],

    // ── 2. CATEGORIAS E ITENS ────────────────────────────────
    "categories": [
        // ── CATEGORIA: Picolés tradicionais ──────────────────
        {
            "id": "picoles-tradicionais",
            "name": "Picolés tradicionais",
            "priceLabel": "R$ 2,00 cada",
            "note": "",
            "items": [
                {
                    "id": "picoles-tradicionais-amendoim",
                    "name": "Amendoim",
                    "image": "assets/Picoles/amendoim.webp",
                    "price": 2,
                    "unit": "unidade"
                },
                {
                    "id": "picoles-tradicionais-acai",
                    "name": "Açaí",
                    "image": "assets/Picoles/acai.webp",
                    "price": 2,
                    "unit": "unidade"
                },
                {
                    "id": "picoles-tradicionais-chocolate",
                    "name": "Chocolate",
                    "image": "assets/Picoles/chocolate.webp",
                    "price": 2,
                    "unit": "unidade"
                },
                {
                    "id": "picoles-tradicionais-coco",
                    "name": "Coco",
                    "image": "assets/Picoles/coco.webp",
                    "price": 2,
                    "unit": "unidade"
                },
                {
                    "id": "picoles-tradicionais-leite-condensado",
                    "name": "Leite Condensado",
                    "image": "assets/Picoles/leite-condensado.webp",
                    "price": 2,
                    "unit": "unidade"
                },
                {
                    "id": "picoles-tradicionais-limao",
                    "name": "Limão",
                    "image": "assets/Picoles/limao.webp",
                    "price": 2,
                    "unit": "unidade"
                },
                {
                    "id": "picoles-tradicionais-maracuja",
                    "name": "Maracujá",
                    "image": "assets/Picoles/maracuja.webp",
                    "price": 2,
                    "unit": "unidade"
                },
                {
                    "id": "picoles-tradicionais-maca-verde",
                    "name": "Maçã Verde",
                    "image": "assets/Picoles/maca-verde.webp",
                    "price": 2,
                    "unit": "unidade"
                },
                {
                    "id": "picoles-tradicionais-milho-verde",
                    "name": "Milho Verde",
                    "image": "assets/Picoles/milho-verde.webp",
                    "price": 2,
                    "unit": "unidade"
                },
                {
                    "id": "picoles-tradicionais-morango",
                    "name": "Morango",
                    "image": "assets/Picoles/morango.webp",
                    "price": 2,
                    "unit": "unidade"
                }
            ]
        },
        // ── CATEGORIA: Sorvete por quilo ─────────────────────
        {
            "id": "sorvete-por-quilo",
            "name": "Sorvete por quilo",
            "priceLabel": "R$ 44,99/kg",
            "note": "O cálculo é feito pelo peso. O preço por bola não foi informado e permanece configurável no PDV.",
            "items": [
                {
                    "id": "sorvete-por-quilo-morango",
                    "name": "Morango",
                    "image": "assets/Sabores Sorvete Bola/morango.webp",
                    "price": 44.99,
                    "unit": "kg"
                },
                {
                    "id": "sorvete-por-quilo-brigadeiro",
                    "name": "Brigadeiro",
                    "image": "assets/Sabores Sorvete Bola/brigadeiro.webp",
                    "price": 44.99,
                    "unit": "kg"
                },
                {
                    "id": "sorvete-por-quilo-chiclete",
                    "name": "Chiclete",
                    "image": "assets/Sabores Sorvete Bola/chiclete.webp",
                    "price": 44.99,
                    "unit": "kg"
                },
                {
                    "id": "sorvete-por-quilo-napolitano",
                    "name": "Napolitano",
                    "image": "assets/Sabores Sorvete Bola/napolitano.webp",
                    "price": 44.99,
                    "unit": "kg"
                },
                {
                    "id": "sorvete-por-quilo-sonho-de-valsa",
                    "name": "Sonho de Valsa",
                    "image": "assets/Sabores Sorvete Bola/sonho-de-valsa.webp",
                    "price": 44.99,
                    "unit": "kg"
                },
                {
                    "id": "sorvete-por-quilo-abacaxi",
                    "name": "Abacaxi",
                    "image": "assets/Sabores Sorvete Bola/abacaxi.webp",
                    "price": 44.99,
                    "unit": "kg"
                },
                {
                    "id": "sorvete-por-quilo-coco",
                    "name": "Coco",
                    "image": "assets/Sabores Sorvete Bola/coco.webp",
                    "price": 44.99,
                    "unit": "kg"
                },
                {
                    "id": "sorvete-por-quilo-maracuja",
                    "name": "Maracujá",
                    "image": "assets/Sabores Sorvete Bola/maracuja.webp",
                    "price": 44.99,
                    "unit": "kg"
                },
                {
                    "id": "sorvete-por-quilo-maca-verde",
                    "name": "Maçã Verde",
                    "image": "assets/Sabores Sorvete Bola/maca-verde.webp",
                    "price": 44.99,
                    "unit": "kg"
                },
                {
                    "id": "sorvete-por-quilo-creme-com-passas",
                    "name": "Creme com Passas",
                    "image": "assets/Sabores Sorvete Bola/creme-com-passas.webp",
                    "price": 44.99,
                    "unit": "kg"
                },
                {
                    "id": "sorvete-por-quilo-nata-goiaba",
                    "name": "Nata Goiaba",
                    "image": "assets/Sabores Sorvete Bola/nata-goiaba.webp",
                    "price": 44.99,
                    "unit": "kg"
                },
                {
                    "id": "sorvete-por-quilo-flocos",
                    "name": "Flocos",
                    "image": "assets/Sabores Sorvete Bola/flocos.webp",
                    "price": 44.99,
                    "unit": "kg"
                }
            ]
        },
        // ── CATEGORIA: Milk-shakes tradicionais ──────────────
        {
            "id": "milk-shakes-tradicionais",
            "name": "Milk-shakes tradicionais",
            "priceLabel": "A partir de R$ 12,00",
            "note": "",
            "items": [
                {
                    "id": "milk-shakes-tradicionais-brigadeiro",
                    "name": "Brigadeiro",
                    "image": "assets/Milkshakes/milkshake_brigadeiro.webp",
                    "options": [
                        {
                            "label": "300 ml",
                            "price": 12
                        },
                        {
                            "label": "400 ml",
                            "price": 14
                        },
                        {
                            "label": "500 ml",
                            "price": 16
                        }
                    ],
                    "unit": "copo"
                },
                {
                    "id": "milk-shakes-tradicionais-chiclete",
                    "name": "Chiclete",
                    "image": "assets/Milkshakes/milkshake_chiclete.webp",
                    "options": [
                        {
                            "label": "300 ml",
                            "price": 12
                        },
                        {
                            "label": "400 ml",
                            "price": 14
                        },
                        {
                            "label": "500 ml",
                            "price": 16
                        }
                    ],
                    "unit": "copo"
                },
                {
                    "id": "milk-shakes-tradicionais-coco",
                    "name": "Coco",
                    "image": "assets/Milkshakes/milkshake_coco.webp",
                    "options": [
                        {
                            "label": "300 ml",
                            "price": 12
                        },
                        {
                            "label": "400 ml",
                            "price": 14
                        },
                        {
                            "label": "500 ml",
                            "price": 16
                        }
                    ],
                    "unit": "copo"
                },
                {
                    "id": "milk-shakes-tradicionais-creme-com-passas",
                    "name": "Creme com Passas",
                    "image": "assets/Milkshakes/milkshake_creme_com_passas.webp",
                    "options": [
                        {
                            "label": "300 ml",
                            "price": 12
                        },
                        {
                            "label": "400 ml",
                            "price": 14
                        },
                        {
                            "label": "500 ml",
                            "price": 16
                        }
                    ],
                    "unit": "copo"
                },
                {
                    "id": "milk-shakes-tradicionais-flocos",
                    "name": "Flocos",
                    "image": "assets/Milkshakes/milk-shake-flocos.webp",
                    "options": [
                        {
                            "label": "300 ml",
                            "price": 12
                        },
                        {
                            "label": "400 ml",
                            "price": 14
                        },
                        {
                            "label": "500 ml",
                            "price": 16
                        }
                    ],
                    "unit": "copo"
                },
                {
                    "id": "milk-shakes-tradicionais-maracuja",
                    "name": "Maracujá",
                    "image": "assets/Milkshakes/milk-shake-maracuja.webp",
                    "options": [
                        {
                            "label": "300 ml",
                            "price": 12
                        },
                        {
                            "label": "400 ml",
                            "price": 14
                        },
                        {
                            "label": "500 ml",
                            "price": 16
                        }
                    ],
                    "unit": "copo"
                },
                {
                    "id": "milk-shakes-tradicionais-morango",
                    "name": "Morango",
                    "image": "assets/Milkshakes/milk-shake-morango.webp",
                    "options": [
                        {
                            "label": "300 ml",
                            "price": 12
                        },
                        {
                            "label": "400 ml",
                            "price": 14
                        },
                        {
                            "label": "500 ml",
                            "price": 16
                        }
                    ],
                    "unit": "copo"
                }
            ]
        },
        // ── CATEGORIA: Milk-shakes especiais ─────────────────
        {
            "id": "milk-shakes-especiais",
            "name": "Milk-shakes especiais",
            "priceLabel": "A partir de R$ 15,00",
            "note": "",
            "items": [
                {
                    "id": "milk-shakes-especiais-ninho-com-nutella",
                    "name": "Ninho com Nutella",
                    "image": "assets/Milkshakes/milk-shake-ninho-com-nutella.webp",
                    "options": [
                        {
                            "label": "300 ml",
                            "price": 15
                        },
                        {
                            "label": "400 ml",
                            "price": 17
                        },
                        {
                            "label": "500 ml",
                            "price": 19
                        }
                    ],
                    "unit": "copo"
                },
                {
                    "id": "milk-shakes-especiais-ninho-com-oreo",
                    "name": "Ninho com Oreo",
                    "image": "assets/Milkshakes/milk-shake-ninho-com-oreo.webp",
                    "options": [
                        {
                            "label": "300 ml",
                            "price": 15
                        },
                        {
                            "label": "400 ml",
                            "price": 17
                        },
                        {
                            "label": "500 ml",
                            "price": 19
                        }
                    ],
                    "unit": "copo"
                },
                {
                    "id": "milk-shakes-especiais-ninho-trufado",
                    "name": "Ninho Trufado",
                    "image": "assets/Milkshakes/milk-shake-ninho-trufado.webp",
                    "options": [
                        {
                            "label": "300 ml",
                            "price": 15
                        },
                        {
                            "label": "400 ml",
                            "price": 17
                        },
                        {
                            "label": "500 ml",
                            "price": 19
                        }
                    ],
                    "unit": "copo"
                },
                {
                    "id": "milk-shakes-especiais-ovomaltine",
                    "name": "Ovomaltine",
                    "image": "assets/Milkshakes/milk-shake-ovomaltine.webp",
                    "options": [
                        {
                            "label": "300 ml",
                            "price": 15
                        },
                        {
                            "label": "400 ml",
                            "price": 17
                        },
                        {
                            "label": "500 ml",
                            "price": 19
                        }
                    ],
                    "unit": "copo"
                },
                {
                    "id": "milk-shakes-especiais-kinder-ovo",
                    "name": "Kinder Ovo",
                    "image": "assets/Milkshakes/milk-shake-kinder-ovo.webp",
                    "options": [
                        {
                            "label": "300 ml",
                            "price": 15
                        },
                        {
                            "label": "400 ml",
                            "price": 17
                        },
                        {
                            "label": "500 ml",
                            "price": 19
                        }
                    ],
                    "unit": "copo"
                },
                {
                    "id": "milk-shakes-especiais-sensacao",
                    "name": "Sensação",
                    "image": "assets/Milkshakes/milk-shake-sensacao.webp",
                    "options": [
                        {
                            "label": "300 ml",
                            "price": 15
                        },
                        {
                            "label": "400 ml",
                            "price": 17
                        },
                        {
                            "label": "500 ml",
                            "price": 19
                        }
                    ],
                    "unit": "copo"
                },
                {
                    "id": "milk-shakes-especiais-cookies",
                    "name": "Cookies",
                    "image": "assets/Milkshakes/milk-shake-cookies.webp",
                    "options": [
                        {
                            "label": "300 ml",
                            "price": 15
                        },
                        {
                            "label": "400 ml",
                            "price": 17
                        },
                        {
                            "label": "500 ml",
                            "price": 19
                        }
                    ],
                    "unit": "copo"
                }
            ]
        },
        // ── CATEGORIA: Mini Paleta Premium ───────────────────
        {
            "id": "mini-paleta-premium",
            "name": "Mini Paleta Premium",
            "priceLabel": "R$ 10,00 cada",
            "note": "",
            "items": [
                {
                    "id": "mini-paleta-premium-chocolate-branco",
                    "name": "Chocolate Branco",
                    "image": "assets/Produtos Outros/Mini Paleta Premium/mini-paleta-premium-chocolate-branco.webp",
                    "price": 10,
                    "unit": "unidade"
                },
                {
                    "id": "mini-paleta-premium-chocolate-black",
                    "name": "Chocolate Black",
                    "image": "assets/Produtos Outros/Mini Paleta Premium/mini-paleta-premium-chocolate-black.webp",
                    "price": 10,
                    "unit": "unidade"
                },
                {
                    "id": "mini-paleta-premium-morango-com-leite-condensado",
                    "name": "Morango com Leite Condensado",
                    "image": "assets/Produtos Outros/Mini Paleta Premium/mini-paleta-premium-morango-com-leite-condensado.webp",
                    "price": 10,
                    "unit": "unidade"
                },
                {
                    "id": "mini-paleta-premium-brigadeiro-de-colher",
                    "name": "Brigadeiro de Colher",
                    "image": "assets/Produtos Outros/Mini Paleta Premium/mini-paleta-premium-brigadeiro-de-colher.webp",
                    "price": 10,
                    "unit": "unidade"
                },
                {
                    "id": "mini-paleta-premium-leite-com-avela",
                    "name": "Leite com Avelã",
                    "image": "assets/Produtos Outros/Mini Paleta Premium/mini-paleta-premium-leite-com-avela.webp",
                    "price": 10,
                    "unit": "unidade"
                },
                {
                    "id": "mini-paleta-premium-bolo-de-rolo",
                    "name": "Bolo de Rolo",
                    "image": "assets/Produtos Outros/Mini Paleta Premium/mini-paleta-premium-bolo-de-rolo.webp",
                    "price": 10,
                    "unit": "unidade"
                }
            ]
        },
        // ── CATEGORIA: Sorvete 1,5 litro ─────────────────────
        {
            "id": "sorvete-1-5-litro",
            "name": "Sorvete 1,5 litro",
            "priceLabel": "R$ 30,00 • 1,5 L",
            "note": "",
            "items": [
                {
                    "id": "sorvete-1-5-litro-chocolate",
                    "name": "Chocolate",
                    "image": "assets/Produtos Outros/Sorvete Pote 1,5L/sorvete-chocolate-1-5l.webp",
                    "price": 30,
                    "unit": "pote de 1,5 L"
                },
                {
                    "id": "sorvete-1-5-litro-morango",
                    "name": "Morango",
                    "image": "assets/Produtos Outros/Sorvete Pote 1,5L/sorvete-morango-1-5l.webp",
                    "price": 30,
                    "unit": "pote de 1,5 L"
                },
                {
                    "id": "sorvete-1-5-litro-napolitano",
                    "name": "Napolitano",
                    "image": "assets/Produtos Outros/Sorvete Pote 1,5L/sorvete-napolitano-1-5l.webp",
                    "price": 30,
                    "unit": "pote de 1,5 L"
                },
                {
                    "id": "sorvete-1-5-litro-flocos",
                    "name": "Flocos",
                    "image": "assets/Produtos Outros/Sorvete Pote 1,5L/sorvete-flocos-1-5l.webp",
                    "price": 30,
                    "unit": "pote de 1,5 L"
                },
                {
                    "id": "sorvete-1-5-litro-nata-goiaba",
                    "name": "Nata Goiaba",
                    "image": "assets/Produtos Outros/Sorvete Pote 1,5L/sorvete-nata-goiaba-1-5l.webp",
                    "price": 30,
                    "unit": "pote de 1,5 L"
                }
            ]
        },
        // ── CATEGORIA: Açaí 900 ml ───────────────────────────
        {
            "id": "acai-900-ml",
            "name": "Açaí 900 ml",
            "priceLabel": "R$ 27,00 • 900 ml",
            "note": "",
            "items": [
                {
                    "id": "acai-900-ml-acai-900-ml",
                    "name": "Açaí 900 ml",
                    "image": "assets/Produtos Outros/Açaí 900ML/acai-900ml-nawa.webp",
                    "price": 27,
                    "unit": "pote de 900 ml"
                }
            ]
        },
        // ── CATEGORIA: Super Cremosos ────────────────────────
        {
            "id": "super-cremosos",
            "name": "Super Cremosos",
            "priceLabel": "R$ 13,00",
            "note": "",
            "items": [
                {
                    "id": "super-cremosos-leite-trufado",
                    "name": "Leite Trufado",
                    "image": "assets/Produtos Outros/Super Cremoso - (270 ml)/super-cremoso-leite-trufado-270ml.webp",
                    "price": 13,
                    "unit": "unidade"
                },
                {
                    "id": "super-cremosos-napolitano",
                    "name": "Napolitano",
                    "image": "assets/Produtos Outros/Super Cremoso - (270 ml)/super-cremoso-napolitano-270ml.webp",
                    "price": 13,
                    "unit": "unidade"
                },
                {
                    "id": "super-cremosos-bombom-de-doce-de-leite",
                    "name": "Bombom de Doce de Leite",
                    "image": "assets/Produtos Outros/Super Cremoso - (270 ml)/super-cremoso-bombom-de-doce-de-leite-270ml.webp",
                    "price": 13,
                    "unit": "unidade"
                }
            ]
        },
        // ── CATEGORIA: Sorvete 1 L — Açaí com Leitinho ───────
        {
            "id": "sorvete-1-l-acai-com-leitinho",
            "name": "Sorvete 1 L — Açaí com Leitinho",
            "priceLabel": "R$ 35,00 • 1 L",
            "note": "",
            "items": [
                {
                    "id": "sorvete-1-l-acai-com-leitinho-acai-com-leitinho",
                    "name": "Açaí com Leitinho",
                    "image": "assets/Produtos Outros/Sorvete Pote 1L/acai-com-leitinho-1l-nawa.webp",
                    "price": 35,
                    "unit": "pote de 1 L"
                }
            ]
        },
        // ── CATEGORIA: Sorvete 1 L — Sabores especiais ───────
        {
            "id": "sorvete-1-l-sabores-especiais",
            "name": "Sorvete 1 L — Sabores especiais",
            "priceLabel": "R$ 30,00 • 1 L",
            "note": "",
            "items": [
                {
                    "id": "sorvete-1-l-sabores-especiais-pave",
                    "name": "Pavê",
                    "image": "assets/Produtos Outros/Sorvete Pote 1L/pave-nawa-1l.webp",
                    "price": 30,
                    "unit": "pote de 1 L"
                },
                {
                    "id": "sorvete-1-l-sabores-especiais-leite-trufado",
                    "name": "Leite Trufado",
                    "image": "assets/Produtos Outros/Sorvete Pote 1L/leite-trufado-nawa-1l.webp",
                    "price": 30,
                    "unit": "pote de 1 L"
                },
                {
                    "id": "sorvete-1-l-sabores-especiais-leite-com-avela",
                    "name": "Leite com Avelã",
                    "image": "assets/Produtos Outros/Sorvete Pote 1L/leite-com-avela-nawa-1l.webp",
                    "price": 30,
                    "unit": "pote de 1 L"
                },
                {
                    "id": "sorvete-1-l-sabores-especiais-delicia-de-abacaxi",
                    "name": "Delícia de Abacaxi",
                    "image": "assets/Produtos Outros/Sorvete Pote 1L/delicia-de-abacaxi-nawa-1l.webp",
                    "price": 30,
                    "unit": "pote de 1 L"
                },
                {
                    "id": "sorvete-1-l-sabores-especiais-brigadeiro-de-colher",
                    "name": "Brigadeiro de Colher",
                    "image": "assets/Produtos Outros/Sorvete Pote 1L/brigadeiro-de-colher-nawa-1l.webp",
                    "price": 30,
                    "unit": "pote de 1 L"
                },
                {
                    "id": "sorvete-1-l-sabores-especiais-chocolate-belga-crocante",
                    "name": "Chocolate Belga Crocante",
                    "image": "assets/Produtos Outros/Sorvete Pote 1L/chocolate-belga-crocante-nawa-1l.webp",
                    "price": 30,
                    "unit": "pote de 1 L"
                }
            ]
        },
        // ── CATEGORIA: Zero Açúcar ───────────────────────────
        {
            "id": "zero-acucar",
            "name": "Zero Açúcar",
            "priceLabel": "R$ 30,00",
            "note": "Volume da embalagem não informado.",
            "items": [
                {
                    "id": "zero-acucar-acai-zero-acucar",
                    "name": "Açaí Zero Açúcar",
                    "image": "assets/Produtos Outros/Sorvete Pote 1L Zero Açúcar/acai-zero-acucar-nawa-1l.webp",
                    "price": 30,
                    "unit": "unidade"
                },
                {
                    "id": "zero-acucar-chocolate-zero",
                    "name": "Chocolate Zero",
                    "image": "assets/Produtos Outros/Sorvete Pote 1L Zero Açúcar/chocolate-zero-nawa-1l.webp",
                    "price": 30,
                    "unit": "unidade"
                }
            ]
        },
        // ── CATEGORIA: Salada de frutas ──────────────────────
       {
            "id": "salada-de-frutas",
            "name": "Salada de frutas",
            "priceLabel": "R$ 10,00 / R$ 14,00",
            "note": "Frutas fresquinhas • Disponível de segunda a sábado.",
            "items": [
                {
                    "id": "salada-de-frutas",
                    "name": "Salada de frutas",
                    "image": "assets/Produtos Outros/Salada de Frutas/salada-de-frutas-pedra-mix-300ml.webp",
                    "options": [
                        {
                            "label": "300 ml",
                            "price": 10
                        }
                    ],
                    "unit": "copo"
                },
                {
                    "id": "salada-de-frutas",
                    "name": "Salada de frutas",
                    "image": "assets/Produtos Outros/Salada de Frutas/salada-de-frutas-pedra-mix-400ml.webp",
                    "options": [
                        {
                            "label": "400 ml",
                            "price": 14
                        }
                    ],
                    "unit": "copo"
                }
            ]
        },
        // ── CATEGORIA: Coberturas ────────────────────────────
        {
            "id": "coberturas",
            "name": "Coberturas",
            "priceLabel": "R$ 12,00 a R$ 15,00",
            "note": "",
            "items": [
                {
                    "id": "coberturas-chocolate",
                    "name": "Chocolate",
                    "image": "assets/Produtos Outros/Cobertura Sorvete/cobertura-chocolate-selecta-300g.webp",
                    "price": 15,
                    "unit": "unidade"
                },
                {
                    "id": "coberturas-morango",
                    "name": "Morango",
                    "image": "assets/Produtos Outros/Cobertura Sorvete/cobertura-morango-selecta-300g.webp",
                    "price": 12,
                    "unit": "unidade"
                },
                {
                    "id": "coberturas-caramelo",
                    "name": "Caramelo",
                    "image": "assets/Produtos Outros/Cobertura Sorvete/cobertura-caramelo-selecta-300g.webp",
                    "price": 12,
                    "unit": "unidade"
                }
            ]
        },
        // ── CATEGORIA: Picolé Pistache ───────────────────────
        {
            "id": "picole-pistache",
            "name": "Picolé Pistache",
            "priceLabel": "R$ 6,00",
            "note": "",
            "items": [
                {
                    "id": "picole-pistache-picole-pistache",
                    "name": "Picolé Pistache",
                    "image": "assets/Picoles Especial/picole-pistache-nawa-premium-60g.webp",
                    "price": 6,
                    "unit": "unidade"
                }
            ]
        },
        // ── CATEGORIA: Picolés especiais ─────────────────────
        {
            "id": "picoles-especiais",
            "name": "Picolés especiais",
            "priceLabel": "R$ 7,00 cada",
            "note": "",
            "items": [
                {
                    "id": "picoles-especiais-cookies",
                    "name": "Cookies",
                    "image": "assets/Picoles Especial/picole-especial-cookies-60g.webp",
                    "price": 7,
                    "unit": "unidade"
                },
                {
                    "id": "picoles-especiais-sensacao",
                    "name": "Sensação",
                    "image": "assets/Picoles Especial/picole-especial-sensacao-60g.webp",
                    "price": 7,
                    "unit": "unidade"
                },
                {
                    "id": "picoles-especiais-chocolate-zero-acucar",
                    "name": "Chocolate Zero Açúcar",
                    "image": "assets/Picoles Especial/picole-chocolate-zero-acucar-60g.webp",
                    "price": 7,
                    "unit": "unidade"
                }
            ]
        },
        // ── CATEGORIA: Batidinha de Açaí ─────────────────────
        {
            "id": "batidinha-de-acai",
            "name": "Batidinha de Açaí",
            "priceLabel": "R$ 14,00",
            "note": "Explosão de sabor!",
            "items": [
                {
                    "id": "batidinha-de-acai-batidinha-de-acai",
                    "name": "Batidinha de Açaí",
                    "image": "assets/Produtos Outros/Batidinha de Açaí/batidinha-de-acai-pedra-mix.webp",
                    "price": 14,
                    "unit": "unidade"
                }
            ]
        },
        // ── CATEGORIA: Cremosinn ─────────────────────────────
        {
            "id": "cremosinn",
            "name": "Cremosinn",
            "priceLabel": "R$ 2,00 cada",
            "note": "",
            "items": [
                {
                    "id": "cremosinn-leite-condensado",
                    "name": "Leite Condensado",
                    "image": "assets/Produtos Outros/Cremosinn-foto/cremosinn-leite-condensado.webp",
                    "price": 2,
                    "unit": "unidade"
                },
                {
                    "id": "cremosinn-acai-com-banana",
                    "name": "Açaí com Banana",
                    "image": "assets/Produtos Outros/Cremosinn-foto/cremosinn-acai-com-banana.webp",
                    "price": 2,
                    "unit": "unidade"
                },
                {
                    "id": "cremosinn-chocolate-branco",
                    "name": "Chocolate Branco",
                    "image": "assets/Produtos Outros/Cremosinn-foto/cremosinn-chocolate-branco.webp",
                    "price": 2,
                    "unit": "unidade"
                },
                {
                    "id": "cremosinn-morango",
                    "name": "Morango",
                    "image": "assets/Produtos Outros/Cremosinn-foto/cremosinn-morango.webp",
                    "price": 2,
                    "unit": "unidade"
                },
                {
                    "id": "cremosinn-blue",
                    "name": "Blue",
                    "image": "assets/Produtos Outros/Cremosinn-foto/cremosinn-blue.webp",
                    "price": 2,
                    "unit": "unidade"
                },
                {
                    "id": "cremosinn-frutas-tropicais",
                    "name": "Frutas Tropicais",
                    "image": "assets/Produtos Outros/Cremosinn-foto/cremosinn-frutas-tropicais.webp",
                    "price": 2,
                    "unit": "unidade"
                },
                {
                    "id": "cremosinn-maracuja",
                    "name": "Maracujá",
                    "image": "assets/Produtos Outros/Cremosinn-foto/cremosinn-maracuja.webp",
                    "price": 2,
                    "unit": "unidade"
                },
                {
                    "id": "cremosinn-coco",
                    "name": "Coco",
                    "image": "assets/Produtos Outros/Cremosinn-foto/cremosinn-coco.webp",
                    "price": 2,
                    "unit": "unidade"
                },
                {
                    "id": "cremosinn-graviola",
                    "name": "Graviola",
                    "image": "assets/Produtos Outros/Cremosinn-foto/cremosinn-graviola.webp",
                    "price": 2,
                    "unit": "unidade"
                },
                {
                    "id": "cremosinn-uva",
                    "name": "Uva",
                    "image": "assets/Produtos Outros/Cremosinn-foto/cremosinn-uva.webp",
                    "price": 2,
                    "unit": "unidade"
                }
            ]
        },
        // ── CATEGORIA: Água mineral ──────────────────────────
        {
            "id": "agua-mineral",
            "name": "Água mineral",
            "priceLabel": "R$ 2,00 / R$ 4,00",
            "note": "",
            "items": [
                {
                    "id": "agua-mineral-agua-mineral-500-ml",
                    "name": "Água Mineral 500 ml",
                    "image": "assets/Produtos Outros/Agua Mineral/agua-mineral-santa-joana-500ml.webp",
                    "price": 2,
                    "unit": "garrafa"
                },
                {
                    "id": "agua-mineral-agua-mineral-1-5-l",
                    "name": "Água Mineral 1,5 L",
                    "image": "assets/Produtos Outros/Agua Mineral/agua-mineral-santa-joana-1-5l.webp",
                    "price": 4,
                    "unit": "garrafa"
                }
            ]
        }
    ]
};
