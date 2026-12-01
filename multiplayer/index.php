<?php
// Acceso LAN único, conserva la sesión y el modo visitante existentes.
header('Cache-Control: no-store');
header('Location: ../fachada-1/recorrer.php?guest=1', true, 302);
exit;
