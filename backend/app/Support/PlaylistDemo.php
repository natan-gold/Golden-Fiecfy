<?php

namespace App\Support;

class PlaylistDemo
{
    public string $nomes;
    public string $criador;
    public string $musicas;

    public function __construct(string $nomeDesejado, string $criadorDesejado, string $musicasDesejadas)
    {
        $this->nomes = $nomeDesejado;
        $this->criador = $criadorDesejado;
        $this->musicas = $musicasDesejadas;
    }

    public function informacoes(): string
    {
        return $this->nomes.' - '.$this->criador.' - '.$this->musicas;
    }
}
