<!DOCTYPE html>
<html lang="pt-BR">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        @php
            $titulo = 'Ação entre Amigos: rifas digitais com compra segura';
            $descricao = 'Projeto de portfólio: rifa digital em que cada número só pode ser vendido uma vez, mesmo com compras simultâneas. Demonstração com dados fictícios.';
        @endphp

        <title inertia>{{ config('app.name', 'Ação entre Amigos') }}</title>
        <meta name="description" content="{{ $descricao }}">
        <link rel="canonical" href="{{ url('/') }}">
        <meta name="theme-color" content="#111315">

        <meta property="og:type" content="website">
        <meta property="og:locale" content="pt_BR">
        <meta property="og:title" content="{{ $titulo }}">
        <meta property="og:description" content="{{ $descricao }}">
        <meta property="og:url" content="{{ url('/') }}">
        <meta property="og:image" content="{{ url('/og.png') }}">
        <meta property="og:image:width" content="1200">
        <meta property="og:image:height" content="630">
        <meta name="twitter:card" content="summary_large_image">

        @viteReactRefresh
        @vite(['resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        @inertiaHead
    </head>
    <body class="bg-white font-sans text-slate-900 antialiased">
        @inertia
    </body>
</html>
