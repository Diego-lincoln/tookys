<?php
declare(strict_types=1);
define('TOOKYS_ADMIN_CONTEXT',true);
require __DIR__.'/synk-api.php';
try{
 if(($_SERVER['REQUEST_METHOD']??'GET')!=='GET')fail('Método inválido.',405);
 $db=database();
 reply(['ok'=>true,'blocked'=>moderation_list($db)]);
}catch(Throwable $e){fail('Status de moderação indisponível.',503);}
