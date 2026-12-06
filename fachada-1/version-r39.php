<?php
header('Content-Type: text/plain; charset=utf-8');header('Cache-Control: no-store');
echo "SENATI WORLD — Atrio R39\n";
$source=__DIR__.'/src/senati-atrio.js';$entry=__DIR__.'/public/assets/multiplayer-three.js';
$src=is_file($source)&&strpos(file_get_contents($source),'ATRIO-R39')!==false;
$ok=false;if(is_file($entry)){preg_match_all('~["\'](\./chunks/[^"\']+\.js)["\']~',file_get_contents($entry),$m);foreach($m[1] as $chunk){$f=dirname($entry).'/'.substr($chunk,2);if(is_file($f)&&strpos(file_get_contents($f),'ATRIO-R39')!==false)$ok=true;}}
echo 'Fuente: '.($src?'ATRIO-R39':'ANTIGUA O AUSENTE')."\n";
echo 'Modelo compilado: '.($ok?'ATRIO-R39':'ANTIGUO O AUSENTE')."\n";
echo $src&&$ok?"ESTADO: R39 LISTA\n":"ESTADO: ACTUALIZAR O COMPILAR\n";
