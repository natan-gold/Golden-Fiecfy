<?php

use App\Models\FaixaMusical;
use App\Support\ArtistaDemo;
use App\Support\PlaylistDemo;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/minha-musica', function () {
    $musica1 = new FaixaMusical('Boheian', 'Rhapsody');

    return response()->json($musica1);
});

Route::get('/teste', function () {
    return [
        'sistema' => 'API Clone do Spotify',
        'versão' => '1.0',
        'status' => 'conectado',
    ];
});

Route::get('/ex3', function () {
    $artista1 = new ArtistaDemo('Billie Jean', 'Pop', 10000000, 'Michael Jackson', 'Bad, Smooth Criminal, Remember the Time...');
    $artista2 = new ArtistaDemo('Sicko Mode', 'Trap', 10000, 'Travis Scott', 'FEIN, Goosebumps, Hight In The Room...');
    $artista3 = new ArtistaDemo('Negro Drama', 'Rap', 1000000, 'Racionais Mcs', 'Diário de um detento, Um Homem na Estrada, O Mágico de OZ...');

    return response()->json([$artista1, $artista2, $artista3]);
});

Route::get('/ex5', function () {
    $playlist1 = new PlaylistDemo('Billie Jean', 'Michael Jackson', 'Bad, Smooth Criminal, Remember the Time...');
    $playlist2 = new PlaylistDemo('Sicko Mode', 'Travis Scott', 'FEIN, Goosebumps, Hight In The Room...');
    $playlist3 = new PlaylistDemo('Negro Drama', 'Racionais Mcs', 'Diário de um detento, Um Homem na Estrada, O Mágico de OZ...');

    return response()->json([$playlist1, $playlist2, $playlist3]);
});

Route::get('/caos', function () {
    $aumentarOuvintes = function (int $quantidade): int {
        return $quantidade + 1000;
    };

    return $aumentarOuvintes(1000000);
});


