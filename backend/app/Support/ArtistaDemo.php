<?php

namespace App\Support;

class ArtistaDemo
{
    public string $nome;
    public string $estilo;
    public int $ouvintesMensais;
    public string $criador;
    public string $musicas;

    public function __construct(string $nomeDesejado, string $estiloDesejado, int $ouvintesDoArtista, string $criadorDesejado, string $musicasDesejadas)
    {
        $this->nome = $nomeDesejado;
        $this->estilo = $estiloDesejado;
        $this->ouvintesMensais = $ouvintesDoArtista;
        $this->criador = $criadorDesejado;
        $this->musicas = $musicasDesejadas;
    }

    public function informacoes(): string
    {
        return $this->nome.' - '.$this->estilo.' - '.$this->criador.' - '.$this->musicas;
    }

    public function isFamoso(): bool
    {
        return $this->ouvintesMensais >= 1000000;
    }
}
