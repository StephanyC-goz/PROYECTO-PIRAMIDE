<?php
require __DIR__.'/../config/database.php';
$q=db()->prepare('INSERT INTO users(full_name,email,password_hash,role,is_active) VALUES(?,?,?,?,1)');
foreach(['admin'=>'admin','student'=>'alumno','visitor'=>'visitante'] as $id=>$role)$q->execute(['Portal '.$id,'r49-'.$id.'@example.test',password_hash('CI-only-r49!',PASSWORD_DEFAULT),$role]);
