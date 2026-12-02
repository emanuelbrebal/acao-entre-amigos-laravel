<?php

return [

    // Sem SSR: o app é renderizado no cliente.
    'ssr' => [
        'enabled' => false,
    ],

    'testing' => [
        'ensure_pages_exist' => true,

        'page_paths' => [
            resource_path('js/pages'),
        ],

        'page_extensions' => ['js', 'jsx', 'ts', 'tsx'],
    ],

];
