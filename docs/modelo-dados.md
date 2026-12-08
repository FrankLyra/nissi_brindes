# Modelo de dados proposto

Este documento é uma proposta para as próximas fases; ainda não há banco de dados ou migrações.

- Produto: nome, descrição, categoria, formato, acabamentos, preço em centavos, disponibilidade, peso e dimensões opcionais, ativo.
- Imagem de produto: URL, texto alternativo e ordem.
- Faixa de preço: produto, quantidade mínima e preço unitário em centavos.
- Cliente: nome, e-mail e telefone; conta opcional.
- Endereço: destinatário, CEP, logradouro, número, complemento, bairro, cidade e UF.
- Design personalizado: formato, acabamento, JSON do editor, URLs da arte de produção e prévia, confirmação de direitos.
- Pedido: cliente ou convidado, endereço de entrega, status, subtotal, frete opcional, método de envio opcional, status de pagamento, rastreio opcional e datas.
- Item de pedido: produto ou design, nome e preço registrados no momento do pedido, quantidade, peso e dimensões opcionais.
- Orçamento: contato, descrição, quantidade, status e data.
- Pagamento e envio: referências e estados dos serviços externos, opcionais até integração.

Valores monetários devem usar centavos inteiros. Dados comerciais, retenção e relações finais serão definidos nas fases pertinentes.
