/* ===== Menu structure — FarmaPanel ===== */
(function (global) {
  global.MENU_SECTIONS = [
    {
      title: 'Início',
      items: [
        { label: 'Dashboard', icon: 'dashboard', href: 'dashboard.html' },
      ],
    },
    {
      title: 'Farmácia',
      items: [
        { label: 'Medicamentos', icon: 'package', href: 'medicamentos.html' },
        { label: 'Receitas Médicas', icon: 'forms', href: 'receitas.html' },
      ],
    },
    {
      title: 'Comercial',
      items: [
        { label: 'Vendas', icon: 'shopping-bag', href: 'vendas.html' },
        { label: 'Clientes', icon: 'users', href: 'clientes.html' },
        { label: 'Fornecedores', icon: 'globe', href: 'fornecedores.html' },
      ],
    },
    {
      title: 'Operações',
      items: [
        {
          label: 'Financeiro',
          icon: 'dollar',
          children: [
            { label: 'Faturamento', icon: 'dollar', href: 'invoice.html' },
            { label: 'Cobranças', icon: 'tag', href: 'billing.html' },
          ],
        },
        { label: 'Relatórios', icon: 'chart', href: 'charts.html' },
        { label: 'Caixa de entrada', icon: 'mail', href: 'inbox.html', badge: '3' },
      ],
    },
    {
      title: 'Conta',
      items: [
        { label: 'Perfil', icon: 'user', href: 'profile.html' },
        { label: 'Configurações', icon: 'settings', href: 'settings.html' },
      ],
    },
  ];
})(window);
