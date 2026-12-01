<?php
// SENATI WORLD V25: usa la sesión y los roles del acceso grupal.
require_once __DIR__.'/config/auth.php';
auth_session();
$mpAccount=auth_user();
if(!isset($_GET['mp']) && isset($_GET['guest']) && !$mpAccount){
    $_SESSION['guest_user']=['full_name'=>'Visitante','role'=>'visitante','is_active'=>1];
}
$mpCurrent=$mpAccount ?: ($_SESSION['guest_user']??null);
if(!$mpCurrent){
    if(isset($_GET['mp'])){http_response_code(401);header('Content-Type: application/json; charset=utf-8');echo json_encode(['ok'=>false,'error'=>'Sesión finalizada. Vuelve a iniciar sesión o entra como visitante.']);exit;}
    header('Location: login.php');exit;
}
$mpRole=($mpCurrent['role']??'visitante')==='admin'?'admin':(($mpCurrent['role']??'visitante')==='alumno'?'student':'visitor');
$mpName=(string)($mpCurrent['full_name']??'Visitante');
$mpName=function_exists('mb_substr')?mb_substr($mpName,0,24,'UTF-8'):substr($mpName,0,24);
$mpCsrf=csrf_token();
session_write_close();

// Cambia estos valores si tu instalación de Laragon usa otras credenciales.
function worldDB(){
    $host=getenv('SENATI_DB_HOST')?:'127.0.0.1'; $port=getenv('SENATI_DB_PORT')?:'3306';
    $user=getenv('SENATI_DB_USER')?:'root'; $pass=getenv('SENATI_DB_PASS')?:'';
    $pdo=new PDO("mysql:host=$host;port=$port;charset=utf8mb4",$user,$pass,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_EMULATE_PREPARES=>false]);
    try{$pdo->exec('USE senati_world');$pdo->query('SELECT 1 FROM world_room r LEFT JOIN world_profiles p ON 1=0 LEFT JOIN world_friends f ON 1=0 WHERE r.id=1');return $pdo;}catch(PDOException $e){}
    $pdo->exec('CREATE DATABASE IF NOT EXISTS senati_world CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');$pdo->exec('USE senati_world');
    $pdo->exec('CREATE TABLE IF NOT EXISTS world_room (id INT PRIMARY KEY, data LONGTEXT NOT NULL) ENGINE=InnoDB');
    $pdo->exec("INSERT IGNORE INTO world_room (id,data) VALUES (1,'{}')");
    $pdo->exec('CREATE TABLE IF NOT EXISTS world_profiles (id CHAR(64) PRIMARY KEY, avatar LONGTEXT NOT NULL, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP) ENGINE=InnoDB');
    $pdo->exec('CREATE TABLE IF NOT EXISTS world_friends (a CHAR(64) NOT NULL,b CHAR(64) NOT NULL,PRIMARY KEY(a,b)) ENGINE=InnoDB');
    return $pdo;
}
if (isset($_GET['mp'])) {
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    function answer($data,$status=200){http_response_code($status);echo json_encode($data,JSON_INVALID_UTF8_SUBSTITUTE);exit;}
    // Moderación en el servidor: nunca se difunde el texto sin filtrar.
    function cleanChat($text){
        $pattern='~(?<![\p{L}\p{N}])(?:m[ií1][eé3]rd[aá4]s?|p[uú][t7][aá4oó0]s?|c[aá4]br[oó0]n(?:es|a|as)?|c[aá4]r[aá4]j[oó0]s?|j[oó0]d[eé3]r|j[oó0]d[ií1]d[oóaá]s?|p[eé3]nd[eé3]j[oóaá]s?|imb[eé3]c[ií1]l(?:es)?|id[ií1][oó0]t[aá4]s?|est[uú]pid[oóaá]s?|cojud[oóaá]s?|huev[oó0]n(?:es|a|as)?|we[oó0]n(?:es|a|as)?|conch[aá4]sum[aá4]dre|concha\s+de\s+tu\s+madre|h[ií1]j[oóaá]s?\s+de\s+p[uú]t[aá4]|ctm|hdp|ptm|fuck(?:ing|er)?|shit|bitch|asshole)(?![\p{L}\p{N}])~iu';
        return preg_replace($pattern,'***',$text)??'';
    }
    if ($_SERVER['REQUEST_METHOD']!=='POST') answer(['ok'=>false,'error'=>'Usa POST'],405);
    $raw=file_get_contents('php://input',false,null,0,131072);
    $in=json_decode($raw,true);
    if (!is_array($in) || !is_string($in['token']??null) || !preg_match('/^[a-f0-9]{32}$/D',$in['token'])) answer(['ok'=>false,'error'=>'Identificador inválido'],400);
    $id=hash('sha256',$in['token']);
    try{$db=worldDB();}catch(Throwable $e){answer(['ok'=>false,'error'=>'MySQL no disponible. Inicia MySQL en Laragon y revisa las credenciales.'],503);}
    $profileToken=$in['profileToken']??$in['token'];
    if(!is_string($profileToken)||!preg_match('/^[a-f0-9]{32}$/D',$profileToken))answer(['ok'=>false,'error'=>'Perfil inválido'],400);
    $profile=hash('sha256','profile:'.$profileToken);
    try{if(($in['action']??'')==='loadProfile'){$q=$db->prepare('SELECT avatar FROM world_profiles WHERE id=?');$q->execute([$profile]);$v=$q->fetchColumn();answer(['ok'=>true,'avatar'=>$v?json_decode($v,true):null]);}
    $roomId=($in['scenario']??'piramide')==='aula'?2:1;
    if(($in['action']??'')==='report'){
      $target=$in['target']??'';$reason=$in['reason']??'';if(!is_string($target)||!preg_match('/^[a-f0-9]{64}$/D',$target)||$target===$id||!is_string($reason)||!in_array($reason,['acoso','insultos','conducta'],true))answer(['ok'=>false,'error'=>'Reporte inválido'],400);
      $q=$db->prepare('SELECT data FROM world_room WHERE id=?');$q->execute([$roomId]);$rs=json_decode($q->fetchColumn()?:'{}',true);if(!isset($rs['players'][$id],$rs['players'][$target]))answer(['ok'=>false,'error'=>'Jugador no disponible'],404);
      $db->exec('CREATE TABLE IF NOT EXISTS world_reports (id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY, reporter CHAR(64) NOT NULL, target CHAR(64) NOT NULL, reason VARCHAR(24) NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, INDEX report_lookup(reporter,target,created_at)) ENGINE=InnoDB');
      $q=$db->prepare('SELECT id FROM world_reports WHERE reporter=? AND target=? AND created_at>NOW()-INTERVAL 10 MINUTE LIMIT 1');$q->execute([$profile,$rs['players'][$target]['profile']]);if(!$q->fetchColumn()){$q=$db->prepare('INSERT INTO world_reports(reporter,target,reason) VALUES(?,?,?)');$q->execute([$profile,$rs['players'][$target]['profile'],$reason]);}answer(['ok'=>true]);
    }
    $db->beginTransaction();$db->prepare("INSERT IGNORE INTO world_room (id,data) VALUES (?,'{}')")->execute([$roomId]);$rq=$db->prepare('SELECT data FROM world_room WHERE id=? FOR UPDATE');$rq->execute([$roomId]);$room=json_decode($rq->fetchColumn(),true);if(!is_array($room))$room=[];
    $players=$room['players']??[];$messages=$room['messages']??[];$doorOpen=(bool)($room['door']??false);$lastDoor=$room['lastDoor']??'';
    if(!is_array($players))$players=[];if(!is_array($messages))$messages=[];
    $now=microtime(true);foreach($players as $k=>$v)if(($v['seen']??0)<$now-20)unset($players[$k]);
    $signals=array_values(array_filter($room['signals']??[],fn($v)=>($v['at']??0)>$now-35 && isset($players[$v['to']],$players[$v['from']])));
    $events=array_values(array_filter($room['events']??[],fn($e)=>($e['at']??0)>$now-45));
    $trips=$room['trips']??[];if(!is_array($trips))$trips=[];
    foreach($trips as $tk=>$trip){if(($trip['arrive']??0)<$now-60)unset($trips[$tk]);}
    $groups=$room['groups']??[];foreach($groups as $k=>$g)if(!isset($players[$k]))unset($groups[$k]);
    $doors=$room['classDoors']??[];if(!is_array($doors))$doors=[];
    $error=null;
    if(($in['action']??'')==='leave')unset($players[$id]);
    else if(!isset($players[$id]) && count($players)>=40)$error='Sala llena (40 plazas)';
    else {
        $a=$in['avatar']??[];if(!is_array($a))$a=[];
        $choice=function($k,$list,$def)use($a){return in_array($a[$k]??null,$list,true)?$a[$k]:$def;};
        $hex=function($k,$def)use($a){return is_string($a[$k]??null)&&preg_match('/^#[0-9a-fA-F]{6}$/D',$a[$k])?$a[$k]:$def;};
        $num=function($v,$min,$max,$def=0){return is_numeric($v)?max($min,min($max,(float)$v)):$def;};
        $name=is_string($a['name']??null)?trim($a['name']):'';
        $name=preg_replace('/[\x00-\x1f\x7f]/u','',$name)??'';$name=function_exists('mb_substr')?mb_substr($name,0,24,'UTF-8'):substr($name,0,72);
        $model=$choice('model',['male','female'],'male');

        $avatar=['name'=>cleanChat($name)?:'Jugador','program'=>'','studentRole'=>$mpRole,'model'=>$model,'skin'=>$hex('skin','#e9b28b'),'hair'=>$hex('hair','#533424'),'eye'=>$hex('eye','#5f4433'),'hairStyle'=>$model==='male'?$choice('hairStyle',['short','fade','crew','spiky'],'short'):$choice('hairStyle',['wavy','long','ponytail'],'long'),'expression'=>$choice('expression',['neutral','happy','surprised','serious','wink'],'happy'),'outfit'=>$choice('outfit',['senati','casual'],'senati'),'jacket'=>$choice('jacket',['none','light','hoodie'],'none'),'shoesType'=>$choice('shoesType',['shoes','sneakers','sport'],'shoes'),'heightScale'=>$num($a['heightScale']??1,.9,1.12,1),'eyeSize'=>$choice('eyeSize',['small','normal','large'],'normal'),'browStyle'=>$choice('browStyle',['natural','straight','arched'],'natural'),'shirtColor'=>$hex('shirtColor','#0d56b6'),'pantColor'=>$hex('pantColor','#2a2e39'),'shoeColor'=>$choice('shoeColor',['default','black','white','brown'],'default'),'tie'=>$choice('tie',['on','off'],'on'),'backpack'=>!empty($a['backpack'])];
        $players[$id]=['id'=>$id,'avatar'=>$avatar,'x'=>$num($in['x']??0,-220,220),'z'=>$num($in['z']??5,-220,220,5),'y'=>$num($in['y']??0,-20,100),'floor'=>(int)$num($in['floor']??0,0,5),'yaw'=>$num($in['yaw']??0,-100000,100000),'anim'=>in_array($in['anim']??'', ['idle','walk','run','jump','sit','wave','clap','dance','raise','cross','type','handshake','highfive'],true)?$in['anim']:'idle','speed'=>$num($in['speed']??0,0,5),'jumpStage'=>in_array($in['jumpStage']??'', ['prep','air','land'],true)?$in['jumpStage']:'','jumpProgress'=>$num($in['jumpProgress']??0,0,1),'jumpHeight'=>$num($in['jumpHeight']??0,0,2),'crouch'=>!empty($in['crouch']),'seen'=>$now,'speaking'=>!empty($in['speaking']),'voiceLevel'=>!empty($in['speaking'])?$num($in['voiceLevel']??0,0,1):0,'status'=>in_array($in['status']??'', ['online','busy','lab','call','afk'],true)?$in['status']:'online','typing'=>!empty($in['typing']),'typingMode'=>in_array($in['typingMode']??'', ['global','near','private','group'],true)?$in['typingMode']:'global','typingTo'=>is_string($in['typingTo']??null)?$in['typingTo']:'','reaction'=>in_array($in['reaction']??'', ['👍','👏','😂','😮','❤️'],true)?$in['reaction']:'','reactionId'=>is_string($in['reactionId']??null)?substr($in['reactionId'],0,32):''];
        $players[$id]['profile']=$profile;
        $seat=is_string($in['seat']??null)?$in['seat']:'';
        if(!preg_match('/^[0-5]:[0-9]{1,3}$/D',$seat)||!str_starts_with($seat,$players[$id]['floor'].':')||!in_array($players[$id]['anim'],['sit','type'],true))$seat='';
        if($seat!==''){foreach($players as $pid=>$other){if($pid!==$id&&($other['seat']??'')===$seat){$seat='';break;}}}
        $players[$id]['seat']=$seat;
        $tripResult=null;$liftError=null;$lift=$in['lift']??null;
        if(is_array($lift)&&is_string($lift['nonce']??null)&&preg_match('/^[a-f0-9]{32}$/D',$lift['nonce'])&&in_array($lift['id']??'', ['ascensor-A','ascensor-B'],true)){
            $from=$players[$id]['floor'];$dest=(int)$num($lift['dest']??$from,0,5,$from);$key=$lift['id'].':'.$from;$existing=$trips[$key]??null;$busyElsewhere=false;foreach($trips as $otherKey=>$otherTrip)if($otherKey!==$key&&$otherTrip['id']===$lift['id']&&$otherTrip['arrive']>$now)$busyElsewhere=true;
            if($existing&&isset($existing['members'][$id])&&$existing['members'][$id]===$lift['nonce']){$tripResult=$existing;}
            elseif($busyElsewhere||($existing&&$existing['arrive']>$now&&($existing['depart']<=$now||$existing['to']!==$dest||count($existing['members'])>=4))){$liftError='Ascensor ocupado: espera el siguiente viaje.';}
            elseif($dest!==$from&&$seat===''){
                if(!$existing||$existing['arrive']<=$now){$depart=$now+5;$existing=['id'=>$lift['id'],'from'=>$from,'to'=>$dest,'depart'=>$depart,'arrive'=>$depart+2+abs($dest-$from)*1.1,'members'=>[]];}
                $existing['members'][$id]=$lift['nonce'];$trips[$key]=$existing;$tripResult=$existing;
            }
        }
        if(!$tripResult){foreach($trips as $trip){if(isset($trip['members'][$id])&&($trip['arrive']??0)>$now-1){$tripResult=$trip;break;}}}
        if($tripResult&&$now>=$tripResult['depart']&&$now<$tripResult['arrive'])$players[$id]['seat']='';

        if(($room['players'][$id]['avatar']??null)!=$avatar||($room['players'][$id]['profile']??null)!==$profile||!empty($in['saveProfile'])){
            $q=$db->prepare('INSERT INTO world_profiles(id,avatar) VALUES(?,?) ON DUPLICATE KEY UPDATE avatar=VALUES(avatar)');$q->execute([$profile,json_encode($avatar,JSON_INVALID_UTF8_SUBSTITUTE)]);
        }
        $social=$in['social']??null;
        if(is_array($social)&&is_string($social['nonce']??null)&&preg_match('/^[a-f0-9]{32}$/D',$social['nonce'])){
            $eid=hash('sha256',$id.$social['nonce']);$type=$social['type']??'';$to=$social['to']??'';
            if(!in_array($eid,array_column($events,'id'),true)){
                if($type==='leavegroup'){unset($groups[$id]);}
                elseif($type==='accept'||$type==='decline'){
                    foreach($events as &$ev){if($ev['id']!==($social['request']??'')||$ev['to']!==$id||!empty($ev['answered']))continue;$ev['answered']=true;$from=$ev['from'];$kind=$ev['type'];
                        if(!isset($players[$from]))break;
                        $ok=$type==='accept';if(in_array($kind,['handshake','highfive','dance'],true)&&(abs($players[$id]['y']-$players[$from]['y'])>2.5||hypot($players[$id]['x']-$players[$from]['x'],$players[$id]['z']-$players[$from]['z'])>2.8))$ok=false;
                        if($ok&&in_array($kind,['handshake','highfive'],true)&&hypot($players[$id]['x']-$players[$from]['x'],$players[$id]['z']-$players[$from]['z'])>1.65)$ok=false;
                        if($ok&&$kind==='friend'){$a=$profile;$b=$players[$from]['profile'];if($a!==$b){$pair=[$a,$b];sort($pair);$q=$db->prepare('INSERT IGNORE INTO world_friends(a,b) VALUES(?,?)');$q->execute($pair);}}
                        if($ok&&$kind==='group'){$g=$groups[$from]??$from;$groups[$from]=$g;$groups[$id]=$g;}
                        $result=['id'=>$eid,'from'=>$from,'to'=>$id,'type'=>'result','kind'=>$kind,'ok'=>$ok,'at'=>$now,'start'=>$now+1.15];break;
                    }unset($ev);if(isset($result))$events[]=$result;
                }elseif(is_string($to)&&isset($players[$to])&&$to!==$id&&in_array($type,['friend','group','meet','talk','handshake','highfive','dance'],true)){
                    $events[]=['id'=>$eid,'from'=>$id,'to'=>$to,'type'=>$type,'at'=>$now,'answered'=>false];
                }
            }
        }
        $events=array_slice($events,-250);
        $acks=is_array($in['voiceAck']??null)?array_slice($in['voiceAck'],0,150):[];
        $signals=array_values(array_filter($signals,fn($v)=>!($v['to']===$id&&in_array($v['id'],$acks,true))));
        $out=is_array($in['voiceSignals']??null)?array_slice($in['voiceSignals'],0,30):[];
        foreach($out as $sig){if(!is_array($sig))continue;$to=$sig['to']??'';$nonce=$sig['id']??'';$payload=$sig['payload']??null;
            if(!is_string($to)||!isset($players[$to])||$to===$id||!is_string($nonce)||!preg_match('/^[a-f0-9]{32}$/D',$nonce)||!is_array($payload)||strlen(json_encode($payload))>16000)continue;
            if(!in_array($payload['type']??null,['offer','answer','candidate'],true))continue;
            $sid=hash('sha256',$id.$nonce);if(!in_array($sid,array_column($signals,'id'),true))$signals[]=['id'=>$sid,'from'=>$id,'to'=>$to,'payload'=>$payload,'at'=>$now];
        }
        $signals=array_slice($signals,-1800);
        $doorEvent=$in['doorEvent']??'';
        if(is_string($doorEvent)&&preg_match('/^[a-f0-9]{32}$/D',$doorEvent)&&$doorEvent!==$lastDoor&&$players[$id]['floor']===0){$doorOpen=!$doorOpen;$lastDoor=$doorEvent;}
        $dc=$in['classDoor']??null;
        if(is_array($dc)&&is_string($dc['id']??null)&&preg_match('/^[A-Za-z0-9_-]{1,70}$/D',$dc['id'])&&is_string($dc['nonce']??null)&&preg_match('/^[a-f0-9]{32}$/D',$dc['nonce'])&&isset($dc['floor'])&&(int)$dc['floor']===$players[$id]['floor']){
            $dk=$players[$id]['floor'].':'.$dc['id'];
            if(($doors[$dk]['nonce']??'')!==$dc['nonce']&&(isset($doors[$dk])||count($doors)<500))$doors[$dk]=['open'=>!empty($dc['open']),'nonce'=>$dc['nonce']];
        }
        $m=$in['message']??null;
        if(is_array($m)&&is_string($m['nonce']??null)&&preg_match('/^[a-f0-9]{32}$/D',$m['nonce'])&&is_string($m['text']??null)){
            $mid=hash('sha256',$id.$m['nonce']);$exists=false;foreach($messages as $v)if($v['id']===$mid){$exists=true;break;}
            $text=trim(preg_replace('/[\x00-\x1f\x7f]/u','',$m['text'])??'');$text=function_exists('mb_substr')?mb_substr($text,0,160,'UTF-8'):substr($text,0,160);
            $text=cleanChat($text);$mode=in_array($m['mode']??null,['global','near','private','group'],true)?$m['mode']:'global';$to=$m['to']??'';$recipients=[];
            if($mode==='private'&&is_string($to)&&isset($players[$to]))$recipients=[$id,$to];
            if($mode==='group'&&isset($groups[$id])){foreach($groups as $pid=>$gid)if($gid===$groups[$id]&&isset($players[$pid]))$recipients[]=$pid;}
            if($mode==='near'){foreach($players as $pid=>$v)if(abs($v['y']-$players[$id]['y'])<2.5&&hypot($v['x']-$players[$id]['x'],$v['z']-$players[$id]['z'])<=5)$recipients[]=$pid;}
            if(!$exists&&$text!==''&&(in_array($mode,['global','near'],true)||$recipients))$messages[]=['id'=>$mid,'sender'=>$id,'name'=>$avatar['name'],'text'=>$text,'mode'=>$mode,'recipients'=>$recipients,'at'=>$now];
        }
    }
    $messages=array_slice(array_values(array_filter($messages,fn($v)=>($v['at']??0)>$now-300)),-120);
    if(!$players){$messages=[];$doorOpen=false;$lastDoor='';$events=[];$groups=[];$trips=[];$doors=[];}
    $q=$db->prepare('UPDATE world_room SET data=? WHERE id=?');$q->execute([json_encode(['players'=>$players,'messages'=>$messages,'door'=>$doorOpen,'lastDoor'=>$lastDoor,'signals'=>$signals,'events'=>$events,'groups'=>$groups,'trips'=>$trips,'classDoors'=>$doors],JSON_INVALID_UTF8_SUBSTITUTE),$roomId]);$db->commit();
    $q=$db->prepare('SELECT a,b FROM world_friends WHERE a=? OR b=?');$q->execute([$profile,$profile]);$friends=[];foreach($q->fetchAll(PDO::FETCH_ASSOC) as $pair)$friends[]=$pair['a']===$profile?$pair['b']:$pair['a'];
    if($error)answer(['ok'=>false,'error'=>$error],409);
    $me=$players[$id]??null;unset($players[$id]);foreach($players as &$p){if(($p['typingMode']??'')==='group')$p['typing']=false;if($p['typingMode']==='private'&&$p['typingTo']!==$id)$p['typing']=false;if($p['typingMode']==='near'&&(!$me||abs($p['y']-$me['y'])>2.5||hypot($p['x']-$me['x'],$p['z']-$me['z'])>5))$p['typing']=false;unset($p['typingMode'],$p['typingTo']);}unset($p);$visible=[];foreach($messages as $m)if($m['mode']==='global'||in_array($id,$m['recipients'],true)){unset($m['recipients']);$visible[]=$m;}
    foreach($players as &$p){$p['friend']=in_array($p['profile']??'', $friends,true);$p['group']=isset($groups[$id],$groups[$p['id']])&&$groups[$id]===$groups[$p['id']];unset($p['profile']);}unset($p);
    answer(['ok'=>true,'players'=>array_values($players),'self'=>$id,'messages'=>$visible,'door'=>$doorOpen,'classDoors'=>$doors,'voiceSignals'=>array_values(array_filter($signals,fn($v)=>$v['to']===$id)),'events'=>array_values(array_filter($events,fn($v)=>$v['to']===$id||($v['type']==='result'&&$v['from']===$id))),'inGroup'=>isset($groups[$id]),'seat'=>$me['seat']??'','trip'=>$tripResult??null,'liftError'=>$liftError??null,'serverTime'=>$now,'lifts'=>array_values(array_map(fn($t)=>['id'=>$t['id'],'from'=>$t['from'],'to'=>$t['to'],'depart'=>$t['depart'],'arrive'=>$t['arrive'],'count'=>count($t['members'])],array_filter($trips,fn($t)=>$t['arrive']>$now)))]);
    }catch(Throwable $e){if($db->inTransaction())$db->rollBack();answer(['ok'=>false,'error'=>'No se pudo guardar la sala MySQL'],500);}
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>SENATI · 3D | Explora el edificio — V32 Multiplayer</title>
<style>
  :root{
    --bg:#07182f;
    --panel:#122844;
    --panel2:#0d2038;
    --line:#4f77a5;
    --text:#eaf3ff;
    --muted:#9db5d3;
    --accent:#1ec8ff;
    --accent2:#ffd54b;
  }
  *{box-sizing:border-box}
  body{margin:0;background:radial-gradient(circle at 20% 20%, #163a64, #07182f 58%);color:var(--text);font-family:Arial,Helvetica,sans-serif}
  #app{display:grid;grid-template-columns:340px 1fr;min-height:100vh;gap:14px;padding:14px}
  .panel{background:linear-gradient(180deg,var(--panel),var(--panel2));border:1px solid rgba(140,180,235,.35);border-radius:18px;box-shadow:0 10px 30px rgba(0,0,0,.24)}
  #left{padding:16px;overflow:auto;max-height:calc(100vh - 28px)}
  #right{position:relative;overflow:hidden}
  h1{font-size:28px;margin:0;font-style:italic;letter-spacing:-.8px}
  h1 span{color:var(--accent2)}
  .sub{font-size:11px;letter-spacing:2px;color:#86b9f1;font-weight:700;margin-bottom:6px}
  .section{margin-top:14px;padding-top:12px;border-top:1px solid rgba(255,255,255,.07)}
  .grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  label{display:block;font-size:12px;color:var(--muted);margin-bottom:5px}
  select,input[type="range"],input[type="text"]{width:100%;padding:10px;border-radius:10px;border:1px solid #46678d;background:#0d1e35;color:#fff;outline:none}
  input[type="checkbox"]{transform:translateY(1px)}
  .swatches{display:flex;flex-wrap:wrap;gap:7px}
  .swatches button{width:28px;height:28px;border-radius:50%;border:2px solid rgba(255,255,255,.35);cursor:pointer;padding:0}
  .swatches button.active{outline:2px solid var(--accent2);outline-offset:2px}
  .toggle{display:flex;gap:6px;flex-wrap:wrap}
  .toggle button,.anims button{padding:9px 10px;border-radius:10px;border:1px solid #57779e;background:#183357;color:#fff;cursor:pointer;font-weight:700}
  .toggle button.active,.anims button.active{border-color:var(--accent2);color:var(--accent2)}
  .row{display:flex;align-items:center;gap:8px;justify-content:space-between;margin:8px 0}
  .tiny{font-size:11px;color:var(--muted);line-height:1.5}
  .pill{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:999px;background:#0d2544;border:1px solid rgba(255,255,255,.08);font-size:11px;color:#cbe0fa}
  #viewport{position:absolute;inset:0}
  #viewport canvas{display:block;width:100%;height:100%}
  #hud{position:absolute;left:14px;top:14px;display:grid;gap:10px;pointer-events:none}
  #hud .card{min-width:190px;max-width:235px;padding:14px;border-radius:16px;background:rgba(13,31,54,.92);border:1px solid rgba(119,156,201,.4);backdrop-filter:blur(6px)}
  #hud .btnbar{margin:10px 0 0;display:grid;justify-items:start;gap:8px}
  .btnbar{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
  .btnbar button{pointer-events:auto}
  .bigbtn{background:linear-gradient(90deg,var(--accent),#3d79ff);border:0;color:#fff;font-weight:900;padding:12px 14px;border-radius:12px;cursor:pointer}
  .bigbtn.yellow{background:linear-gradient(90deg,#ffd54b,#ffb300);color:#14243b}
  #nameTag{position:absolute;right:14px;top:14px;padding:12px 14px;border-radius:14px;background:rgba(13,31,54,.92);border:1px solid rgba(119,156,201,.4);font-weight:700}
  #footerBar{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);display:flex;gap:8px;align-items:center;padding:10px 14px;border-radius:18px;background:rgba(13,31,54,.92);border:1px solid rgba(119,156,201,.4);min-width:min(760px,88%);justify-content:space-between}
  #footerBar .leftinfo{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
  .animeBadge{display:inline-flex;align-items:center;gap:6px;padding:7px 10px;border-radius:999px;background:#18345b;color:#dbe9ff;font-size:11px}
  .rangeVal{font-size:12px;color:#dce9fb;font-weight:700}
  @media (max-width:980px){#app{grid-template-columns:1fr}#left{max-height:none}#right{min-height:680px}}

  [hidden]{display:none!important}
  #app.playing{display:block;padding:0;height:100dvh;min-height:0}
  #app.playing #left,#app.playing #hud,#app.playing #footerBar{display:none}
  #app.playing #right{height:100%;min-height:0;border:0;border-radius:0}
  #gameHUD{position:absolute;top:16px;left:16px;width:245px;display:grid;gap:12px;pointer-events:none}
  #gameHUD .card{background:#13263bea;border:1px solid #547594;border-radius:16px;padding:16px}
  #gameHUD button{pointer-events:auto;font-size:12px;padding:10px}
  #mapGame{display:block;width:100%;background:#0b1d2c;border-radius:8px;margin:12px 0 6px}
  #gameHUD kbd{font:700 11px monospace;background:#29445f;padding:3px 5px;border-radius:4px;color:#eaf3ff}
  #gameHUD .controls{font-size:12px;line-height:2.15;color:#c5d8ee}
  #gameHint{position:absolute;bottom:20px;left:50%;transform:translateX(-50%);background:#13263bee;border:1px solid #547594;border-radius:10px;padding:12px 16px;text-align:center;font-size:13px;pointer-events:none}
  #crossGame{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-size:22px;text-shadow:0 1px 3px #000;pointer-events:none}
  #goPlay{width:100%;font-size:15px;margin:10px 0 0}
  #gameMode{font-size:13px;color:#a6c7e9;margin-top:5px}
  @media(max-width:720px){#gameHUD{width:160px;left:8px;top:8px}#gameHUD .card{padding:9px}#gameHUD .controls{font-size:10px}#gameHUD kbd{font-size:9px}#gameHint{bottom:8px;max-width:75%}}

#worldTools{position:absolute;right:14px;top:126px;width:300px;z-index:5;color:#edf6ff;font-size:13px;filter:drop-shadow(0 12px 20px #05152c55)}
#worldTools button,#worldTools select,#worldTools input{font:inherit}#worldTools button{cursor:pointer;color:#e6f3ff;background:#203c5c;border:1px solid #41658a;border-radius:9px;padding:9px;font-weight:700}#worldTools button:hover,#worldTools button.sel{background:#256bb0;border-color:#76c7ff}#worldTools button:disabled{opacity:.4;cursor:default}
.worldbar{display:flex;justify-content:space-between;align-items:center;background:#11283fee;border:1px solid #587b9c;border-radius:13px;padding:10px;letter-spacing:1px;font-weight:bold}.worldbar b{color:#ffd54b}.worldtabs{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin:6px 0}.worldtabs button{font-size:11px!important;padding:9px 3px!important}.worldpane{background:#10263df5;border:1px solid #4c6b8c;border-radius:13px;padding:12px}.worldpane h3{font-size:13px;margin:0 0 10px;color:#9dd5ff}.chatlog{height:170px;overflow:auto;overflow-wrap:anywhere;display:flex;flex-direction:column;gap:8px;margin-bottom:8px}.chatline{background:#1c3550;padding:7px;border-radius:8px;font-size:12px}.chatline b{color:#9dd5ff}.chatline small{color:#b2c4d6}.chatcontrols{display:flex;gap:5px;margin:5px 0}.chatcontrols select{min-width:0;padding:7px!important}.chatcontrols input{min-width:0}.worldlist{max-height:230px;overflow:auto}.peerrow{display:flex;align-items:center;gap:7px;border-bottom:1px solid #314962;padding:8px 0}.peerrow span{flex:1;min-width:0;overflow-wrap:anywhere}.peerrow small{display:block;color:#a6bed8}.gestures{display:grid;grid-template-columns:1fr 1fr;gap:7px}.worldtoast{position:absolute;bottom:65px;left:50%;transform:translateX(-50%);padding:12px 18px;border:1px solid #7baddb;border-radius:12px;background:#10263df5;color:white;z-index:8;max-width:80%;text-align:center;pointer-events:none}.peerbubble{display:block;background:#f3f8ff;color:#152e47;padding:8px;border-radius:9px;margin-bottom:4px;max-width:190px;white-space:normal;overflow-wrap:anywhere;font-weight:normal}.peername{display:block;text-align:center}.worldquiz{position:absolute;inset:0;background:#071729bb;display:grid;place-items:center;z-index:12}.worldquiz article{width:min(440px,90%);background:#142e49;border:1px solid #6292b8;border-radius:18px;padding:24px}.worldquiz button{display:block;width:100%;margin:8px 0;padding:12px;color:white;background:#254769;border:1px solid #52779d;border-radius:9px;cursor:pointer}.worldquiz button:hover{background:#306ca0}#worldQuizClose{background:#193249!important}.worldquiz h2{margin-top:4px}.worldquiz p{line-height:1.5}.worldmini{font-size:11px;color:#9cb9d2;margin:8px 0 0;line-height:1.4}
@media(max-height:730px){#worldTools{top:110px}.chatlog{height:100px}.worldlist{max-height:140px}}@media(max-width:760px){#worldTools{width:220px;right:6px}.worldtabs{grid-template-columns:repeat(2,1fr)}}
#voiceBadge{position:absolute;left:50%;top:20px;transform:translateX(-50%);z-index:9;background:#10334c;border:1px solid #6cabb8;padding:9px 15px;border-radius:30px;color:white;font-weight:bold;pointer-events:none}#voiceBadge.live{background:#13634b;border-color:#7bf0c0;box-shadow:0 0 24px #52e2af66}#voiceHold.live{background:#187653!important} .worldtabs{grid-template-columns:repeat(4,1fr)} .worldtabs button{padding:7px 3px!important;font-size:11px!important}#voiceInfo{min-height:32px} .peername.talking{color:#81f6bd} .peername.talking:before{content:'🎙 '}

#typingHint{min-height:17px;color:#9ad8ee;font-size:11px;padding:3px 0} .peerrow .peeractions{display:flex;gap:4px;flex-shrink:0}.peerrow .peeractions button{padding:5px;font-size:11px}.peerReaction{display:block;text-align:center;font-size:25px;line-height:1.2;text-shadow:0 2px 5px #000}.peerTyping{display:block;color:#9de2ff;text-align:center;font-size:10px}.reactionGrid{display:flex;gap:5px;flex-wrap:wrap}.reactionGrid button{flex:1;font-size:20px!important}.photo-mode #gameHUD,.photo-mode #worldTools,.photo-mode #nameTag,.photo-mode #mpCount,.photo-mode #gameHint,.photo-mode #peerTags,.photo-mode #crossGame,.photo-mode #voiceBadge,.photo-mode #ownReaction{visibility:hidden}#photoBar,#followBadge{position:absolute;left:50%;transform:translateX(-50%);z-index:10;background:#10243bea;border:1px solid #587b9c;padding:10px;border-radius:12px;color:white;display:flex;gap:8px;align-items:center}#photoBar{bottom:20px}#followBadge{top:75px}#photoBar[hidden],#followBadge[hidden]{display:none}#photoBar button,#followBadge button{background:#28527b;color:white;border:1px solid #759bc2;border-radius:8px;padding:8px;cursor:pointer}

#right.v23Transition{animation:v23in .65s ease-out}@keyframes v23in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}#v23Social[hidden]{display:none}
#v23Social{position:absolute;z-index:15;right:18px;bottom:24px;width:min(310px,85vw);max-height:80%;overflow:auto;background:#11263e;border:1px solid #6384a6;border-radius:20px;padding:15px;color:white;box-shadow:0 14px 45px #07132299}#v23Social button{background:#254b72;color:white;border:1px solid #6689ad;border-radius:9px;padding:9px;cursor:pointer;margin:3px}#v23Social .socialgrid{display:grid;grid-template-columns:1fr 1fr;gap:5px}#v23Social h3{margin:8px 0;color:#add4ff}.photo-mode .photo-mode #v23Social{visibility:hidden}

/* Panel compartido con el recorrido original: una sola barra lateral. */
#tabAvatar[hidden],#backIndividual[hidden]{display:none!important}
body{background:#edf3f9;font-family:Inter,"Segoe UI",system-ui,sans-serif;overflow:hidden}
.app-nav{height:66px;display:flex;align-items:center;justify-content:space-between;gap:14px;padding:10px 18px;background:white;border-bottom:1px solid #dfe8f3;color:#132849}
.brand{display:flex;align-items:center;gap:11px;color:#1455b5;text-decoration:none}.brand-icon{font-size:24px;font-weight:950;background:#155acc;color:white;border-radius:12px;padding:7px 14px}.brand small{display:block;font-size:11px;color:#71819a}.nav-buttons{display:flex;align-items:center;gap:10px}.nav-buttons a,.nav-buttons button{border:0;color:#1b56a2;font-weight:750;text-decoration:none;background:#eef5fd;padding:9px 12px;border-radius:8px;cursor:pointer}.welcome{font-size:13px;color:#586b84}
#app,#app.playing{height:calc(100dvh - 66px);min-height:0;display:grid;grid-template-columns:308px minmax(0,1fr);gap:0;padding:0}
#left,#app.playing #left{display:block;background:#fff;color:#132849;border:0;border-right:1px solid #dfe6f0;border-radius:0;box-shadow:none;max-height:100%;padding:22px;overflow:auto}
#right,#app.playing #right{height:100%;min-height:0;border:0;border-radius:0;box-shadow:none;background:#b9d8f3}
#left .walk-title{font-size:24px;font-style:normal;letter-spacing:0;margin:8px 0}#left .eyebrow{letter-spacing:.12em;font-size:10px;font-weight:900;color:#3164af}#left p{font-size:13px;line-height:1.6;color:#526278}
.unified-tabs{display:grid;grid-template-columns:1fr 1fr;gap:5px;background:#eaf1fa;border-radius:10px;padding:4px;margin:14px 0}
.unified-tabs button{border:0;background:transparent;color:#24558f;font-weight:800;padding:10px;border-radius:7px;cursor:pointer}.unified-tabs button[aria-selected="true"]{background:white;color:#145dc6;box-shadow:0 2px 7px #173d6922}
#walkTab label,#avatarTab label{display:block;color:#173455;font-size:12px;font-weight:750;margin:13px 0 6px}#walkTab select,#walkTab input,#avatarTab select,#avatarTab input[type=text]{width:100%;margin-top:7px;background:#fbfdff;color:#132849;border:1px solid #cad8e9;border-radius:9px}
#walkTab input[type=range],#avatarTab input[type=range]{accent-color:#175bc2;background:transparent;padding:0;border:0}
#walkTab output{float:right;color:#2e67bb}
#walkTab>button,#walkTab .walk-quick-actions button,#walkTab #gameCamera,#walkTab #gameExit,#avatarTab .bigbtn{border:0;width:100%;padding:12px;margin-top:9px;border-radius:10px;font-weight:800;cursor:pointer}
#walkTab .primary,#avatarTab .bigbtn,#walkTab #gameExit{background:#145dc6;color:#fff}
#walkTab .secondary,#walkTab #gameCamera{background:#e9f2ff;color:#1d55a0}
#walkTab button:disabled{opacity:.45;cursor:not-allowed}.walk-quick-actions{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#walkTab .settings{margin-top:18px;padding:13px;background:#f0f5fc;border:1px solid #dfebf9;border-radius:12px}.settings h2{margin:0 0 12px;font-size:14px}
.quality-box{background:#fff;padding:10px;border:1px solid #cbdff2;border-radius:10px}.quality-box small{display:block;font-weight:400;margin-top:7px;color:#5b7899}
#left .academic{font-size:11px;border-top:1px solid #e6edf6;padding-top:15px;margin-top:16px}#left .academic a{color:#1256ad}.controls-list kbd{background:#eaf1f9;border:1px solid #c1cddb;color:#24466f;border-radius:4px;padding:2px 4px;margin:0 2px;font:700 11px monospace}
#avatarTab .section{border-color:#dfe6f0}#avatarTab .sub{color:#3164af}#avatarTab .toggle button,#avatarTab .anims button{background:#eaf2fd;border-color:#c3d5e8;color:#1d55a0}#avatarTab .toggle button.active,#avatarTab .anims button.active{background:#145dc6;color:#fff;border-color:#145dc6}#avatarTab .tiny,#avatarTab .rangeVal{color:#526278}#avatarTab .swatches button{border-color:#b4c8dc}#avatarTab .swatches button.active{outline-color:#145dc6}
#left #hud,#app.playing #left #hud{position:static;display:block;pointer-events:auto;margin-top:12px}#left #hud .card{background:#eff5fc;color:#132849;border:1px solid #d7e5f6;min-width:0;max-width:none;padding:12px}#left #hud .btnbar{display:block}
#individualFrame{position:absolute;inset:0;width:100%;height:100%;border:0;background:#badbf2;z-index:9}
#left #gameHUD{position:static;width:auto;pointer-events:auto;display:grid;gap:8px;margin-top:10px}#left #gameHUD .card{background:#eff5fc;color:#132849;border:1px solid #d7e5f6;padding:12px}#left #gameHUD .sub{color:#3164af}#left #gameHUD .tiny{color:#526278}#left #gameHUD .card[hidden]{display:none!important}
#walkLive{margin-top:10px}.pc-links{display:flex;gap:8px;flex-wrap:wrap}.pc-links a{background:#145dc6;color:white;padding:10px;border-radius:8px;text-decoration:none;font-weight:700}.pc-links a:nth-child(2){background:#087f9b}
#app.sidebarHidden{grid-template-columns:0 minmax(0,1fr)}#app.sidebarHidden #left{display:none}
@media(max-width:760px){.app-nav{height:58px;padding:7px}.nav-buttons .welcome,.brand small{display:none}#app,#app.playing{height:calc(100dvh - 58px);grid-template-columns:min(42vw,260px) minmax(0,1fr)}#left,#app.playing #left{padding:10px}#left .walk-title{font-size:18px}#worldTools{max-width:85%;right:8px}#app.sidebarHidden{grid-template-columns:0 1fr}}
</style>
</head>
<body>
<header class="app-nav"><a class="brand" href="recorrer.php"><span class="brand-icon">S</span><span><b>SENATI · 3D</b><small>Dirección Nacional · recorrido interactivo</small></span></a><div class="nav-buttons"><span class="welcome">Hola, <?=h((string)$mpCurrent['full_name'])?> · <?=(($mpCurrent['role']??'visitante')==='admin'?'Administrador':(($mpCurrent['role']??'visitante')==='alumno'?'Alumno':'Visitante'))?></span><?php if(($mpCurrent['role']??'visitante')==='admin'):?><a href="index.php">Editor</a><a href="simulador.php">Simulador</a><a href="admin.php">Usuarios</a><?php elseif(($mpCurrent['role']??'visitante')==='alumno'):?><a href="simulador.php">Simulador</a><?php endif;?><form method="post" action="logout.php"><input type="hidden" name="csrf_token" value="<?=h($mpCsrf)?>"><button>Salir</button></form></div></header>
<div id="app">
  <div id="left" class="panel walk-sidebar"><div class="eyebrow">CENTRO DE ESCENARIOS</div><h1 class="walk-title">Explora el edificio</h1><p class="walk-intro">Inicia el recorrido y cambia entre escenarios sin cerrar sesión. Los visitantes tienen acceso limitado; alumnos y administradores desbloquean más funciones.</p><div class="unified-tabs" role="tablist"><button type="button" id="tabWalk" role="tab" aria-selected="true">Recorrido</button><button type="button" id="tabAvatar" role="tab" aria-selected="false">Avatar</button></div><section id="walkTab"><label for="scenario-select">Escenario<select id="scenario-select"><option value="piramide">Pirámide SENATI · 6 pisos</option><option value="aula">Aula de cómputo · 20 estaciones</option></select></label><label for="floor-select">Planta<select id="floor-select"><option value="0">Piso 1 · plano de referencia</option></select></label><button class="primary" type="button" id="start-multi">▶ Empezar recorrido multiplayer</button><button class="secondary" id="start-walk" type="button">Recorrido individual</button><button class="secondary" id="reset-walk" type="button">Reiniciar posición</button><button class="secondary" id="backIndividual" type="button" hidden>Finalizar recorrido individual</button><button class="secondary" id="door-button" type="button">Interactuar · puerta / ascensor / asiento (E)</button><div class="walk-quick-actions"><button class="secondary" id="sit-button" type="button">Sentarse (E)</button><button class="primary" id="pc-button" type="button" disabled>Usar PC (F)</button></div><div class="settings"><h2>Ajustes de cámara</h2><label>Velocidad <output id="speed-value">6.5</output> m/s<input id="speed" type="range" min="3" max="12" step=".5" value="6.5"></label><label>Sensibilidad del ratón <output id="sensitivity-value">0.85</output><input id="sensitivity" type="range" min=".35" max="1.8" step=".05" value=".85"></label><label>Campo de visión <output id="fov-value">78</output>°<input id="fov" type="range" min="60" max="95" step="1" value="78"></label><label class="quality-box">Calidad gráfica 3D<select id="fxQuality"><option value="low">Rendimiento</option><option value="medium">Equilibrado</option><option value="high" selected>Alto · recomendado</option><option value="ultra">Ultra · GPU potente</option></select><small>Sombras suaves y superficies nítidas. Ultra consume más GPU.</small></label></div><p class="academic"><a href="VISTA_DIMENSIONES_V9.html" target="_blank" rel="noopener">Ver plano con medidas de aulas, pasillos, escaleras y ascensor</a></p><div class="controls-list"><b>Controles</b><p><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> caminar</p><p><kbd>Shift</kbd> correr · <kbd>E</kbd> puertas / ascensor / sentarse · <kbd>F</kbd> abrir PC</p><p><kbd>Tab</kbd> siguiente escenario · <kbd>Esc</kbd> libera el ratón.</p><p>Sube o baja por los peldaños caminando. También puedes elegir una planta desde el selector.</p><p><kbd>V</kbd> cámara · <kbd>Espacio</kbd> salto · <kbd>C</kbd> agacharse · <kbd>T</kbd> chat · <kbd>B</kbd> voz · <kbd>G</kbd> compañero</p></div><p class="academic"><a href="referencias/ev52/plano_ev52_foto_1.jpg" target="_blank" rel="noopener">Consultar fotografía del plano EV-52 (primer piso)</a></p><p class="academic">Maqueta educativa aproximada basada en fotografías; los niveles y escaleras no reproducen planos reales ni certifican rutas de evacuación.</p><p id="unifiedStatus" role="status"></p><div id="walkLive" hidden></div></section><section id="avatarTab" hidden>
    <div class="sub">EDITOR DE PERSONAJE</div>


    <div class="section">
      <label>Nombre del jugador</label>
      <input id="playerName" type="text" value="<?=h($mpName)?>" maxlength="24" />
    </div>

    <div class="section">
      <div class="sub">MODELO DE AVATAR</div>
      <div class="toggle" id="modelBtns" style="display:grid;grid-template-columns:1fr 1fr">
        <button type="button" data-model="male" class="active" aria-pressed="true">Hombre</button>
        <button type="button" data-model="female" aria-pressed="false">Mujer</button>
      </div>
    </div>
    <div class="section">
      <div class="sub">EXPRESIÓN Y ROSTRO</div>
      <div class="grid2">
        <div>
          <label>Expresión</label>
          <select id="expression">
            <option value="neutral">Neutral</option>
            <option value="happy" selected>Amigable</option>
            <option value="surprised">Sorprendida</option>
            <option value="serious">Seria</option>
            <option value="wink">Guiño</option>
          </select>
        </div>
        <div>
          <label>Largo del cuerpo</label>
          <input id="heightScale" type="range" min="90" max="112" value="100" />
          <div class="rangeVal" id="heightVal">100%</div>
        </div>
      </div>
      <label style="margin-top:8px">Tono de piel</label>
      <div id="skinSwatches" class="swatches"></div>
      <label style="margin-top:10px">Color de ojos</label>
      <div id="eyeSwatches" class="swatches"></div>
      <div class="grid2" style="margin-top:10px"><div><label>Tamaño de ojos</label><select id="eyeSize"><option value="small">Pequeños</option><option value="normal" selected>Normal</option><option value="large">Grandes</option></select></div><div><label>Forma de cejas</label><select id="browStyle"><option value="natural">Natural</option><option value="straight">Rectas</option><option value="arched">Arqueadas</option></select></div></div>
    </div>

    <div class="section">
      <div class="sub">CABELLO</div>
      <div>
        <div>
          <label>Peinado</label>
          <select id="hairStyle"></select>
        </div>

      </div>
      <label style="margin-top:8px">Color de cabello</label>
      <div id="hairSwatches" class="swatches"></div>
    </div>

    <div class="section">
      <div class="sub">ROPA</div>
      <div class="toggle" id="outfitBtns">
        <button data-outfit="senati" class="active">Uniforme SENATI</button>
        <button data-outfit="casual">Ropa casual</button>
      </div>
      <div class="grid2" style="margin-top:8px">
        <div>
          <label>Calzado</label>
          <select id="shoesType">
            <option value="sneakers">Zapatillas</option>
            <option value="sport">Deportivas</option>
            <option value="shoes" selected>Zapatos</option>
          </select>
        </div>
        <div>
          <label>Parte superior</label>
          <select id="jacket"><option value="none" selected>Polo SENATI</option><option value="light">Casaca SENATI</option><option value="hoodie">Casaca con capucha</option></select>
        </div>
      </div>
      <div id="casualOptions" hidden><label style="margin-top:10px">Color de blazer / camisa</label><div id="shirtSwatches" class="swatches"></div><label style="margin-top:10px">Color de pantalón (y corbata)</label><div id="pantSwatches" class="swatches"></div><label style="margin-top:10px">Corbata</label><select id="tie"><option value="on">A juego con el pantalón</option><option value="off">Sin corbata</option></select></div>
      <label style="margin-top:10px">Color de calzado</label><select id="shoeColor"><option value="default">Original</option><option value="black">Negro</option><option value="white">Blanco</option><option value="brown">Marrón</option></select>
    </div>

    <div class="section">
      <div class="sub">ANIMACIONES</div>
      <div class="anims" style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        <button data-anim="idle" class="active">Reposo</button>
        <button data-anim="walk">Caminar</button>
        <button data-anim="run">Correr</button>
        <button data-anim="jump">Saltar</button>
        <button data-anim="sit">Sentarse</button>
        <button data-anim="wave">Saludar</button><button data-anim="clap">Aplaudir</button><button data-anim="cross">Cruzar brazos</button><button data-anim="raise">Mano arriba</button>
      </div>
    </div>

    <div class="section"><label><input type="checkbox" id="backpackChoice"> Mochila estudiantil</label></div><div class="section"><label for="startCamera">Cámara inicial</label><select id="startCamera"><option value="third">Tercera persona · libre</option><option value="front">Vista frontal</option><option value="first">Primera persona</option></select><button id="goPlay" class="bigbtn yellow">Guardar avatar y recorrer →</button></div>
    <div class="section">
      <div class="sub">NOTA</div>
      <div class="tiny">Prueba LAN del módulo multiplayer. El laboratorio es independiente del edificio grupal.</div>
    </div>
</section></div>

  <div id="right" class="panel">
    <div id="viewport"></div><iframe id="individualFrame" title="Vista y recorrido individual del escenario" hidden allow="fullscreen"></iframe>
    <div id="gameHUD" hidden>
      <div class="card"><div class="sub">UBICACIÓN / LIVE</div><div style="font-size:27px;font-weight:800" id="gameFloor">Piso 1</div><canvas id="mapGame" width="210" height="150"></canvas><div class="tiny"><span style="color:#ffd54b">● Tú</span> · <span id="gameLocation">Exterior SENATI</span></div><label style="margin-top:7px">Planta actual<select id="campusFloor" disabled><option value="0">Piso 1</option><option value="1">Piso 2</option><option value="2">Piso 3</option><option value="3">Piso 4</option><option value="4">Piso 5</option><option value="5">Piso 6</option></select></label></div>
      <div class="card" hidden><div class="sub">CONTROLES</div><div class="controls"><kbd>W A S D</kbd> caminar<br><kbd>Shift</kbd> correr <kbd>Space</kbd> saltar<br><kbd>C</kbd> agacharse <kbd>E</kbd> puerta / silla<br><kbd>V</kbd> libre / frontal / primera <kbd>1</kbd> saludar<br><kbd>3</kbd> sentarse <kbd>Esc</kbd> mouse<br><kbd>T</kbd> chat <kbd>B</kbd> hablar (mantener)<br><kbd>M</kbd> efectos sonoros<br><kbd>R</kbd> mano arriba <kbd>G</kbd> compañero<br><kbd>P</kbd> modo foto </div><div class="btnbar"><button id="gameCamera" class="bigbtn">Cámara libre</button><button id="gameExit" class="bigbtn yellow">Salir</button></div></div>
    </div><div id="gameHint" hidden></div><div id="peerTags" style="position:absolute;inset:0;pointer-events:none;overflow:hidden" hidden></div><div id="mpCount" style="position:absolute;right:14px;top:70px;background:#13263bea;border:1px solid #547594;border-radius:12px;padding:12px;color:white;font-size:13px" hidden>Conectando…</div><div id="crossGame" hidden>+</div>
    <div id="worldTools" hidden><div class="worldbar"><span>SENATI <b>WORLD</b></span><button id="worldToggle" aria-label="Minimizar panel">−</button></div><div id="worldBody"><div class="worldtabs"><button data-tab="chat" class="sel">Chat</button><button data-tab="people">Equipo</button><button data-tab="gestures">Gestos</button><button data-tab="audio">Audio / FX</button></div>
<div class="worldpane" data-pane="chat"><h3>COMUNICACIÓN EN VIVO</h3><div id="worldLog" class="chatlog" aria-live="polite"></div><div id="typingHint" aria-live="polite"></div><form id="worldForm"><div class="chatcontrols"><select id="worldMode" aria-label="Canal"><option value="global">Global</option><option value="near">Cercanos (5 m)</option><option value="private">Privado</option><option value="group">Grupo privado</option></select><select id="worldTarget" aria-label="Destinatario" hidden></select></div><div class="chatcontrols"><input id="worldText" type="text" placeholder="Escribe un mensaje…" maxlength="160" required autocomplete="off"><button type="submit">Enviar</button></div></form><div class="worldmini">T / Enter abre el chat · Enter envía · Esc cierra</div></div>
<div class="worldpane" data-pane="people" hidden><h3>COMPAÑEROS EN LÍNEA</h3><select id="worldStatus"><option value="online">Disponible</option><option value="busy">Ocupado</option><option value="lab">En laboratorio</option><option value="call">En llamada</option><option value="afk">Ausente / AFK</option></select><div id="worldPeople" class="worldlist"></div><p id="groupStatus" class="worldmini">Sin grupo privado</p><button id="groupLeave" disabled style="width:100%">Salir del grupo</button><button id="worldShare" style="width:100%;margin-top:8px">Copiar enlace de sala</button><div class="worldmini">Comparte la IP del servidor Laragon, no localhost.</div></div>
<div class="worldpane" data-pane="gestures" hidden><h3>EXPRESA TU PERSONALIDAD</h3><div class="gestures"><button data-gesture="wave">👋 Saludar</button><button data-gesture="clap">👏 Aplaudir</button><button data-gesture="dance">🎵 Bailar</button><button data-gesture="raise">✋ Mano arriba</button><button data-gesture="cross">Cruzar brazos</button><button data-gesture="sit">Sentarse</button></div><h3>REACCIONES RÁPIDAS</h3><div class="reactionGrid"><button data-reaction="👍">👍</button><button data-reaction="👏">👏</button><button data-reaction="😂">😂</button><button data-reaction="😮">😮</button><button data-reaction="❤️">❤️</button></div><button id="worldPhoto" style="width:100%;margin-top:9px">📷 Modo foto · P</button><button id="worldSound" style="width:100%;margin-top:6px">Sonido: apagado</button></div>
<div class="worldpane" data-pane="audio" hidden><h3>VOZ Y EFECTOS</h3><button id="voiceButton" style="width:100%">🎙 Habilitar micrófono</button><label style="margin-top:8px">Nivel de voz <meter id="micLevel" min="0" max="1" value="0" style="width:100%"></meter></label><p id="voiceInfo" class="worldmini" aria-live="polite">Mantén B para hablar. Suelta para silenciarte. Voz entre jugadores cercanos (8 m).</p><button id="voiceHold" style="width:100%;touch-action:none">Mantener para hablar · B</button><label style="margin-top:12px"><input type="checkbox" id="fxCamera" checked> Movimiento suave de cámara</label><label><input type="checkbox" id="fxSounds" checked> Sonidos del entorno</label><label>Volumen de voz</label><input type="range" id="voiceVolume" min="0" max="100" value="80"></div>
</div></div><section id="v23Social" hidden><div style="display:flex;justify-content:space-between"><h3 id="socialName">Compañero</h3><button id="socialClose">×</button></div><div class="socialgrid" id="socialActions"></div><label>Volumen individual</label><input id="socialVolume" type="range" min="0" max="100" value="100"><button id="socialMute">Silenciar</button><div id="socialInbox"></div></section><div id="ownReaction" hidden style="position:absolute;pointer-events:none;z-index:4;font-size:30px;transform:translate(-50%,-100%);text-shadow:0 2px 6px #13263b"></div><div id="photoBar" hidden><span>Modo foto</span><button id="takePhoto">📷 Capturar</button><button id="exitPhoto">Volver · P</button></div><div id="followBadge" hidden><span id="followName"></span><button id="stopFollow">Dejar de seguir</button></div><div id="voiceBadge" hidden></div><div id="worldToast" class="worldtoast" hidden></div><div id="liftPanel" class="worldquiz" hidden><article><div class="sub">ASCENSOR SENATI</div><h2 id="liftTitle">Selecciona una planta</h2><p id="liftInfo" aria-live="polite">Viaje compartido</p><div id="liftChoices" style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px"></div><button id="liftClose" style="margin-top:12px">Cerrar</button></article></div><div id="worldQuiz" class="worldquiz" hidden><article><div class="sub" id="seatTitle">LABORATORIO · RETO DE REDES</div><p id="seatInfo" aria-live="polite"></p><div class="pc-links"><a href="https://go.senati.edu.pe/PROD/twbkwbis.P_ValLogin" target="_blank" rel="noopener noreferrer">Abrir SINFO ↗</a><a href="https://campusonline.senati.edu.pe/" target="_blank" rel="noopener noreferrer">Abrir Campus Online ↗</a></div><p class="tiny">Los sitios oficiales se abren en otra pestaña. El simulador no almacena contraseñas.</p><h2 id="worldQuestion"></h2><div id="worldAnswers"></div><p id="worldFeedback" aria-live="polite"></p><button id="worldQuizClose">Cerrar PC</button><button id="standPC">Levantarse y volver al recorrido</button></article></div><div id="nameTag">Jugador</div>
    <div id="footerBar">
      <div class="leftinfo">
        <span class="animeBadge">👀 ojos expresivos</span>
        <span class="animeBadge">💇 peinados anime 3D</span>
                <span class="animeBadge">👟 calzado</span>
      </div>
      <div class="tiny">Prueba multiplayer LAN · PHP + MySQL</div>
    </div>
  </div>
</div>

<script type="module">
import * as T from './public/assets/multiplayer-three.js';
const {insideFootprint,canCrossBuilding,canOccupyPyramidInterior}=T;
const THREE={Scene:T.S,Color:T.C,Fog:T.a3,WebGLRenderer:T.W,PerspectiveCamera:T.P,HemisphereLight:T.H,DirectionalLight:T.D,Mesh:T.Q,MeshStandardMaterial:T.l,MeshBasicMaterial:T.K,Group:T.G,SphereGeometry:T.y,BoxGeometry:T.w,CapsuleGeometry:T.a2,CylinderGeometry:T._,PlaneGeometry:T.s,CircleGeometry:T.s,CanvasTexture:T.J,Clock:T.k,DoubleSide:T.c,PCFSoftShadowMap:T.a,SRGBColorSpace:T.b};
function interleavedGeometry(vertices){const p=[],n=[],uv=[];for(let i=0;i<vertices.length;i+=8){p.push(...vertices.slice(i,i+3));n.push(...vertices.slice(i+3,i+6));uv.push(...vertices.slice(i+6,i+8));}const g=new T.o();g.setAttribute('position',new T.p(new Float32Array(p),3));g.setAttribute('normal',new T.p(new Float32Array(n),3));g.setAttribute('uv',new T.p(new Float32Array(uv),2));g.computeBoundingSphere();return g;}

try {


const $ = id => document.getElementById(id);
const state = {
  program:'',studentRole:<?=json_encode($mpRole,JSON_HEX_TAG|JSON_HEX_APOS|JSON_HEX_AMP|JSON_HEX_QUOT)?>,
  name:<?=json_encode($mpName,JSON_HEX_TAG|JSON_HEX_APOS|JSON_HEX_AMP|JSON_HEX_QUOT|JSON_INVALID_UTF8_SUBSTITUTE)?>,
  model:'male',
  expression:'happy',
  skin:'#e9b28b',
  eye:'#5f4433',
  hair:'#533424',
  hairStyle:'short',
  eyeSize:'normal',browStyle:'natural',shirtColor:'#0d56b6',pantColor:'#2a2e39',shoeColor:'default',tie:'on',
  hairAcc:'none',
  outfit:'senati',
  shoesType:'shoes',
  jacket:'none',
  glasses:false,
  backpack:false,
  headphones:false,
  extraAcc:false,
  heightScale:1,
  anim:'idle',
  autoRotate:false
};

const scene = new THREE.Scene();
scene.background = new THREE.Color('#a9c7e7');
scene.fog = new THREE.Fog('#a9c7e7', 12, 28);
const renderer = new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.25));
renderer.setSize($('right').clientWidth, $('right').clientHeight);
renderer.shadowMap.enabled = true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.outputColorSpace=THREE.SRGBColorSpace;
$('viewport').appendChild(renderer.domElement);
const camera = new THREE.PerspectiveCamera(40, $('right').clientWidth / $('right').clientHeight, 0.1, 350);
const nativeLookAt=camera.lookAt.bind(camera);camera.target=[0,0,0];camera.lookAt=(x,y,z)=>{camera.target=[x,y,z];nativeLookAt(x,y,z);};
camera.position.set(0,2.0,6.2);

scene.add(new THREE.HemisphereLight(0xf7fbff, 0x7593a8, 2.3));
const sun = new THREE.DirectionalLight(0xfff5e6, 2.6);
sun.position.set(5,8,6); sun.castShadow = true; sun.shadow.mapSize.set(1024,1024);
scene.add(sun);scene.add(sun.target);sun.shadow.camera.left=-9;sun.shadow.camera.right=9;sun.shadow.camera.top=9;sun.shadow.camera.bottom=-9;sun.shadow.camera.far=45;sun.shadow.normalBias=.025;sun.shadow.bias=-.0001;

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(16,16),
  new THREE.MeshStandardMaterial({color:'#cbd8e8', roughness:.9})
);
floor.rotation.x = -Math.PI/2; floor.receiveShadow = true; scene.add(floor);
const platform = new THREE.Mesh(
  new THREE.CylinderGeometry(1.55, 1.8, .16, 64),
  new THREE.MeshStandardMaterial({color:'#3a6bb4', metalness:.15, roughness:.35})
);
platform.position.y = .08; platform.receiveShadow = true; scene.add(platform);

let avatarRoot = new THREE.Group();
let buildingPeer=false;
scene.add(avatarRoot);
let parts = {};

function mat(color, rough=.72, metal=.0){ return new THREE.MeshStandardMaterial({color, roughness:rough, metalness:metal,side:THREE.DoubleSide}); }
function sphere(color, sx, sy, sz){
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 22), mat(color));
  m.scale.set(sx, sy, sz); m.castShadow = true; return m;
}
function box(color, sx, sy, sz, r=.68){
  const m = new THREE.Mesh(new THREE.BoxGeometry(1,1,1), mat(color, r));
  m.scale.set(sx, sy, sz); m.castShadow = true; return m;
}
function capsule(color, radius=.16, len=.42){
  const g = new THREE.CapsuleGeometry(radius, len, 8, 16);
  const m = new THREE.Mesh(g, mat(color)); m.castShadow = true; return m;
}
// Malla elíptica de secciones suavizadas: un solo torso, sin esfera abdominal.
function tailoredMesh(color, rings, segments=40) {
  const vertices=[];
  const tau=2*Math.PI;
  function vertex(i,j){
    const [y,rx,rz]=rings[i], a=tau*j/segments, c=Math.cos(a), b=Math.sin(a);
    const lo=rings[Math.max(0,i-1)], hi=rings[Math.min(rings.length-1,i+1)];
    const dy=hi[0]-lo[0], dx=(hi[1]-lo[1])*c, dz=(hi[2]-lo[2])*b;
    const nx=rz*c*dy, ny=-(rx*b*dz+rz*c*dx), nz=rx*b*dy;
    const n=Math.hypot(nx,ny,nz)||1;
    return [rx*c,y,rz*b,nx/n,ny/n,nz/n,j/segments,i/(rings.length-1)];
  }
  for(let i=0;i<rings.length-1;i++)for(let j=0;j<segments;j++){
    const a=vertex(i,j),b=vertex(i+1,j),c=vertex(i+1,j+1),d=vertex(i,j+1);
    vertices.push(...a,...b,...c,...a,...c,...d);
  }
  const geo=interleavedGeometry(vertices);
  const mesh=new THREE.Mesh(geo,mat(color)); mesh.castShadow=true;return mesh;
}
const shirtProfile=[[1.07,.001,.001],[1.08,.205,.132],[1.12,.225,.145],[1.22,.232,.148],[1.36,.232,.149],[1.50,.238,.154],[1.63,.252,.158],[1.73,.278,.162],[1.80,.286,.150],[1.85,.252,.136],[1.90,.175,.102],[1.94,.082,.078],[1.95,.001,.001]];
const femaleProfile=[[1.07,.001,.001],[1.08,.235,.145],[1.12,.25,.155],[1.24,.239,.155],[1.36,.221,.151],[1.49,.229,.16],[1.62,.248,.176],[1.73,.273,.17],[1.80,.278,.156],[1.86,.237,.135],[1.91,.151,.109],[1.94,.078,.079],[1.95,.001,.001]];
function activeShirtProfile(outer=false){let profile=state.model==='female'?femaleProfile:shirtProfile;if(state.outfit==='casual'&&state.jacket==='hoodie')profile=[[.91,.001,.001],[.925,.235,.145],[.99,.245,.15],...profile.slice(2)];return profile.map(([y,x,z])=>[y,x*(outer?1.08:1),z*(outer?1.10:1)]);}
function shirtMesh(color,outer=false){return tailoredMesh(color,activeShirtProfile(outer));}
function clearGroup(g){ while(g.children.length){ const c=g.children.pop(); c.traverse(o=>{ if(o.geometry) o.geometry.dispose?.(); if(o.material) { if(Array.isArray(o.material)) o.material.forEach(m=>m.dispose?.()); else o.material.dispose?.(); } }); } }

function buildAvatar(){
  clearGroup(avatarRoot); parts={};
  const female=state.model==='female';
  avatarRoot.scale.setScalar(state.heightScale);

  const body = new THREE.Group(); avatarRoot.add(body); parts.body = body;

  // hips / root offset
  const root = new THREE.Group(); root.position.y = .15; body.add(root); parts.root = root;

  // pelvis + torso
  const pelvis=tailoredMesh(state.outfit==='senati'?'#191b22':state.pantColor,[[.86,.001,.001],[.91,.18,.11],[.99,.235,.145],[1.08,.245,.15],[1.14,.24,.14],[1.15,.001,.001]],40);root.add(pelvis);
  const pantColor = state.outfit === 'senati' ? '#191b22' : state.pantColor;
  const casualFormal = state.outfit==='casual' && state.jacket!=='none';
  const torsoColor = state.outfit === 'senati' ? '#0d56b6' : (casualFormal ? '#f4f6fb' : state.shirtColor);
  const topColor = state.outfit==='senati'
    ? (state.jacket==='hoodie' ? '#0c305c' : torsoColor)
    : (casualFormal ? state.shirtColor : torsoColor);
  const torso = shirtMesh(topColor,state.jacket!=='none'); root.add(torso); parts.torso = torso;torso.material.detail=1;
  if(state.backpack){const bag=new THREE.Group();bag.position.set(0,1.39,-.20);root.add(bag);const shell=sphere('#23354b',.235,.335,.155);shell.position.z=-.075;bag.add(shell);const pocket=sphere('#354f6b',.175,.155,.075);pocket.position.set(0,-.12,-.20);bag.add(pocket);const seam=box('#8296a8',.27,.018,.015);seam.position.set(0,-.05,-.24);bag.add(seam);for(const x of [-.165,.165]){const strap=box('#293e52',.055,.43,.035);strap.position.set(x,.07,.36);strap.rotation.z=x<0?-.08:.08;bag.add(strap);const top=sphere('#293e52',.052,.085,.18);top.position.set(x,.29,.17);bag.add(top);}}

  // Superficies de ropa ajustadas al contorno real del torso.
  const outer=state.jacket!=='none';
  const clothingProfile=activeShirtProfile(outer);
  function contour(x,y){
    let i=0;while(i<clothingProfile.length-2&&y>clothingProfile[i+1][0])i++;
    const a=clothingProfile[i],b=clothingProfile[i+1],t=Math.max(0,Math.min(1,(y-a[0])/(b[0]-a[0])));
    const rx=a[1]+(b[1]-a[1])*t,rz=a[2]+(b[2]-a[2])*t;
    return rz*Math.sqrt(Math.max(0,1-(x/Math.max(rx,.001))**2));
  }
  // Paneles triangulados y subdivididos para que las solapas no floten ni se corten con el pecho.
  function patch(points,color,offset=.008){
    const verts=[];
    const point=(a,b,c,u,v)=>{const x=a[0]+(b[0]-a[0])*u+(c[0]-a[0])*v,y=a[1]+(b[1]-a[1])*u+(c[1]-a[1])*v;return [x,y,contour(x,y)+offset,0,0,1,0,0];};
    const n=12;
    for(let k=1;k<points.length-1;k++){
      const a=points[0],b=points[k],c=points[k+1];const v=(i,j)=>point(a,b,c,i/n,j/n);
      for(let i=0;i<n;i++)for(let j=0;j<n-i;j++){verts.push(...v(i,j),...v(i+1,j),...v(i,j+1));if(i+j<n-1)verts.push(...v(i+1,j),...v(i+1,j+1),...v(i,j+1));}
    }
    const geo=interleavedGeometry(verts);const mesh=new THREE.Mesh(geo,mat(color));root.add(mesh);return mesh;
  }
  const collarTone=state.outfit==='senati'?'#08477f':casualFormal?'#f8f9fc':'#d8e0e7';
  if(casualFormal){
    // Camisa blanca visible en la abertura; blazer abierto, sin piezas sobresalientes.
    const opening=[[1.92,.071],[1.80,.125],[1.62,.095],[1.40,.047],[1.10,.040]];for(let i=0;i<opening.length-1;i++){const [y,a]=opening[i],[yy,b]=opening[i+1];patch([[-a,y],[a,y],[b,yy],[-b,yy]],'#f4f6fb',.014);}
    // Solapas simétricas, con muesca y borde cosido, pegadas al cuerpo.
    const shade=(hex,f)=>'#'+[1,3,5].map(i=>Math.round(parseInt(hex.slice(i,i+2),16)*f).toString(16).padStart(2,'0')).join('');
    for(const side of [-1,1]){
      const mirror=p=>p.map(([x,y])=>[side*x,y]);
      patch(mirror([[.060,1.925],[.150,1.872],[.180,1.79],[.115,1.755],[.159,1.705],[.041,1.435],[.066,1.657],[.116,1.79]]),shade(topColor,.82),.021);
      patch(mirror([[.178,1.36],[.088,1.36],[.088,1.345],[.178,1.345]]),shade(topColor,.72),.012);
    }
    for(const y of [1.39,1.27]){const btn=sphere('#202e42',.012,.012,.007);btn.position.set(.043,y,contour(.043,y)+.022);root.add(btn);}
  }
  for(const side of [-1,1]){
    patch([[side*.016,1.918],[side*.067,1.94],[side*.117,1.862],[side*.064,1.79]],collarTone,.028);
  }
  if(!casualFormal){patch([[-.019,1.84],[.019,1.84],[.019,1.63],[-.019,1.63]],state.outfit==='senati'?'#0a438e':'#d1d7e0',.012);}
  for(let i=0;i<3;i++){const y=1.79-i*.07,btn=sphere(casualFormal?'#18528a':'#f0f3f6',.010,.010,.006);btn.position.set(0,y,contour(0,y)+.024);root.add(btn);}
  if(state.outfit==='casual'&&state.tie==='on'){
    patch([[-.024,1.876],[.024,1.876],[.031,1.84],[0,1.801],[-.031,1.84]],pantColor,.040);
    patch([[-.015,1.81],[.015,1.81],[.047,1.49],[0,1.448],[-.047,1.49]],pantColor,.037);
  }
  // neck / head
  const neck = capsule(state.skin, .08, .08); neck.position.y = 1.98; root.add(neck);
  const headPivot = new THREE.Group(); headPivot.position.y = 2.22; root.add(headPivot); parts.headPivot = headPivot;
  const head=tailoredMesh(state.skin,[[-.34,.001,.001],[-.32,.088,.092],[-.29,.15,.155],[-.24,.205,.210],[-.17,.248,.255],[-.08,.279,.278],[.02,.287,.284],[.12,.281,.274],[.22,.252,.236],[.29,.182,.172],[.335,.092,.087],[.345,.001,.001]],64);head.scale.x=female?.95:1.03; head.scale.y=female?1.0:.975; headPivot.add(head);parts.head=head;
  for(const side of [-1,1]){const ear=sphere(state.skin,female?.057:.052,female?.085:.080,female?.047:.045);ear.position.set(side*(female?.268:.286),-.072,0);headPivot.add(ear);}
  // La mandíbula forma parte de la cabeza, sin un bulto separado.
  const nose = sphere(state.skin, female?.032:.044,.052,.046); nose.position.set(0,-.005,.255); headPivot.add(nose); parts.nose=nose;
  const mouth = sphere('#8e554f', female?.036:.032, female?.022:.015, .012); mouth.position.set(0,-.145,.256); headPivot.add(mouth); parts.mouth=mouth;
  const speechMouth=sphere('#48272c',.045,.016,.012);speechMouth.position.set(0,-.143,.272);speechMouth.visible=false;headPivot.add(speechMouth);parts.speechMouth=speechMouth;
  const speechTeeth=sphere('#fff7e9',.030,.007,.006);speechTeeth.position.set(0,-.132,.282);speechTeeth.visible=false;headPivot.add(speechTeeth);parts.speechTeeth=speechTeeth;
  // eyes
  const eyeFactor=state.eyeSize==='small'?.83:state.eyeSize==='large'?1.13:1;
  const eyeL = sphere('#fffaf0', female?.076:.064,female?.084:.070,.031); eyeL.position.set(-.112,.034,.257); headPivot.add(eyeL);
  const eyeR = sphere('#fffaf0', female?.076:.064,female?.084:.070,.031); eyeR.position.set(.112,.034,.257); headPivot.add(eyeR);parts.eyeL=eyeL;parts.eyeR=eyeR;[eyeL,eyeR].forEach(o=>{o.scale.x*=eyeFactor;o.scale.y*=eyeFactor;});parts.eyeBase=[eyeL.scale.y,eyeR.scale.y];
  const irisL = sphere(state.eye, female?.034:.030, female?.045:.038, .012); irisL.position.set(-.11,.024,.282); headPivot.add(irisL); parts.irisL=irisL;
  const irisR = sphere(state.eye, female?.034:.030, female?.045:.038, .012); irisR.position.set(.11,.024,.282); headPivot.add(irisR); parts.irisR=irisR;
  const pupilL = sphere('#111820', .016,.024,.008); pupilL.position.set(-.11,.025,.294); headPivot.add(pupilL); parts.pupilL=pupilL;
  const pupilR = sphere('#111820', .016,.024,.008); pupilR.position.set(.11,.025,.294); headPivot.add(pupilR); parts.pupilR=pupilR;
  const browL = box(state.hair, female?.10:.11, female?.012:.028, .03); browL.position.set(-.11,female?.142:.136,.25); browL.rotation.z=female?.08:.03; headPivot.add(browL); parts.browL=browL;
  const browR = box(state.hair, female?.10:.11, female?.012:.028, .03); browR.position.set(.11,female?.142:.136,.25); browR.rotation.z=female?-.08:-.03; headPivot.add(browR); parts.browR=browR;
  const browAngle=state.browStyle==='straight'?.015:state.browStyle==='arched'?.20:female?.08:.03;
  parts.browRest=[browAngle,-browAngle];parts.browHeight=female?.142:.136;
  [irisL,irisR,pupilL,pupilR].forEach(o=>{o.scale.x*=eyeFactor;o.scale.y*=eyeFactor;});
  parts.irisBase=[irisL.scale.y,irisR.scale.y];parts.pupilBase=[pupilL.scale.y,pupilR.scale.y];parts.eyeFactor=eyeFactor;
  const gleams=[];for(const side of [-1,1]){const glint=sphere('#fffdf5',.008*eyeFactor,.010*eyeFactor,.004);glint.position.set(side*.11-.009,.037,.301);headPivot.add(glint);gleams.push(glint);}parts.gleams=gleams;
  if(female){
    const blushL = sphere('#ef9fa0', .045,.026,.01); blushL.position.set(-.19,-.06,.21); blushL.material.transparent=true; blushL.material.opacity=.55; headPivot.add(blushL);
    const blushR = sphere('#ef9fa0', .045,.026,.01); blushR.position.set(.19,-.06,.21); blushR.material.transparent=true; blushR.material.opacity=.55; headPivot.add(blushR);
    for(const side of [-1,1]){
      const lash=sphere('#30201f',.076,.014,.025);lash.position.set(side*.112,.097,.276);lash.rotation.z=side*.09;headPivot.add(lash);
    }
  }
  // Cabello: superficie continua, con línea frontal y mechones esculpidos.
  const hairColor=state.hair, hs=state.hairStyle;
  function hairSurface(fn,nu,nv,color){
    const verts=[];
    function vertex(u,v){const a=fn(u,v),d=.0005;
      const du=fn(Math.min(1,u+d),v).map((x,i)=>x-fn(Math.max(0,u-d),v)[i]);
      const dv=fn(u,v+d).map((x,i)=>x-fn(u,v-d)[i]);
      let n=[du[1]*dv[2]-du[2]*dv[1],du[2]*dv[0]-du[0]*dv[2],du[0]*dv[1]-du[1]*dv[0]];let l=Math.hypot(...n)||1;n=n.map(x=>x/l);
      return [...a,...n,u,v];}
    for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){let a=vertex(i/nu,j/nv),b=vertex((i+1)/nu,j/nv),c=vertex((i+1)/nu,(j+1)/nv),d=vertex(i/nu,(j+1)/nv);verts.push(...a,...b,...c,...a,...c,...d)}
    const geo=interleavedGeometry(verts);let m=new THREE.Mesh(geo,mat(color,.85));headPivot.add(m);return m;
  }
  if(female){
  hairSurface((u,v)=>{
    let a=2*Math.PI*v,front=Math.cos(a),side=Math.abs(Math.sin(a));
    let edge;
    if(female){
      edge=front>.0?1.10+.77*Math.pow(side,2):1.87+.56*(-front);
    }else{
      edge=front>.0?0.98+.48*Math.pow(side,1.55):1.26+.24*(-front);
    }
    let locks;
    if(hs==='short'){
      locks=female?Math.pow(Math.abs(Math.sin(a*5+.8)),4)*.22:(0.07*Math.sin(a*4.3+0.6)+0.035*Math.sin(a*8.1))*Math.max(0,front+.18);
    }else{
      locks=.07*Math.sin(a*7+1);
    }
    edge+=locks*Math.max(0,front);
    let th=.001+(edge-.001)*u;
    let ridge=female?(1+.018*Math.cos(a*15+th*3)+.013*Math.cos(a*26-th*2)):(1+.012*Math.cos(a*10+th*2)+.008*Math.cos(a*18-th*2));
    const yBase=female?(.025+.354*Math.cos(th)+.012*Math.sin(th)*Math.sin(a*5)):(.045+.336*Math.cos(th)+.007*Math.sin(th)*Math.sin(a*3));
    return [.307*Math.sin(th)*Math.sin(a)*ridge,yBase,.306*Math.sin(th)*Math.cos(a)*ridge];
  },38,96,hairColor);
  }else{
    const fade=hs==='fade',crew=hs==='crew',spiky=hs==='spiky';
    hairSurface((u,v)=>{
      const a=2*Math.PI*v,front=Math.cos(a),side=Math.abs(Math.sin(a));
      const frontEdge=fade?1.11:crew?1.08:spiky?1.15:1.35,sideEdge=fade?1.38:crew?1.47:1.66;
      let edge=front>=0?frontEdge+(sideEdge-frontEdge)*Math.pow(side,1.45):sideEdge+(2.18-sideEdge)*Math.pow(-front,1.2);
      edge+=(spiky?.18:crew?.007:fade?.035:.105)*Math.sin(a*(spiky?9:7)+.7)*Math.max(0,front);
      const th=.001+(edge-.001)*u,crown=Math.max(0,Math.cos(th));
      const r=.307+(fade?.012*crown:0),ridge=1+(spiky?.025:crew?.003:.009)*Math.cos(16*a+th*3);
      let yy=.022+.35*Math.cos(th)+(fade?.065:crew?.012:spiky?.05:.027)*crown;
      if(crew)yy=Math.min(yy,.365);
      return [r*Math.sin(th)*Math.sin(a)*ridge,yy,.307*Math.sin(th)*Math.cos(a)*ridge];
    },38,96,hairColor);
    if(fade){
      // Parte superior más voluminosa, laterales rebajados.
      const top=sphere(hairColor,.238,.091,.232);top.position.set(0,.315,.025);headPivot.add(top);
    }
    if(spiky){
      for(const [x,y,z,rx,rz] of [[-.16,.27,.10,-.25,.40],[-.08,.32,.13,-.35,.24],[0,.34,.12,-.38,0],[.09,.31,.11,-.31,-.24],[.16,.27,.05,-.20,-.45]]){
        const sp=tailoredMesh(hairColor,[[-.075,.001,.001],[-.04,.07,.065],[.02,.071,.06],[.09,.036,.029],[.15,.001,.001]],24);sp.position.set(x,y,z);sp.rotation.set(rx,0,rz);headPivot.add(sp);
      }
    }
  }

  if(hs==='long'||hs==='wavy'){
    // Una cortina de cabello unida al cuero cabelludo, no esferas separadas.
    const length=hs==='long'?1.04:.67;
    parts.hairMotion=hairSurface((u,v)=>{
      const a=(1.03+v*(2*Math.PI-2.06)), wave=(hs==='wavy'||female)?.023: .009;
      const flare=1+.13*Math.sin(u*Math.PI)-.27*Math.pow(u,5);
      const rx=.307*flare,rz=.302*(1-.31*u);
      const wiggle=wave*Math.sin(u*10+a*3)*Math.sin(u*Math.PI);
      return [(rx+wiggle)*Math.sin(a),.025-length*u+.035*Math.cos(a*6)*Math.pow(u,4),(rz+wiggle)*Math.cos(a)-.07*u];
    },44,80,hairColor);
  }else if(hs==='ponytail'){
    const tail=tailoredMesh(hairColor,[[-.76,.001,.001],[-.68,.055,.06],[-.54,.085,.09],[-.35,.105,.10],[-.16,.10,.11],[.03,.065,.065],[.08,.001,.001]],40);tail.position.set(0,-.04,-.285);tail.rotation.x=-.21;headPivot.add(tail);parts.hairMotion=tail;parts.hairRest=-.21;
  }

  // Brazos
  function makeArm(side){
    const g = new THREE.Group(); g.position.set(side*(female?.247:.276),1.745,0); root.add(g);
    const sleeveColor = topColor; const longSleeve=state.jacket!=='none';
    // El hombro redondeado comparte el pivote del brazo y penetra suavemente en el torso.
    const shoulder=sphere(sleeveColor,.119,.122,.128); shoulder.position.y=.005; g.add(shoulder);
    const upper=tailoredMesh(longSleeve?sleeveColor:state.skin,[[-.515,.001,.001],[-.49,.074,.077],[-.43,.083,.086],[-.30,.093,.097],[-.17,.102,.107],[-.06,.108,.115],[.035,.107,.113],[.095,.073,.08],[.125,.001,.001]],40); g.add(upper);
    if(!longSleeve){const shortSleeve=tailoredMesh(sleeveColor,[[-.245,.092,.098],[-.228,.105,.112],[-.12,.117,.121],[-.015,.121,.128],[.065,.103,.11],[.115,.064,.072],[.132,.001,.001]],40);g.add(shortSleeve);}
    const joint=new THREE.Group();joint.position.y=-.46;g.add(joint);
    const elbow=sphere(longSleeve?sleeveColor:state.skin,.084,.094,.087);joint.add(elbow);
    const lower=tailoredMesh(longSleeve?sleeveColor:state.skin,[[-.35,.052,.054],[-.32,.060,.063],[-.24,.068,.070],[-.14,.078,.080],[-.06,.084,.086],[.04,.081,.084],[.095,.001,.001]],40);joint.add(lower);
    if(longSleeve){const cuff=tailoredMesh(sleeveColor,[[-.35,.053,.055],[-.33,.066,.066],[-.29,.068,.068],[-.28,.060,.060]],40);joint.add(cuff);}
    const hand=sphere(state.skin,.055,.083,.044);hand.position.set(0,-.365,.013);joint.add(hand);
    const fingers=[];for(let i=0;i<4;i++){
      const finger=sphere(state.skin,.011,.031,.013);finger.position.set((i-1.5)*.019,-.425+(i===0||i===3?.009:0),.014);joint.add(finger);fingers.push(finger);
    }
    const thumb=sphere(state.skin,.022,.039,.023);thumb.position.set(-side*.048,-.347,.028);thumb.rotation.z=-side*.4;joint.add(thumb);
    return {group:g, upper, lower, hand, joint, fingers, thumb};
  }
  parts.leftArm = makeArm(-1);
  parts.rightArm = makeArm(1);

  // Pantalón de malla continua, con caída recta y sin rodillas esféricas.
  function makeLeg(side){
    const g=new THREE.Group();g.position.set(side*.125,1.02,0);root.add(g);
    const leg=tailoredMesh(pantColor,[[-.65,.001,.001],[-.62,.083,.086],[-.54,.091,.096],[-.40,.101,.108],[-.20,.112,.115],[-.045,.12,.12],[.09,.11,.11],[.13,.001,.001]],32);g.add(leg);leg.material.detail=.8;
    const knee=new THREE.Group();knee.position.y=-.58;g.add(knee);
    const shin=tailoredMesh(pantColor,[[-.54,.001,.001],[-.525,.076,.083],[-.45,.080,.086],[-.26,.084,.089],[-.09,.088,.095],[.035,.089,.095],[.09,.001,.001]],32);shin.material.detail=.8;knee.add(shin);
    const shoeColor=state.shoeColor==='black'?'#171a20':state.shoeColor==='white'?'#eef4ff':state.shoeColor==='brown'?'#694631':state.shoesType==='shoes'?'#16191e':state.shoesType==='sport'?'#d3dcef':'#eef4ff';
    const soleColor=state.shoesType==='shoes'?'#14161a':'#c1cbd7';
    const ankle=new THREE.Group();ankle.position.y=-.55;knee.add(ankle);
    const shoe=sphere(shoeColor,.105,.083,.174);shoe.position.set(0,-.03,.057);ankle.add(shoe);
    const sole=sphere(soleColor,.11,.025,.181);sole.position.set(0,-.08,.057);ankle.add(sole);
    return {group:g,shoe,knee,ankle};
  }
  parts.leftLeg=makeLeg(-1);parts.rightLeg=makeLeg(1);

  if(state.outfit==='senati'&&state.jacket==='hoodie'){const hood=sphere(topColor,.23,.14,.17);hood.position.set(0,1.92,-.16);root.add(hood);}
  // Emblema blanco inspirado en la foto: S geométrica dentro de un hexágono, SENATI debajo.
  if(state.outfit==='senati'||casualFormal){
    const canvas=document.createElement('canvas');canvas.width=256;canvas.height=256;const ctx=canvas.getContext('2d');
    ctx.fillStyle='#ffffff';
    function shape(points){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill();}
    shape([[96,23],[157,23],[172,46],[110,46],[89,78],[106,101],[141,101],[133,88],[111,88],[102,75],[111,62],[144,62],[166,90],[150,118],[94,118],[66,80]]);
    shape([[163,57],[190,92],[161,139],[100,139],[84,123],[150,123],[172,92],[153,71],[118,71],[110,82],[102,72],[113,57]]);
    ctx.font='bold 44px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('SENATI',128,190);
    const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;
    function decal(w,h,x,y,back=false){
      const vertices=[],n=12;
      const vert=(i,j)=>{const u=i/n,v=j/n,xx=x+(u-.5)*w*(back?-1:1),yy=y+(v-.5)*h;return [xx,yy,(contour(xx,yy)+.016)*(back?-1:1),0,0,back?-1:1,u,v];};
      for(let i=0;i<n;i++)for(let j=0;j<n;j++)vertices.push(...vert(i,j),...vert(i+1,j),...vert(i+1,j+1),...vert(i,j),...vert(i+1,j+1),...vert(i,j+1));
      const geo=interleavedGeometry(vertices);root.add(new THREE.Mesh(geo,new THREE.MeshBasicMaterial({map:tex,transparent:true})));
    }
    decal(casualFormal?.085:.111,casualFormal?.085:.111,.15,1.65);
    if(state.outfit==='senati')decal(.205,.205,0,1.66,true);
  }
  applyExpression();
  if(!buildingPeer)updateTag();
}

function applyExpression(){
  if(!parts.mouth) return;
  // reset defaults
  parts.mouth.scale.set(1,1,1); parts.mouth.position.set(0,-.142,.256);
  parts.browL.rotation.z=parts.browRest[0]; parts.browR.rotation.z=parts.browRest[1];parts.browL.position.y=parts.browR.position.y=parts.browHeight;
  parts.mouth.visible=true; parts.irisL.scale.y=parts.irisBase[0]; parts.irisR.scale.y=parts.irisBase[1]; parts.irisL.position.y=.025; parts.irisR.position.y=.025;
  parts.pupilL.scale.y=parts.pupilBase[0]; parts.pupilR.scale.y=parts.pupilBase[1];
  if(state.expression==='neutral'){
    parts.mouth.scale.set(.038,.028,.020);
  } else if(state.expression==='happy'){
    parts.mouth.scale.set(.042,.022,.013); parts.mouth.position.set(0,-.145,.246);
    parts.browL.position.y = parts.browHeight+.008;
  } else if(state.expression==='surprised'){
    parts.mouth.visible=true; parts.mouth.scale.set(.048,.060,.022); parts.mouth.position.set(0,-.14,.248);
    if(!parts.surprise){ parts.surprise=sphere('#9d554d', .05,.08,.03); parts.surprise.position.set(0,-.14,.245); parts.headPivot.add(parts.surprise); }
    parts.surprise.visible=true;
    parts.irisL.position.y=.00; parts.irisR.position.y=.00;
    parts.browL.rotation.z=-.15; parts.browR.rotation.z=.15;
  } else if(state.expression==='serious'){
    parts.mouth.scale.set(.048,.014,.012); parts.mouth.position.set(0,-.142,.256);
    parts.browL.rotation.z=-.15; parts.browR.rotation.z=.15;
  } else if(state.expression==='wink'){
    parts.mouth.scale.set(.041,.023,.013);
    parts.irisL.scale.y=.006; parts.pupilL.scale.y=.003;
    parts.browL.rotation.z=.2; parts.browR.rotation.z=-.08;
  }
  if(parts.surprise && state.expression!=='surprised') parts.surprise.visible=false;
  parts.mouth.position.z=.265;
  parts.faceRest={mouth:[parts.mouth.scale.x,parts.mouth.scale.y,parts.mouth.scale.z],iris:[parts.irisL.scale.y,parts.irisR.scale.y],pupil:[parts.pupilL.scale.y,parts.pupilR.scale.y],eyeY:[parts.irisL.position.y,parts.irisR.position.y]};
}

function updateTag(){
  $('nameTag').textContent = state.name.trim() || 'Jugador';
  $('playerName').value = state.name;
}

// UI color swatches
function makeSwatches(id, colors, key){
  const holder = $(id);
  colors.forEach(c=>{
    const b = document.createElement('button'); b.style.background=c; if(state[key]===c) b.classList.add('active');
    b.onclick = () => { state[key]=c; [...holder.children].forEach(x=>x.classList.remove('active')); b.classList.add('active'); buildAvatar(); };
    holder.appendChild(b);
  });
}
makeSwatches('skinSwatches', ['#f5c8a8','#e9b28b','#d4956c','#ad6f49','#7f5038'], 'skin');
makeSwatches('eyeSwatches', ['#5f4433','#1d1c21','#4d7d64','#4f7bb3','#8b5ac6','#8f9a9e','#a17a38'], 'eye');
makeSwatches('hairSwatches', ['#533424','#1c1f27','#7f4c2d','#d29a54','#b84f31','#6945c9','#2c201d','#96908b'], 'hair');

$('playerName').addEventListener('input', e=>{ state.name=e.target.value; updateTag(); });
const studentLabels={student:'Alumno',admin:'Administrador',visitor:'Visitante'};
function studentInfo(a){return studentLabels[a.studentRole]||'Visitante';}
$('backpackChoice').onchange=e=>{state.backpack=e.target.checked;buildAvatar();};
$('expression').onchange = e => { state.expression=e.target.value; applyExpression(); };
const hairOptions={
  male:[['short','Corto texturizado'],['fade','Degradado'],['crew','Corte militar'],['spiky','Puntas cortas']],
  female:[['wavy','Ondulado'],['long','Largo'],['ponytail','Coleta']]
};
const modelHair={male:'short',female:'long'};
function updateHairOptions(){
  const select=$('hairStyle');
  const opts=hairOptions[state.model];
  select.innerHTML=opts.map(([v,t])=>`<option value="${v}">${t}</option>`).join('');
  const allowed=opts.map(o=>o[0]);
  if(!allowed.includes(state.hairStyle)) state.hairStyle=modelHair[state.model]||allowed[0];
  select.value=state.hairStyle;
}
function syncUpperOptions(){
  const sel=$('jacket');
  if(state.outfit==='senati'){
    sel.innerHTML='<option value="none">Polo SENATI</option><option value="light">Casaca SENATI</option><option value="hoodie">Casaca con capucha</option>';
    if(!['none','light','hoodie'].includes(state.jacket)) state.jacket='none';
  }else{
    sel.innerHTML='<option value="light">Blazer formal</option><option value="none">Camisa casual</option><option value="hoodie">Blazer largo</option>';
    if(!['none','light','hoodie'].includes(state.jacket)) state.jacket='light';
    if(state.jacket==='none' && state.tie==='on'){} // permitido
  }
  sel.value=state.jacket;
}
for(const btn of document.querySelectorAll('#modelBtns button'))btn.onclick=()=>{
  const next=btn.dataset.model;if(next===state.model)return;
  modelHair[state.model]=state.hairStyle;
  state.model=next;state.hairStyle=modelHair[next];
  updateHairOptions();
  for(const b of document.querySelectorAll('#modelBtns button')){const selected=b===btn;b.classList.toggle('active',selected);b.setAttribute('aria-pressed',String(selected));}
  buildAvatar();
};
$('hairStyle').onchange = e => { state.hairStyle=e.target.value; buildAvatar(); };
updateHairOptions();
syncUpperOptions();
makeSwatches('shirtSwatches',['#0d56b6','#1c3358','#22334a','#f1f5fa','#8b3246','#22262d','#5c738f'],'shirtColor');
makeSwatches('pantSwatches',['#2a2e39','#17191f','#233e69','#847b6e','#553e35','#57605a'],'pantColor');
for(const key of ['eyeSize','browStyle','shoeColor','tie'])$(key).onchange=e=>{state[key]=e.target.value;buildAvatar();};
$('jacket').onchange = e => { state.jacket=e.target.value; buildAvatar(); };
$('shoesType').onchange = e => { state.shoesType=e.target.value; buildAvatar(); };
$('heightScale').oninput = e => { state.heightScale = Number(e.target.value)/100; $('heightVal').textContent = `${e.target.value}%`; avatarRoot.scale.setScalar(state.heightScale); };
[...document.querySelectorAll('#outfitBtns button')].forEach(btn=>btn.onclick=()=>{ [...document.querySelectorAll('#outfitBtns button')].forEach(x=>x.classList.remove('active')); btn.classList.add('active'); state.outfit=btn.dataset.outfit; if(state.outfit==='casual'){state.jacket='light';} else {state.jacket='none';} $('casualOptions').hidden=state.outfit!=='casual'; syncUpperOptions(); buildAvatar(); });
[...document.querySelectorAll('.anims button')].forEach(btn=>btn.onclick=()=>{ [...document.querySelectorAll('.anims button')].forEach(x=>x.classList.remove('active')); btn.classList.add('active'); state.anim=btn.dataset.anim; timer=0; });
buildAvatar();

// Simple orbit controls
let orbitY = .0, orbitX = .25, distance = 6.2, dragging=false, lastX=0, lastY=0, previewFace=false;
renderer.domElement.addEventListener('pointerdown', e=>{ if(playing){renderer.domElement.requestPointerLock?.();return;} dragging=true; lastX=e.clientX; lastY=e.clientY; renderer.domElement.setPointerCapture(e.pointerId); });
renderer.domElement.addEventListener('pointermove', e=>{ if(!dragging) return; orbitY -= (e.clientX-lastX)*.01; orbitX = Math.max(-.2, Math.min(1.0, orbitX - (e.clientY-lastY)*.008)); lastX=e.clientX; lastY=e.clientY; });
renderer.domElement.addEventListener('pointerup', ()=>dragging=false);
renderer.domElement.addEventListener('wheel', e=>{ e.preventDefault(); if(playing){gameDistance=Math.max(1.9,Math.min(6.4,gameDistance+e.deltaY*.003));}else distance=Math.max(2.5, Math.min(9.5, distance + e.deltaY*.003)); }, {passive:false});

let timer = 0;
// IK de dos segmentos para dirigir las palmas sin atravesar el torso.
function aimArm(arm,target,pole){
  const A=arm.group.position,L=.46,M=.365,delta=[target[0]-A.x,target[1]-A.y,target[2]-A.z];
  const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),norm=a=>{let n=Math.hypot(...a)||1;return a.map(v=>v/n)};
  const u=norm(delta),d=Math.min(L+M-.004,Math.max(Math.abs(L-M)+.004,Math.hypot(...delta)));
  const a=(L*L-M*M+d*d)/(2*d),b=Math.sqrt(Math.max(0,L*L-a*a)),bend=norm(pole.map((v,i)=>v-u[i]*dot(pole,u)));
  const e=u.map((v,i)=>v*a+bend[i]*b),upper=norm(e),lower=norm(u.map((v,i)=>v*d-e[i]));
  const angles=v=>[-Math.asin(Math.max(-1,Math.min(1,v[2]))),Math.atan2(v[0],-v[1])];
  const [x,z]=angles(upper);arm.group.rotation.set(x,0,z);
  const c=Math.cos(z),ss=Math.sin(z),cx=Math.cos(x),sx=Math.sin(x);const rx=c*lower[0]+ss*lower[1],ry=-ss*lower[0]+c*lower[1],rz=lower[2];
  const [ex,ez]=angles([rx,cx*ry+sx*rz,-sx*ry+cx*rz]);arm.joint.rotation.set(ex,0,ez);
}
// Two-segment leg IK: the hips and knees follow the requested ankle position.
function naturalLeg(leg,y,z,roll=0){
  const L=.58,M=.55,d0=Math.hypot(y,z)||.001,d=Math.max(.04,Math.min(L+M-.003,d0));
  const knee=Math.acos(Math.max(-1,Math.min(1,(d*d-L*L-M*M)/(2*L*M))));
  const hip=Math.atan2(-z,-y)-Math.atan2(M*Math.sin(knee),L+M*Math.cos(knee));
  leg.group.rotation.x=hip;leg.knee.rotation.x=knee;leg.ankle.rotation.x=-hip-knee+roll;
}
// V28: resolver la posición de los tobillos DESPUÉS de suavizar la cadera.
// La coordenada de apoyo .275 deja la suela sobre el plano del escenario.
function solvePlantedFoot(leg,target,roll=0){
  const root=parts.root;
  const v=leg.group.position.clone().set(target.x,target.y,target.z)
    .sub(root.position).applyQuaternion(root.quaternion.clone().invert())
    .sub(leg.group.position);
  // Abducción para alcanzar la componente lateral sin girar las rodillas hacia fuera.
  const abduction=Math.atan2(v.x,-v.y),y=-Math.hypot(v.x,v.y),z=v.z;
  const L=.58,M=.55,d=Math.max(.05,Math.min(L+M-.001,Math.hypot(y,z)));
  const knee=Math.acos(Math.max(-1,Math.min(1,(d*d-L*L-M*M)/(2*L*M))));
  const hip=Math.atan2(-z,-y)-Math.atan2(M*Math.sin(knee),L+M*Math.cos(knee));
  leg.group.rotation.set(hip,0,abduction,'ZXY');
  leg.knee.rotation.set(knee,0,0);
  // Deshacer las rotaciones de pelvis, muslo y rodilla: el zapato no patina angularmente.
  leg.ankle.rotation.set(roll,0,0);
  const sole=leg.ankle.quaternion.clone();
  leg.ankle.quaternion.copy(root.quaternion).multiply(leg.group.quaternion).multiply(leg.knee.quaternion).invert().multiply(sole);
}
// V29 · Captura de movimiento de los cuatro FBX aportados por el estudiante.
// Curvas remuestreadas, normalizadas al frente del avatar y adaptadas a sus articulaciones.
// 17 valores por pose: pelvis, brazos, tobillos y balanceo de pies. No se usa la malla Mixamo.
// V30: samples derived from the original FBX files at 30fps.
// 17 channels in each clip, signed 16-bit delta encoding. No clipping during extraction.
// Walking Left Turn: pelvis heading removed. Jumping Down: landing motion only.
// PHP decodes once per page; the binary checksum and length are validated.
const mix30Encoded=<?= json_encode(base64_encode(function_exists('gzdecode') ? (gzdecode(base64_decode('H4sIAAAAAAAC/81aCZhU1ZU+91V10fsONIsIGFEQ2VREFkWCGFBUaCLgApJIFLcPhWwjMKCoCEnU0YAi+QxRidFEB8VEdNRMxAXZZJOtCc0OzdL0Bl1dVffMf89bqqqrqhsyM19S96uqt9zlLP8595zz3mjyUYjr+CvewEe5kk9zgHJIUSa1pPPQSiiX/BThM3ySd/MJ9KhmoiyMyqQi3G1FxejfgiwaygU4zqMg5vBRGmmu5QhbxJi9GtcacDUDI3PRJw1zWtTAx9FOc5DrcVfhagAtk9awH/cVZqrCupoZ5xm468OYIGY7g/4as7XAyvmYz3BQjb5mFeYWlO60AOZYSIvpaXqYxtH11J/Op0LMs5lf4Ud4JFopf5/H82SextN5Br/EX2MWBb560nCaQJNpGj1Dr9JSWkSd1WbeyGt5PW/mrfwtjr8F3V1oIOYdg959MeZi6kgdqA2kEKA6zLQPfXeD1mzwRJBhEBRWc1vI+RDXcB5dQYMwxqLDfASUZ4Gfw/wNr+CX+Wl+nJ/kZbwd1OSBxwtpLM1Cm0qTaAikHoFsq9FrNi/gufwUL+GP+CCk1IluBM1P0y/pWXoBnL9A82kGTaHRGHUVXYQV6qDBLfweRsziH/KDWOVX/Az/Z2QXuNoOik9CZ2kU5jCobgVJtKI+NBQ83oSZB4Pi7tQO9Cj0yIIsgxjzGShewasgmbW8jrvrtzD3O+CjAnNYQEE6taXO1JX60fcwU0/qRpdglsuoF6RVAIrCkFQNMOUHUur5FCT2Of+Z3+dBGJ2PNbLRp4EP8GqsdYj38t9xfBwoYM7E3RLQ0wEzdYYke0Cew6GRXDoCHjfwNvTdx8e4p/oLfwJ9NXAHoLoM93Y5nFrQiwJ+DLKUNAu6M5wZmvvSKLqdRkBuIS7jL3klL+c6DPCrvUDFSCrn13kptPUkdDAXGpvNc3D8C0j0WX6e5+P3BV4IrH2K0US96S56Clj6gNbRAXrMP0zfon+gx+sHtNb96Vo1TrVVC2kA8En4tnYsy9hDIWQ3ESP96k11RLWw3leTaQr354/1nXqSXgS7y5fmp9NARSXvATrPcA5mKMHYCDSxHZoxGtoDCfshnzSq51yR2HeoPWSSh1aAnn6Rg4X7OVi9rUj1e3QdaM+mY5DbF/xX2Eg55u4OTWqssw6yPAhtaMjS57XF/ByksIAf5Z8CnUYef+T96DGQfkpLaDl9QWVURUoF1FFaD4S2p9VAzQKR2a95Mf8Wcl0Kyb0MueUCF5pbQrMz6G0K0ouq1MqxLlLPcBrv1Iv1TLSp+ke6UldHanU9V9BVKkd9RnPoSvDSBhxegNaGNvKl8ACdoMs18HY7QXc6/MH16NWVaoGO9aDwCCTwM7UC987Av7SEzYyC9ldBi5+J/8qlYfQQXU77oNN1XAgJZwCbQdhyD2hsO/AWhv/xw27a4/oW3gHJjM1SCh5OP67H6OWRb8PvhHtE8nUp19B9VomvnW+5dVT9Rv1B3WYtAXre4ktoLWWpKZDhImirDaxuPs2FPiZyP6y6lQ/UfajL+U3YZT+erF/Xh3kmPcOr9GAeQgVqjRqM+W6kT3RX/QSPJqZ1aqx1GTDznqpWr6g36Se8RP9QT9BfR7aFr4nM1O+GfwxrvRqS+Q48zAr4mFsguzraDh1P5zL9G301vNNbXFIzJPJ7PZx20UOqXN2tSiidD+k50MyNdCv9nFbRGdjy5sgyHgAs1cH+ZvPfuAfdgPt5mPtC3N0FFL4OmQyHhJ7yX60360HwFe8CU8YO76Y36Bq1SM1SF6kVdDO9wD24vy7Q09T9aoT6lqr4HX2H7qgL9WBdrqfwKFpJvdRIdYz+A3qcmV0Xuid0MjQuMoEeh2Fb9LH1J9/t/g+sqb5ytZiyeI+eqNeEx9NO4Ok0D4aHv4T+C75mG3xOGfyJwcPVNB4I2YQrU+gx6qbuU7cqpV4CpifxBv25PqQzeCyQvAQeqkgsqEt4sS7G/jEOeL5XzVObcfU1uljdpIYqS73Ghbq3HqEzdLZvrH+0r4/1iaWse2gF3xIOhaZH8iMbw6XhETTSWq+X0ERVr+hf4MMcPVbn1Ptcxp3rR/2veYn/3MXJe7N87H/3zD2OfpuaOZ7aeGlGxyfvr7zjxr/uDmW+llyx54ldye2tvN/GNCSjPba3SinFxiOj5+41lUL6R7ipOeNpSZR57Ce2d6zE3KuN52pO0rFnKo4DdQ44bKyjRPk37hU/SxRt0XOVhNamEW60Pzhm9ei8WqJojZgtCztWC0QVLdAynOM0icfNvu13ji0nHopfJYLdrQF7UpAbJGavxy4ZlNaAFpJf+2o12xwYpMajMV7KyTCv4uRoIfIowr6bTYb2TLQMoT0g2YJNrR21mBUt4crswLY0fDKXoTvkUFov2UPQ4aLBoz/ocGRzUo8RZj7dBO4qVSJaWeQcwa9fYko3vvRL8zky9nvnVgyfyjtz54nOGYlpWs4NR2GhNNEOU1lNMsuPIs1EnZmOZF1q3ZjO8qi3HL4MUkxfH8V6HBtpNr1hr0Vpj7/i8mVToTne70Y/3+im/Ox+xJ8ViOZN/ncS0f4xZKlVyI9qscebVidHIUei8bI0PKcLsrIQYeUibimSVkAmps4B6rIRuxTK9fNFm//IfpXog44i5jBUHwfFp4TyGqG4VjLEaqE4CPrMpwE9KsBTPdvWFJG8JQCcZ0v+WwjaioXGfNBqOMmWnDFfuDDX8+RaPjhtzrdVOOhjWcvnWFlANG0ft/CabX32ffvYkuYTrPidM9eLsIMLLfp3rdH1HGHPFkMOSkIOSly0h+VOFNnauRfv6ZWzvt+hKuBQnA5ppTtUR+mNx3n8bunahY7BcdijMSRUu9RHhNawR6fdwkKhO5tre1quE32q3Wvak0nI86Ih72uvq4V3HeNVleORbTkk7o+WY6mGP5vPtDjf4/dyNb+X/5ITWcT6fveK5Xlln8jKtoVYWw85tAcdmcTSpT2/oD27d/ck7XCmHIp9ng79Mec2oqIeye/wFPWjsV5Ded6U+WWt2farGpSZDPkUWiUs74T3PeH4jzrZF+xd4gx624iLyPlp2R1cvbpo8wu6MsV/5Ik12p4jR/xJvtSnMgV7GbJ7GQ9r20yGjEp3di+f6Mneh+2PzZ0SzISwfp14slp4imqH+uPiP4y3qPP2M5tyd5dr8NAU9ryv2Ztcn5fpUJmL/0y5kivHWRIbuBRnye5r77w+h6LonuUXGzPVm5dTxN2x+05inNZ4Z2q8S6lmoq7m47Kmor/mR6kmIsfYZsVFXqki5/ij+CwjMSJOlWFk/lMywfhIO7nUzi1z/Nf/bDoL6cTmKYnIVSli/mR5QWxPlZChJM/ekttOY4qaQ1RiJpLcGpNRGB/dqyYj/eS5n/kNcSpri41RybO05HJIbvGq0WzuvuRe0+yOVjErJtLuzpRKislsPX5sdO3ECDHR1mJpUdR07SH59WTyWJvEthP9cTIEJffeZ1NrUWftsymJ1JNl66ksJ9HmGnvoKEaT5dCJMkj8ptq1Uunw/8r/JsqoOXv+Z33U/wO3Tc0+N2kFKhGnUZtvDqWp/FyyGh2lqJ01FQNxXG7QuOaYzAs3vh6bKyfHXTIeVKP/5q0yHtu5MZ5WnUXtM95vJK/kJfOEjWOj5H5OJYxtagdItSelqrUlVghTx3gqLkKyv5oTK5BnKzeibZaNVvtXx1RRGhDxH+O9vI3X8ee8ir/itWhfoa3hTVzGFVi5mLrT9XQrTaBS6kcdEfOf5r/zF/wWL+ApfAN35gAHdUT35nv5IX5VnpBWcRZ1o2sxahJNpnvxvZ1upmF0JV1M7eUJY8R50hfdJ62YqvadXCDPhnNwHEaecYb9Ur1rTZdTH7qCBtJQuoGmgKaJdAuNwdxXYvwB/ob/xhv5I17Jj/IkvoOf5A04r+R8Oh902/m0nXu0AiXmvYSOdBPdj/kU7rbF1Wx5G6EKXPwCo+fzMv4Y85XzUTa54gnIK8R2JTFX3l7wYV4LmY4tXTujMfm0kuevRsdp6BegsOgwzBno66d6ZFs5kruZCqOhx2Q+JvPzkcmAA5KZBiXDN3Iy71AoOim1Gx91xr1TyN/sfKwK/B3nI6DMkuqMmaFactFaya5MXhhBX/Nx828j6+MqT46L5SluBST3Nr/Gz/IicLyOD3G66P1h+hHdDRmPhS6vxcwf8sPchy/l7jwe7d/5j1hrEPWia+hOeoDG0Wh8J6JdR5dSX+pEa3kmj0K/L6GJD6GfHLqQulAP6LCQjgJzG7FSS7oMev0+xt6GNQpBcUgqU2lOBapInj+3o6nKzjzNE/siSKQb9aZLqCvm64oZemLmTpAUAS0VvIN3IjvvgnVG0HjQNAz6bid5dAbVQJ8bgO8v+b/5A9BUA7RdTAMwRzrt4K+B/W8g+ZOgrBJaKwC1/TBPB+hjP+hdz1vwuwV28hm/z+/idysknUNtQVEbZO3p0AA72t5cF3DeQKnEbLt5F2zqAGY2KMyH5E3F7TzwXkr3wUb6Ux2sajqP4Rshswn8IM/g5/lPWLFS5NaXhqBdAR4P8HJ+jhcCmQF6jErUPPWGmqpCNAe01vKbfBt35d58H+yA5Jn/A5BBf2C9CBINQNuHYaNrwMFWeX+hzqlGmXdhvgq1lncpNG/nv/AbsIJfQ8d/BdWtQEFPuopGQtNP06/oJVqA/x8DI4f5JVjsEFjc/byYl0K2lZwHiyyBPDpA6jV8UJ6JW9DPYCDpDtCUTfshn9ZAZhnuhkDHR1jvS0hzNdoeSLQd+O1Gg2DvA4FElopQFnhvI3Zr3hAylpRJo8KWU7ex5E2eQrEiu7qkgYG9oP0U5NAR+u0OC28Ab4dxdSe43wgEfgoU7ADFdvUjTeqhBkP74A//DD2bt2G6A53z6FX6iObSd+GFgvJ2yXLIdxPsLAc8tgItlfClJ0FnmlR8a8HzdrQ9WN08zc+QKrd5j+nTGuXkCkrqPqZa0hL4aY+ZcyCRSjSCtEvp5/QkPQJbyqKt/HueCw97M38X6HiIXxFUKKzTGvjvCxn1AvLWAROP8YvQbn9aSV1UqRqgqug53K+BdGdwKXD1E34HuiiAZopAjfEU1ZCIqSQ14PpueafFUOxzKvg+qfjZ1Te7+mXXBdO8Gqgvplbmd9Bv9/I59TTDZxYQnwa5msrTGXiXEnDYDZbbGe0C2F9rnJ/C2sbqw+jBXl3dcuqdYWfPMh7AruPVY67TXlUq6FVMG7hrgBrto9HMzOdpQju1cds3pjv+xv4WQ6td4RWGQXoB+hy7wXjIfiAP4Mu5C3eCfc0A0o0k0p1qosu38rJLy1nFll44Zs+Lzd5s+pbhvv2USbON5YDU17KlclYo7/EUS5XevElXBVTvExRvwW69kn/Hs3kaz4OPPQQ89sN+ey9Nhz+YT8/S8/QE7HQyDYcPyMDubd7eOiHPNw7IO1AnYA/lsAHz3slezFqOtgetXO7Xsk+qi0azOo7iWWQJGsxuzpD7aakU1sgzCPMkogLnOUC1eVfOPGsohp6vowdhQ0/Aa82mF6marlOPqEvVMqB3Nd/NEf2eXqTv0r10mr5HXwvt7KfWajUQUgykRhwNBuWNMEvwFZC3jkJSyQxKhdPGbUSOQ85+bMcVEfgU2/LcSMPGgv0cM92p5/ucpxFE9viIUw2tk0puA36rEA2cAk7zoRvbqoPgdTdkV8/nAzHFsP1K8SQGxxEnGnBjHi2eLORFCiFnBbfGGnQq30HZ310cx0eI7tMR5dTOo1gyuMkW32ieOeXKk51i2LrZK8+jY7D9mdhZRvL1PIKHcg9ui/htKRBxEay/EmuaZxvsSNpGrCLLe/4Z+6QkVQ2vzBlt49jnvEGZLvXqDNnNi6GzIsGxDzg+CNTtB9rMjrSSf8tzsAPOw758mIuA1x/Qv8EHPk+LaREtpF/So4j2/LRP3hcMSgW6Hmg7AdQekVr2QWhhD2bcAbvYhLbDeXcvKJSz97yOvGcPzO0dr2ZsNSTP+urxPYJ5yoDjTNlzCiTeM60lYo6bYF0/g3eeQbNA3xO0hvqoJWqa+hpe/G3guIDX6LX6uC6GnxiP3fEKcDMGHu5RNu+EKZGE2ZtMhFEjlrJP0NUCtnIB+uUJJWfQM+A9/9UczdL/B2t3LbRuKwAA')) ?: '') : '')) ?>;
const MIX30=(()=>{
 const raw=atob(mix30Encoded);
 if(raw.length!==11118)throw new Error('No se pudieron cargar las animaciones de Mixamo (V30). Comprueba la extensión zlib de PHP.');
 const bytes=Uint8Array.from(raw,c=>c.charCodeAt(0)),view=new DataView(bytes.buffer);
 const out={};
 for(const [name,n,offset] of [['walk',37,0],['run',20,629],['idle',181,969],['jump',89,4046]]){
   const frames=new Float32Array(n*17);
   for(let k=0;k<17;k++){let sum=0;for(let i=0;i<n;i++){sum+=view.getInt16(2*(offset+k*n+i),true);frames[i*17+k]=sum/2048;}}
   out[name]={frames,n};
 }
 return out;
})();
function mix30Sample(name,phase,out,loop=true){
 const {frames,n}=MIX30[name],period=n-1;
 const pos=loop?((phase%1+1)%1)*period:Math.max(0,Math.min(n-1,phase));
 const i=Math.floor(pos),t=pos-i,t2=t*t,t3=t2*t;
 const idx=x=>loop?(x%period+period)%period:Math.max(0,Math.min(n-1,x));
 const a=idx(i-1)*17,b=idx(i)*17,c=idx(i+1)*17,d=idx(i+2)*17;
 for(let k=0;k<17;k++){
   const v0=frames[a+k],v1=frames[b+k],v2=frames[c+k],v3=frames[d+k];
   const v=.5*((2*v1)+(-v0+v2)*t+(2*v0-5*v1+4*v2-v3)*t2+(-v0+3*v1-3*v2+v3)*t3);
   out[k]=Math.max(Math.min(v1,v2),Math.min(Math.max(v1,v2),v));
 }
 return out;
}
const mix30Buffer=()=>new Float32Array(17);
const mix30lerp=(a,b,w)=>a+(b-a)*w;
function mix29Pose(dt){
 const anim=state.anim,walking=anim==='walk',running=anim==='run',jumping=anim==='jump';
 if(!walking&&!running&&!jumping&&anim!=='idle'){parts.mix30=null;return null;}
 const scale=Math.max(.45,(state.heightScale||1)*.65);
 const speed=walking||running?(playing?Math.max(0,parts.motionSpeed??(running?2.65:1.35)):(running?2.65:1.35)):0;
 const g=parts.mix30||(parts.mix30={phase:0,idle:0,run:0,weight:0,speed:0,kind:'',ready:false,a:mix30Buffer(),b:mix30Buffer(),c:mix30Buffer(),j:mix30Buffer(),p:mix30Buffer(),last:mix30Buffer(),feet:[{leg:parts.rightLeg,target:{x:0,y:0,z:0},roll:0},{leg:parts.leftLeg,target:{x:0,y:0,z:0},roll:0}]});
 const e=1-Math.exp(-dt*9);
 g.speed+=(speed-g.speed)*e;g.idle=(g.idle+dt/6)%1;
 g.weight+=(Math.min(1,g.speed/.32)-g.weight)*e;g.run+=((running?1:0)-g.run)*e;
 const cadence=(.833333+.55*g.run)*Math.min(2,Math.max(.25,g.speed/(1.35+1.3*g.run)));
 if(g.speed>.025)g.phase=(g.phase+dt*cadence)%1;
 // Align the heel contact of the same anatomical foot (walking frame 7, running frame 4).
 mix30Sample('idle',g.idle,g.a);mix30Sample('walk',g.phase+7/36,g.b);mix30Sample('run',g.phase+4/19,g.c);
 const p=g.p;
 for(let k=0;k<17;k++)p[k]=mix30lerp(g.a[k],mix30lerp(g.b[k],g.c[k],g.run),g.weight);
 let previewLift=0;
 if(jumping){
   let stage=parts.jumpStage,u=parts.jumpProgress||0;
   if(!playing||!stage){const t=timer%.79;stage=t<.10?'prep':t<.61?'air':'land';u=stage==='prep'?t/.10:stage==='air'?(t-.10)/.51:(t-.61)/.18;if(!playing&&stage==='air')previewLift=4*.34*u*(1-u)/scale;}
   u=Math.max(0,Math.min(1,u));
   // Original FBX has a raised platform. Select the push-off, flight and landing segments
   // but do not reproduce the drop or horizontal root translation.
   const frame=stage==='prep'?16+15*u:stage==='air'?35+17*u:52+22*u;
   mix30Sample('jump',frame,g.j,false);
   const w=stage==='prep'?u:stage==='land'?1-u:1;
   for(let k=0;k<17;k++)p[k]=mix30lerp(g.a[k],g.j[k],w);
   p[0]=stage==='prep'?-.13*Math.sin(u*Math.PI/2):stage==='air'?-.035*Math.sin(u*Math.PI):-.15*Math.pow(1-u,1.4);
   // Use the original asymmetry of the legs, with a modest tuck instead of a platform drop.
   const tuck=stage==='air'?Math.sin(Math.PI*u):0;
   p[10]=(.065+Math.max(0,p[10]-p[14])*.12)*tuck;
   p[14]=(.065+Math.max(0,p[14]-p[10])*.12)*tuck;
   p[11]*=.40;p[15]*=.40;p[3]*=.55;p[6]*=.55;p[5]*=.60;p[8]*=.60;
   p[12]*=.22;p[16]*=.22;
 }else{
   // Running clip is a sprint (~5.9 m/s). Retarget it to the 2.65 m/s in-game run.
   // Body and ankles share a common height target; feet do not inherit the sprint's large lift.
   const liftScale=mix30lerp(.74,.34,g.run),strideScale=mix30lerp(.76,.57,g.run);
   p[0]=p[0]*.55-g.weight*(.065+.065*g.run);
   p[10]=Math.max(0,p[10])*liftScale;p[14]=Math.max(0,p[14])*liftScale;
   p[11]*=strideScale;p[15]*=strideScale;
   p[3]*=mix30lerp(.85,.63,g.run);p[6]*=mix30lerp(.85,.63,g.run);
   p[5]*=mix30lerp(1,.74,g.run);p[8]*=mix30lerp(1,.74,g.run);
   p[12]*=.40;p[16]*=.40;
 }
 const f=g.ready?1-Math.exp(-dt*(jumping?26:22)):1;
 for(let k=0;k<17;k++){g.last[k]+=(p[k]-g.last[k])*f;p[k]=g.last[k];}
 g.ready=true;g.kind=anim;
 const root=parts.root;root.position.y=.38+p[0]+previewLift+(parts.groundOffset||0)/scale;root.rotation.set(p[1]*.65,0,p[2]*.6);
 parts.rightArm.group.rotation.set(p[3],0,Math.max(.08,Math.min(.29,Math.abs(p[4]))));
 parts.leftArm.group.rotation.set(p[6],0,-Math.max(.08,Math.min(.29,Math.abs(p[7]))));
 parts.rightArm.joint.rotation.set(p[5],0,0);parts.leftArm.joint.rotation.set(p[8],0,0);
 parts.headPivot.rotation.x=-p[1]*.45;parts.headPivot.rotation.y=(parts.lookYaw||0)*.45;
 const d=playing?(parts.gaitDirection||[0,1]):[0,1],dir=walking||running?d:[0,1];
 for(let i=0;i<2;i++){
   const foot=g.feet[i],leg=foot.leg,k=i===0?9:13;
   const x=leg.group.position.x+p[k]*.42+p[k+2]*dir[0],z=p[k+2]*dir[1];
   let y=.275+Math.max(0,p[k+1])+previewLift,roll=p[k+3];
   const step=parts.stepGround;
   if(playing&&step&&step.floor===0&&building&&activeScene==='piramide'&&!insideFootprint(step.x,step.z,building.footprint)){
     const c=Math.cos(step.yaw),q=Math.sin(step.yaw),wx=step.x+(x*c+z*q)*scale,wz=step.z+(-x*q+z*c)*scale;
     if(outdoorStair(step.x,step.z)||outdoorStair(wx,wz))y+=Math.max(-.22,Math.min(.34,(outdoorHeight(wx,wz)-step.y)/scale));
   }
   y+=Math.abs(Math.sin(roll))*.09;foot.target.x=x;foot.target.y=y;foot.target.z=z;foot.roll=roll;
 }
 return g.feet;
}
function gaitFoot(t,amp,clearance,stance){
  t=((t%1)+1)%1;
  if(t<stance){const u=t/stance;return {z:amp*(1-2*u),lift:0,roll:-.10*Math.max(0,1-u*5)+.22*Math.max(0,(u-.75)*4)};}
  const u=(t-stance)/(1-stance),v=u*u*(3-2*u);return {z:amp*(2*v-1),lift:clearance*Math.pow(Math.sin(Math.PI*u),1.15),roll:.16*Math.sin(Math.PI*u*2)};
}
function animateAvatar(dt){
  timer += dt;
  const pace=state.anim==='run'?11:7;parts.motionPhase=(parts.motionPhase||0)+dt*pace;const a=Math.sin(parts.motionPhase);
  const rArm = parts.rightArm?.group, lArm = parts.leftArm?.group, rLeg = parts.rightLeg?.group, lLeg = parts.leftLeg?.group;
  const head = parts.headPivot, root = parts.root;
  if(!rArm) return;
  if(state.autoRotate && !playing) avatarRoot.rotation.y += dt*.35;
  // reset
  [rArm,lArm,rLeg,lLeg].forEach(g=>{ g.rotation.set(0,0,0); });
  // Abducción leve para dejar espacio real entre los brazos y la cintura.
  rArm.rotation.z=.15; lArm.rotation.z=-.15;
  parts.rightArm.joint.rotation.set(-.10,0,0); parts.leftArm.joint.rotation.set(-.10,0,0);
  root.position.y = .38; root.rotation.set(0,0,0); head.rotation.set(0,0,0); head.position.y=2.22;

  for(const arm of [parts.rightArm,parts.leftArm])for(const f of arm.fingers)f.rotation.x=0;
  switch(state.anim){
    case 'handshake':aimArm(parts.rightArm,[.015,1.40+.035*Math.sin(timer*8),.67],[1,-1,0]);for(const f of parts.rightArm.fingers)f.rotation.x=.5;root.rotation.x=.04;break;
    case 'highfive':aimArm(parts.rightArm,[.015,2.12,.56+.05*Math.sin(timer*5)],[1,0,-.1]);break;
    case 'tired':root.rotation.x=.14;root.position.y-=.06;aimArm(parts.rightArm,[.25,1.18,.12],[1,-1,0]);aimArm(parts.leftArm,[-.25,1.18,.12],[-1,-1,0]);break;
    case 'idle':
      root.position.y += Math.sin(timer*2.4)*.015;
      head.rotation.z = Math.sin(timer*1.7)*.03;
      break;
    case 'walk':
    case 'run':
    case 'jump':
      // Se calculan abajo con apoyo de pies, articulaciones y fases del salto.
      break;
    case 'sit':
      root.position.y -= .40;
      rLeg.rotation.x = -1.3; lLeg.rotation.x = -1.3;
      rArm.rotation.x = -.2; lArm.rotation.x = -.2;
      break;
    case 'clap':{const spread=.055+.15*(1-Math.cos(timer*13))/2;aimArm(parts.rightArm,[spread,1.52,.58],[1,-1,.1]);aimArm(parts.leftArm,[-spread,1.52,.58],[-1,-1,.1]);break;}
    case 'dance':break; // pasos con apoyo de pies e IK, abajo
    case 'raise':rArm.rotation.z=2.55;rArm.rotation.x=-.18;break;
    case 'cross':aimArm(parts.rightArm,[-.18,1.43,.30],[1,-1,0]);aimArm(parts.leftArm,[.18,1.58,.39],[-1,-1,.1]);break;
    case 'type':root.position.y-=.40;rLeg.rotation.x=lLeg.rotation.x=-1.3;aimArm(parts.rightArm,[.15,1.27+.012*Math.sin(timer*15),.58],[1,-1,0]);aimArm(parts.leftArm,[-.15,1.27+.012*Math.cos(timer*17),.58],[-1,-1,0]);break;
    case 'wave':
      parts.rightArm.fingers.forEach((f,i)=>{f.rotation.x=.16+.13*Math.sin(timer*9+i*.7);});
      rArm.rotation.z = 1.25; rArm.rotation.x = -.25;
      parts.rightArm.joint.rotation.z=.8+Math.sin(timer*10)*.32;
      lArm.rotation.x = .15;
      head.rotation.z = Math.sin(timer*4)*.05;
      break;
  }
  // Animación secundaria y transición entre poses, por avatar.
  const walk=state.anim==='walk',run=state.anim==='run',locomotion=walk||run;
  const phase=parts.motionPhase;
  const rk=parts.rightLeg.knee,lk=parts.leftLeg.knee;
  const ra=parts.rightLeg.ankle,la=parts.leftLeg.ankle;
  rk.rotation.x=lk.rotation.x=(state.anim==='sit'||state.anim==='type')?1.25:0;
  ra.rotation.x=la.rotation.x=0;
  let plantedFeet=mix29Pose(dt);
  // Baile original procedural: dos pasos laterales, cambio de peso y brazos articulados.
  if(state.anim==='dance'){
    const beat=timer*Math.PI*2*1.55,half=beat*.5,w=Math.sin(half);
    const bend=.045+.055*(1-Math.cos(beat))/2,groove=Math.sin(beat-.3);
    root.position.y=.38-bend;root.rotation.set(.035+.065*groove,.16*Math.sin(half-.45),-.095*w);
    head.rotation.set(-.045*groove,-root.rotation.y*.45,.035*w);
    const liftR=Math.pow(Math.max(0,Math.sin(half)),2),liftL=Math.pow(Math.max(0,-Math.sin(half)),2);
    plantedFeet=[{leg:parts.rightLeg,target:{x:parts.rightLeg.group.position.x+.055+.13*liftR,y:.275+.11*liftR,z:.045*Math.sin(beat)*liftR},roll:.10*liftR},{leg:parts.leftLeg,target:{x:parts.leftLeg.group.position.x-.055-.13*liftL,y:.275+.11*liftL,z:-.045*Math.sin(beat)*liftL},roll:.10*liftL}];
    const swing=Math.sin(half-.55),upR=(1+Math.sin(half-.65))/2,upL=1-upR;
    aimArm(parts.rightArm,[.28+.10*upR,1.37+.39*upR,.30+.10*swing],[1,-1,.06]);
    aimArm(parts.leftArm,[-.28-.10*upL,1.37+.39*upL,.30-.10*swing],[-1,-1,.06]);
    for(const arm of [parts.rightArm,parts.leftArm])for(const f of arm.fingers)f.rotation.x=.20+.10*Math.sin(beat);
  }
  root.rotation.z+=(parts.turnLean||0);if(parts.torso)parts.torso.scale.z=1+Math.sin(phase*.23)*(state.anim==='tired'?.028:state.anim==='idle'?.012:.006);
  if(parts.hairMotion){const amp=run?.08:walk?.04:.012;parts.hairMotion.rotation.x=(parts.hairRest||0)+Math.sin(phase-.6)*amp;parts.hairMotion.rotation.z=Math.cos(phase-.7)*amp*.5;}
  const rest=parts.faceRest;if(rest){parts.blinkClock=(parts.blinkClock||0)+dt;const period=4.2;const t=parts.blinkClock%period;const blink=t<.16&&parts.blinkClock>.2?Math.max(.10,1-Math.sin(t/.16*Math.PI)*.92):1;
    [parts.eyeL,parts.eyeR].forEach((o,i)=>o.scale.y=parts.eyeBase[i]*blink);[parts.irisL,parts.irisR].forEach((o,i)=>o.scale.y=rest.iris[i]*blink);[parts.pupilL,parts.pupilR].forEach((o,i)=>o.scale.y=rest.pupil[i]*blink);
    parts.gazeClock=(parts.gazeClock||0)+dt;if(!parts.gazeTarget||parts.gazeClock>parts.gazeNext){parts.gazeClock=0;parts.gazeNext=1.4+Math.random()*2.2;parts.gazeTarget=[(Math.random()-.5)*.027,(Math.random()-.5)*.016];}
    const look=parts.lookYaw||0,gx=Math.max(-.024,Math.min(.024,parts.gazeTarget[0]+look*.025)),gy=parts.gazeTarget[1];
    const smoothEye=1-Math.exp(-dt*16);parts.gazeX=(parts.gazeX||0)+(gx-(parts.gazeX||0))*smoothEye;parts.gazeY=(parts.gazeY||0)+(gy-(parts.gazeY||0))*smoothEye;
    for(let i=0;i<2;i++){const side=i===0?-1:1,iris=i===0?parts.irisL:parts.irisR,pupil=i===0?parts.pupilL:parts.pupilR,glint=parts.gleams[i],ey=i===0?parts.eyeL:parts.eyeR;const wink=state.expression==='wink'&&i===0;iris.position.x=pupil.position.x=side*.11+parts.gazeX;iris.position.y=pupil.position.y=rest.eyeY[i]+parts.gazeY;glint.position.set(pupil.position.x-.009,pupil.position.y+.011,.302);glint.visible=blink>.55&&!wink;if(wink)ey.scale.y*=.12;}
    parts.mouth.scale.set(...rest.mouth);
    const target=parts.speaking?Math.max(0,Math.min(1,parts.voiceLevel||0)):0;
    parts.mouthOpen=(parts.mouthOpen||0)+(target-(parts.mouthOpen||0))*(1-Math.exp(-dt*20));
    const open=parts.mouthOpen;parts.speechMouth.visible=open>.025;parts.speechTeeth.visible=open>.16;parts.mouth.visible=open<=.025;
    parts.speechMouth.scale.set(.039+open*.013,.009+open*.046,.015);parts.speechTeeth.position.y=-.143+open*.026;
    if(parts.surprise)parts.surprise.visible=open<=.025&&state.expression==='surprised';
  }
  const joints=[rArm,lArm,rLeg,lLeg,rk,lk,ra,la,parts.rightArm.joint,parts.leftArm.joint,root,head];
  const smooth=1-Math.exp(-dt*(locomotion?27:state.anim==='jump'?22:15));parts.rootYCache=parts.rootYCache??root.position.y;parts.rootYCache+=(root.position.y-parts.rootYCache)*(1-Math.exp(-dt*24));root.position.y=parts.rootYCache;if(!parts.poseCache)parts.poseCache=joints.map(j=>[j.rotation.x,j.rotation.y,j.rotation.z]);
  joints.forEach((j,i)=>{const prev=parts.poseCache[i];['x','y','z'].forEach((axis,k)=>{const delta=j.rotation[axis]-prev[k];prev[k]+=Math.atan2(Math.sin(delta),Math.cos(delta))*smooth;j.rotation[axis]=prev[k]})});
  if(plantedFeet){
    // Las piernas no reciben otro filtro angular después del IK.
    // Se mantiene el contacto incluso mientras se interpola la postura superior.
    for(const foot of plantedFeet)solvePlantedFoot(foot.leg,foot.target,foot.roll);
    for(const idx of [2,3,4,5,6,7]){const q=joints[idx].rotation;parts.poseCache[idx]=[q.x,q.y,q.z];}
  }else{
    parts.gaitSpeed=0;
    for(const leg of [parts.rightLeg,parts.leftLeg])leg.group.rotation.order='XYZ';
  }
}

function resize(){
  const w = Math.max(1,$('right').clientWidth), h = Math.max(1,$('right').clientHeight);
  renderer.setSize(w,h); camera.aspect = w/h; camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();


// Modo de prueba local, reutiliza exactamente el avatar personalizado.
let jumpPrep=0,landPose=0,jumpStage='',jumpProgress=0,motionSpeed=0,returnPoint=null;
let playing=false, firstPerson=false, cameraView='third', playerYaw=0, yaw=0, pitch=0, px=0,pz=5,jumpY=0,vy=0,crouched=false,sitting=false,waveUntil=0,doorOpen=true,oldAnim='idle',oldAngle=0;
const gameKeys=new Set(),lab=new THREE.Group();scene.add(lab);lab.visible=false;
const HUMAN=.65,H=T.e;
let building=null,currentFloor=0,groundY=0,stairRoute=null,stations=[],furniture=null;
let activeScene='piramide',builtScene='',unifiedMode='preview',frameReady=false,frameWantedFloor=0,frameWantedScene='piramide';
let liftRequest=null,liftTrip=null,liftSelected=null,liftList=[],serverDelta=0,seatConfirmed=false;
function ensureCampus(){
 if(building&&builtScene===activeScene)return;
 for(const o of [...lab.children]){lab.remove(o);o.traverse(m=>{if(m.geometry)m.geometry.dispose?.();if(m.material){for(const mat of Array.isArray(m.material)?m.material:[m.material])mat.dispose?.();}});}
 currentFloor=0;stairRoute=null;stations=[];builtScene=activeScene;
 if(activeScene==='piramide')building=T.u(lab,{width:T.g,depth:T.f,levelHeight:H,levels:6,mode:'recorrido',roofVisible:true});
 else{
  const add=(color,w,h,d,x,y,z)=>{const m=box(color,w,h,d);m.position.set(x,y,z);lab.add(m);return m;};
  add('#d9d5c9',20,.12,12,0,-.06,0);add('#dce6ef',20,3.25,.14,0,1.625,-6);add('#dce6ef',.14,3.25,12,-10,1.625,0);add('#dce6ef',.14,3.25,12,10,1.625,0);add('#dce6ef',8.8,3.25,.15,-5.6,1.625,6);add('#dce6ef',8.8,3.25,.15,5.6,1.625,6);add('#dce6ef',2.4,.6,.15,0,2.95,6);
  add('#ffffff',5,1.4,.10,0,1.9,-5.85);add('#1554a1',1.8,.80,.75,0,.4,-5.05);add('#cbd8e5',20,.12,12,0,3.31,0);
  const bounds={left:-10,right:10,back:-6,front:6};building={width:20,depth:12,scaleX:1,scaleZ:1,footprint:bounds,walkBounds:bounds,entry:{x:0,z:6,approach:{x:0,z:5.45,yaw:0}},campus:{bounds,heightAt:()=>0,canWalk:()=>true},floorWallBoxes:[[]],classroomDoors:[],ground:{stairs:[]},stairsByFloor:()=>[],elevatorsByFloor:()=>[],setDoorOpen:()=>{},setClassroomDoorOpen:()=>{}};
 }
 furniture=new THREE.Group();lab.add(furniture);populate();
}
function populate(){if(!building)return;for(const o of [...furniture.children]){furniture.remove(o);o.traverse(m=>{m.geometry?.dispose();m.material?.dispose();});}stations=[];const sx=building.scaleX,sz=building.scaleZ,points=[];if(activeScene==='aula'){for(const z of [-4.1,-2.1,-.1,1.9,3.9])for(const x of [-6,-2,2,6])points.push({x,z,room:'Aula de cómputo'});}else for(const r of T.ag(currentFloor).filter(r=>r.pcs)){const cx=(r.x0+r.x1)/2,cz=(r.z0+r.z1)/2;for(const dz of [-1.35,1.05])for(const dx of (currentFloor===0?[-1.6,1.6]:[-1.25,1.25]))points.push({x:(cx+dx)*sx,z:(cz+dz)*sz,room:r.label||r.id});}for(const {x,z,room} of points){const g=new THREE.Group();g.position.set(x,currentFloor*H,z);furniture.add(g);const add=(color,w,h,d,a,b,c)=>{const o=box(color,w,h,d);o.position.set(a,b,c);g.add(o);};add('#1554a1',1.65,.09,.72,0,.77,0);for(const a of [-.73,.73])for(const c of [-.25,.25])add('#687b90',.055,.72,.055,a,.36,c);add('#182b3d',.62,.39,.055,0,1.15,-.22);add('#64a6cc',.58,.35,.012,0,1.15,-.19);add('#1d293b',.045,.14,.045,0,.91,-.17);add('#1d293b',.6,.025,.17,0,.835,.12);add('#263446',.51,.11,.52,0,.55,.90);add('#263446',.50,.58,.1,0,.94,1.16);add('#687b90',.08,.5,.08,0,.28,.9);stations.push({x,z,id:currentFloor+':'+stations.length,room,screen:g.children[6]});}}
function setFloor(f){const next=Math.max(0,Math.min(activeScene==='aula'?0:5,Math.round(f)));if(next!==currentFloor){currentFloor=next;populate();} $('campusFloor').value=String(currentFloor);if(playing)$('floor-select').value=String(currentFloor);}
function teleport(f,id){setFloor(f);stairRoute=null;const lifts=building.elevatorsByFloor(currentFloor),el=lifts.find(l=>l.id===id)||lifts[0];px=el?.x??0;pz=el?.accessZ??0;groundY=currentFloor*H;jumpY=vy=velX=velZ=jumpPrep=landPose=0;jumpStage='';motionSpeed=0;sitting=false;cameraReady=false;cancelFollow();}
const liftCabins=new Map();let liftVisualOrigin=null,liftPreviousCamera=null,liftInteriorVisibility=null;
function liftSpec(t,f){return building?.elevatorsByFloor(f).find(l=>l.id===t.id);}
function liftProgress(t,now){const u=Math.max(0,Math.min(1,(now-t.depart)/Math.max(.001,t.arrive-t.depart)));return u*u*(3-2*u);}
function liftPosition(t,now){const a=liftSpec(t,t.from),b=liftSpec(t,t.to);if(!a||!b)return null;const u=liftProgress(t,now);return {x:a.x+(b.x-a.x)*u,z:a.z+(b.z-a.z)*u,y:(t.from+(t.to-t.from)*u)*H,w:Math.max(1.55,Math.min(2.1,a.xMax-a.xMin-.10,b.xMax-b.xMin-.10)),d:Math.max(1.55,Math.min(2.1,a.zBottom-a.zTop-.10,b.zBottom-b.zTop-.10))};}
function clearLiftCabins(){for(const c of liftCabins.values()){scene.remove(c.group);clearGroup(c.group);}liftCabins.clear();if(liftInteriorVisibility!==null&&building?.interior){building.interior.visible=liftInteriorVisibility;}liftInteriorVisibility=null;}
function createLiftCabin(){const group=new THREE.Group(),add=(color,w,h,d,x,y,z)=>{const m=box(color,w,h,d);m.position.set(x,y,z);m.receiveShadow=true;group.add(m);return m;};add('#6b7b8a',1,.07,1,0,-.035,0);add('#b0c2d0',1,.09,1,0,2.48,0);for(const x of [-.48,.48])for(const z of [-.48,.48])add('#46596c',.045,2.45,.045,x,1.225,z);for(const x of [-.48,.48]){const g=add('#accde2',.025,2.35,.95,x,1.2,0);g.material.transparent=true;g.material.opacity=.19;g.material.depthWrite=false;}const back=add('#accde2',.95,2.35,.025,0,1.2,-.48);back.material.transparent=true;back.material.opacity=.20;back.material.depthWrite=false;add('#152d49',.12,.32,.035,.37,1.35,.46);const left=add('#9ab2c7',.48,2.33,.025,-.25,1.18,.49),right=add('#9ab2c7',.48,2.33,.025,.25,1.18,.49);for(const p of [left,right]){p.material.transparent=true;p.material.opacity=.24;p.material.depthWrite=false;}scene.add(group);return {group,left,right};}
function renderLiftCabins(){const now=(Date.now()+serverDelta)/1000,seen=new Set();if(activeScene!=='piramide')return;for(const t of [...liftList,...(liftTrip?[liftTrip]:[])]){if(now>t.arrive+.3||seen.has(t.id))continue;const p=liftPosition(t,now);if(!p)continue;seen.add(t.id);let c=liftCabins.get(t.id);if(!c){c=createLiftCabin();liftCabins.set(t.id,c);}c.group.position.set(p.x,p.y,p.z);c.group.scale.set(p.w,1,p.d);const open=now<t.depart?1-Math.max(0,Math.min(1,(now-t.depart+1)/1)):Math.max(0,Math.min(1,(now-t.arrive+0.7)/.7));c.left.position.x=-.25-.47*open;c.right.position.x=.25+.47*open;}for(const [id,c] of liftCabins){if(!seen.has(id)){scene.remove(c.group);clearGroup(c.group);liftCabins.delete(id);}}}
function finishLiftVisual(){if(liftInteriorVisibility!==null&&building?.interior)building.interior.visible=liftInteriorVisibility;liftInteriorVisibility=null;liftVisualOrigin=null;if(liftPreviousCamera!==null){setCameraView(liftPreviousCamera);liftPreviousCamera=null;}}
function resetLift(){finishLiftVisual();clearLiftCabins();liftRequest=null;liftTrip=null;liftSelected=null;liftList=[];$('liftPanel').hidden=true;$('liftClose').disabled=false;}
function openLift(lift){if(liftTrip||liftRequest||pcSeat)return;liftSelected=lift;gameKeys.clear();velX=velZ=0;endTalk();if(document.pointerLockElement)document.exitPointerLock();$('liftPanel').hidden=false;$('liftClose').disabled=false;$('liftTitle').textContent='Ascensor '+lift.id.split('-').pop()+' · Piso '+(currentFloor+1);const active=liftList.find(t=>t.id===lift.id&&t.from===currentFloor);$('liftInfo').textContent=active?'Viaje a piso '+(active.to+1)+' · '+active.count+' participante(s).':'Elige el destino; tus compañeros pueden unirse durante 5 segundos.';const panel=$('liftChoices');panel.replaceChildren();for(let f=0;f<6;f++){const b=document.createElement('button');b.textContent='Piso '+(f+1);b.disabled=f===currentFloor||(active&&active.to!==f);b.onclick=()=>{if(!playing||liftRequest||liftTrip)return;liftRequest={id:lift.id,dest:f,nonce:makeToken()};$('liftInfo').textContent='Solicitando viaje…';$('liftClose').disabled=true;panel.replaceChildren();};panel.append(b);}}
$('liftClose').onclick=()=>{if(!liftTrip&&!liftRequest)$('liftPanel').hidden=true;};
function tickLift(){
 if(!liftTrip)return;const now=(Date.now()+serverDelta)/1000,t=liftTrip,p=liftPosition(t,now);
 if(!p){finishLiftVisual();liftTrip=null;liftSelected=null;$('liftPanel').hidden=true;$('liftClose').disabled=false;return;}
 if(!liftVisualOrigin){liftVisualOrigin={x:px,z:pz,start:now};liftPreviousCamera=cameraView;setCameraView('third');cancelFollow();jumpY=vy=jumpPrep=landPose=0;jumpStage='';}
 const idx=Math.max(0,Object.keys(t.members||{}).sort().indexOf(selfId)),ox=(idx%2===0?-.27:.27),oz=(idx<2?-.24:.24);
 const board=Math.max(0,Math.min(1,(now-liftVisualOrigin.start)/Math.max(.15,Math.min(1.3,t.depart-liftVisualOrigin.start))));
 px=liftVisualOrigin.x+(p.x+ox-liftVisualOrigin.x)*board;pz=liftVisualOrigin.z+(p.z+oz-liftVisualOrigin.z)*board;groundY=p.y;playerYaw=0;cameraView='third';firstPerson=false;yaw=0;pitch=.05;
 $('liftPanel').hidden=true;$('liftClose').disabled=true;
 if(now<t.arrive)return;
 teleport(t.to,t.id);finishLiftVisual();liftTrip=null;liftSelected=null;$('liftPanel').hidden=true;$('liftClose').disabled=false;notice('Llegaste al piso '+(currentFloor+1));
}
function nearEntry(){return activeScene!=='aula'&&currentFloor===0&&Math.hypot(px-building.entry.x,pz-building.entry.z)<2.7;}
// The Keniber entrance has a permanent open portal on the west side.
function atEntrance(x,z,margin=.18){const e=building?.entry;return activeScene==='piramide'&&currentFloor===0&&e?.side==='left'&&Math.abs(x-e.x)<.48&&Math.abs(z-e.z)<Math.max(.25,(e.halfWidth||1.2)-margin);}
function passEntrance(){const e=building.entry;if(Math.abs(pz-e.z)>(e.halfWidth||1.2)-.15){notice('Alinea el personaje con la abertura de la puerta principal.');return;}const outside=px<=e.x;px=e.x+(outside?.85:-.85);pz=Math.max(e.z-.40,Math.min(e.z+.40,pz));groundY=outside?0:outdoorHeight(px,pz);jumpY=vy=jumpPrep=landPose=velX=velZ=motionSpeed=0;jumpStage='';stairRoute=null;cameraReady=false;cancelFollow();gameKeys.clear();notice(outside?'Ingresaste al edificio.':'Saliste al exterior.');}
function nearLift(){return building.elevatorsByFloor(currentFloor).find(e=>Math.hypot(px-e.x,pz-e.accessZ)<2.1);}
function nearClass(){return building.classroomDoors.find(e=>e.floor===currentFloor&&Math.hypot(px-e.x,pz-e.z)<1.7);}
function outdoorStair(x,z){
  if(!building||activeScene==='aula')return null;
  const sx=building.width/56,sz=building.depth/38;
  const layouts=[[-34.4*sx,24.8*sz,5.8*sx,3.6*sz,0],[-39*sx,-24*sz,5.5,3.8,Math.PI],[33*sx,-20*sz,5.3,3.8,Math.PI],[33*sx,20.5*sz,5.3,3.8,0]];
  for(let i=0;i<layouts.length;i++){
    const [cx,cz,w,run,rot]=layouts[i],dx=x-cx,dz=z-cz,c=Math.cos(rot),q=Math.sin(rot),lx=c*dx-q*dz,lz=q*dx+c*dz;
    if(Math.abs(lx)<=w/2+.001&&Math.abs(lz)<=run/2+.001){const t=Math.max(0,Math.min(.999999,(run/2-lz)/run));return {i,lx,lz,w,run,y:-1.15+1.15*(Math.floor(t*8)+1)/8};}
  }return null;
}
function outdoorHeight(x,z){return outdoorStair(x,z)?.y??building.campus.heightAt(x,z);}
function outdoorStepClear(x,z){
  const a=outdoorStair(px,pz),b=outdoorStair(x,z);
  if(!a&&!b)return true;
  // Prevent crossing the high sides or the handrail in the middle.
  if(a&&b&&a.i===b.i&&Math.abs(a.lz)<a.run/2-.20&&Math.abs(b.lz)<b.run/2-.20){
    if(Math.abs(b.lx)<.18&&Math.abs(b.lx)<Math.abs(a.lx))return false;
    if(a.lx*b.lx<0)return false;
  }
  if(a&&!b&&Math.abs(a.lx)>a.w/2-.30&&Math.abs(a.lz)<a.run/2-.24)return false;
  if(b&&!a&&Math.abs(b.lx)>b.w/2-.30&&Math.abs(b.lz)<b.run/2-.24)return false;
  return Math.abs(outdoorHeight(x,z)-outdoorHeight(px,pz))<=.24;
}
function campusHeight(prevZ){if(activeScene==='aula')return 0;if(currentFloor===0&&!insideFootprint(px,pz,building.footprint)){stairRoute=null;return outdoorHeight(px,pz);}const inside=st=>px>st.xMin+.20&&px<st.xMax-.20&&pz<st.zBottom&&pz>st.zTop;const c=building.stairsByFloor(currentFloor).find(inside);if(c&&!stairRoute){const base=prevZ<=c.zTop+.25?currentFloor-1:currentFloor;if(base<0||base>=5||building.ground.stairs.includes(c)!==(base===0)){pz=prevZ;return currentFloor*H;}stairRoute={base,st:c};}if(stairRoute){const {base,st}=stairRoute;const percent=Math.max(0,Math.min(1,(st.zBottom-pz)/(st.zBottom-st.zTop)));if(!inside(st)){setFloor(base+(pz<=st.zTop?1:0));stairRoute=null;return currentFloor*H;}return (base+percent)*H;}return currentFloor*H;}
const mapCtx=$('mapGame').getContext('2d');$('mapGame').title='Pulsa sobre un punto azul para seguir a un compañero';$('mapGame').style.cursor='pointer';$('mapGame').addEventListener('click',e=>{if(!playing||!building)return;const a=currentFloor===0?building.campus.bounds:building.footprint,rect=$('mapGame').getBoundingClientRect(),mx=(e.clientX-rect.left)*210/rect.width,my=(e.clientY-rect.top)*150/rect.height;let best=null,dist=10;for(const [id,r] of remote){if(r.data.floor!==currentFloor)continue;const x=10+(r.group.position.x-a.left)*190/Math.max(1,a.right-a.left),z=10+(r.group.position.z-a.back)*130/Math.max(1,a.front-a.back),d=Math.hypot(x-mx,z-my);if(d<dist){dist=d;best=id;}}if(best)followPlayer(best);});
function drawMap(){const g=mapCtx,b=building;if(!b)return;g.fillStyle='#0b1d2c';g.fillRect(0,0,210,150);const area=currentFloor===0?b.campus.bounds:b.footprint,fp=b.footprint;const sx=190/Math.max(1,area.right-area.left),sz=130/Math.max(1,area.front-area.back),fx=x=>10+(x-area.left)*sx,fz=z=>10+(z-area.back)*sz;g.strokeStyle='#456078';g.strokeRect(10,10,190,130);g.fillStyle='#29465c';g.fillRect(fx(fp.left),fz(fp.back),(fp.right-fp.left)*sx,(fp.front-fp.back)*sz);g.fillStyle='#54728d';for(const w of b.floorWallBoxes[currentFloor]||[])g.fillRect(fx(w.x0),fz(w.z0),Math.max(1,(w.x1-w.x0)*sx),Math.max(1,(w.z1-w.z0)*sz));for(const room of b.roomsByFloor?.(currentFloor)||[]){const x=fx((room.x0+room.x1)/2),y=fz((room.z0+room.z1)/2);g.fillStyle='#aec7dc';g.font='7px sans-serif';g.fillText(String(room.label||'').replace('Salón ','').slice(0,12),x-5,y);}for(const r of remote.values())if(r.data.floor===currentFloor){g.fillStyle=r.data.status==='afk'?'#999':'#7cb9ff';g.beginPath();g.arc(fx(r.group.position.x),fz(r.group.position.z),3,0,Math.PI*2);g.fill();}g.save();g.translate(fx(px),fz(pz));g.rotate(-playerYaw);g.fillStyle='#ffd54b';g.beginPath();g.moveTo(0,-7);g.lineTo(-5,5);g.lineTo(5,5);g.closePath();g.fill();g.restore();$('gameFloor').textContent='Piso '+(currentFloor+1);$('gameLocation').textContent=currentFloor===0&&!insideFootprint(px,pz,fp)?'Exterior SENATI':activeScene==='aula'?'Aula de cómputo':'Pirámide SENATI';}

function setCameraView(mode){cameraReady=false;cameraView=mode;firstPerson=mode==='first';yaw=playerYaw+(mode==='front'?Math.PI:0);$('crossGame').hidden=!firstPerson;$('gameCamera').textContent=mode==='first'?'Primera persona':mode==='front'?'Vista frontal':'Cámara libre';}
function camMode(){cancelFollow();setCameraView(cameraView==='third'?'front':cameraView==='front'?'first':'third');}
function setDoor(){if(!pendingDoor)pendingDoor=makeToken();}
function valid(x,z){if(!building)return false;const b=building,f=currentFloor,r=Math.max(.22,Math.min(.29,.25*(state.heightScale||1)+(state.backpack?.02:0)));if(atEntrance(px,pz,r)&&atEntrance(x,z,r))return true;if(activeScene==='aula'){if(x<-9.78||x>9.78||z<-5.78||z>5.78)return false;return !stations.some(p=>x>p.x-.92-r&&x<p.x+.92+r&&z>p.z-.55-r&&z<p.z+1.34+r);}
for(const w of b.floorWallBoxes[f]||[])if(x>w.x0-r&&x<w.x1+r&&z>w.z0-r&&z<w.z1+r)return false;
for(const d of b.classroomDoors){if(d.floor!==f)continue;if(d.open){const dx=x-d.pivot.position.x,dz=z-d.pivot.position.z,c=Math.cos(d.pivot.rotation.y),s=Math.sin(d.pivot.rotation.y),along=dx*c-dz*s,across=dx*s+dz*c;if(along>-r&&along<2*d.halfWidth+r&&Math.abs(across)<r+.04)return false;}else if(Math.abs(z-d.z)<r+.075&&Math.abs(x-d.x)<(d.halfWidth||.84)+r)return false;}
for(const el of b.elevatorsByFloor(f)){if(x>el.xMin-r&&x<el.xMax+r&&z>el.zTop-r&&z<el.zBottom+r)return false;}
for(const st of b.stairsByFloor(f)){const was=px>st.xMin+.16&&px<st.xMax-.16&&pz<st.zBottom&&pz>st.zTop,now=x>st.xMin+.16&&x<st.xMax-.16&&z<st.zBottom&&z>st.zTop;if(was!==now&&z<st.zBottom-.30&&z>st.zTop+.30)return false;}
const outside=!insideFootprint(x,z,b.footprint);if(!canCrossBuilding({x:px,z:pz},{x,z},{footprint:b.footprint,entry:b.entry,doorOpen,floor:f,radius:r}))return false;if(!outside&&!canOccupyPyramidInterior(x,z,{walkBounds:b.walkBounds,entry:b.entry,doorOpen,floor:f,radius:r}))return false;if(outside&&(!b.campus.canWalk({x:px,z:pz},{x,z},r)||!outdoorStepClear(x,z)))return false;for(const p of stations)if(x>p.x-.92-r&&x<p.x+.92+r&&z>p.z-.55-r&&z<p.z+1.34+r)return false;return true;}
function cameraSafe(tx,ty,tz,cx,cy,cz,f){if(!building)return [cx,cy,cz];if(activeScene==='aula'){const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));return [clamp(cx,-9.7,9.7),clamp(cy,.18,3.12),clamp(cz,-5.7,5.7)];}const b=building,r=.13,dx=cx-tx,dy=cy-ty,dz=cz-tz,len=Math.hypot(dx,dy,dz),steps=Math.max(1,Math.ceil(len/.095));let last=[tx,ty,tz];for(let i=1;i<=steps;i++){const k=i/steps,x=tx+dx*k,y=ty+dy*k,z=tz+dz*k;if(insideFootprint(x,z,b.footprint)&&(y>=(f+1)*H-.16||y<f*H+.08))break;let blocked=false;for(const w of b.floorWallBoxes[f]||[]){if(x>w.x0-r&&x<w.x1+r&&z>w.z0-r&&z<w.z1+r){blocked=true;break;}}if(!blocked)for(const d of b.classroomDoors){if(d.floor!==f)continue;if(!d.open){if(Math.abs(z-d.z)<r+.075&&Math.abs(x-d.x)<(d.halfWidth||.84)+r){blocked=true;break;}}else{const a=x-d.pivot.position.x,h=z-d.pivot.position.z,c=Math.cos(d.pivot.rotation.y),q=Math.sin(d.pivot.rotation.y);if(a*c-h*q>-r&&a*c-h*q<2*d.halfWidth+r&&Math.abs(a*q+h*c)<r+.05){blocked=true;break;}}}if(blocked||!canCrossBuilding({x:last[0],z:last[2]},{x,z},{footprint:b.footprint,entry:b.entry,doorOpen,floor:f,radius:r}))break;if(!insideFootprint(x,z,b.footprint)&&!b.campus.canWalk({x:last[0],z:last[2]},{x,z},r))break;last=[x,y,z];}return last;}
function gameStart(){if(playing)return;const chosen=$('scenario-select').value;if(chosen.startsWith('db:')){showOriginal('individual');notice('Este escenario guardado conserva su recorrido individual.');return;}activeScene=chosen==='aula'?'aula':'piramide';const initialFloor=Number($('floor-select').value)||0;hideOriginal();unifiedMode='multi';selectTab(false);if(!state.name.trim()){alert('Escribe tu nombre');$('playerName').focus();return;}try{ensureCampus();}catch(e){alert('No se pudo cargar la pirámide: '+e.message);console.error(e);return;}oldAnim=state.anim;oldAngle=avatarRoot.rotation.y;cameraReady=false;velX=velZ=0;playing=true;setFloor(0);stairRoute=null;const spawn=building.entry.approach;playerYaw=spawn.yaw||0;pitch=0;setCameraView($('startCamera').value);px=spawn.x;pz=spawn.z;groundY=outdoorHeight(px,pz);if(initialFloor>0&&activeScene==='piramide')teleport(initialFloor);returnPoint={x:px,z:pz,y:groundY,floor:currentFloor,yaw:playerYaw};jumpY=0;vy=0;jumpPrep=landPose=motionSpeed=0;jumpStage='';crouched=false;sitting=false;waveUntil=0;gameKeys.clear();lab.visible=true;scene.fog.near=110;scene.fog.far=300;floor.visible=false;platform.visible=false;avatarRoot.visible=!firstPerson;$('app').classList.add('playing');$('gameHUD').hidden=false;$('gameHint').hidden=false;$('crossGame').hidden=!firstPerson;camera.fov=Number($('fov').value);resize();$('gameHint').textContent='Haz clic en el escenario para girar con el mouse';worldStart();mpStart();$('walkLive').hidden=false;syncActions();notice('Multiplayer activo. Haz clic en la vista 3D para controlar el mouse.');$('right').classList.add('v23Transition');setTimeout(()=>$('right').classList.remove('v23Transition'),700);}
function gameExit(){resetLift();worldStop();mpStop();playing=false;gameKeys.clear();if(document.pointerLockElement)document.exitPointerLock();lab.visible=false;scene.fog.near=12;scene.fog.far=28;platform.visible=true;floor.visible=true;avatarRoot.visible=true;avatarRoot.position.set(0,0,0);avatarRoot.rotation.y=oldAngle;avatarRoot.scale.setScalar(state.heightScale);state.anim=oldAnim;timer=0;$('app').classList.remove('playing');$('gameHUD').hidden=true;$('gameHint').hidden=true;$('crossGame').hidden=true;camera.fov=40;resize();$('walkLive').hidden=true;syncActions();}
$('goPlay').onclick=gameStart;$('gameExit').onclick=gameExit;$('gameCamera').onclick=()=>{if(playing)camMode()};
function interact(){if(liftRequest||liftTrip)return;if(pcSeat){leaveSeat();return;}if(nearEntry()){passEntrance();return;}const lift=nearLift();if(lift){openLift(lift);return;}const d=nearClass();if(d){if(classDoorQueue.length<8){classDoorQueue.push({id:d.id,floor:d.floor,open:!d.open,nonce:makeToken()});building.setClassroomDoorOpen(d.floor,d.id,!d.open);}return;}if(nearPC()){openQuiz();return;}notice('Acércate a una puerta, ascensor o asiento.');sitting=false;}
window.addEventListener('keydown',e=>{if(!playing||liftTrip||liftRequest||!$('liftPanel').hidden||!$('worldQuiz').hidden||!$('v23Social').hidden||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;let k=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright','shift',' ','v','c','e','1','3'].includes(k)){e.preventDefault();if(!e.repeat){if(k==='v')camMode();if(k==='c'){crouched=!crouched;sitting=false;}if(k==='e')interact();if(k==='1'){gesture='wave';waveUntil=performance.now()+2200;}if(k==='3')sitting=!sitting;if(k===' '&&jumpY===0&&vy===0&&!jumpPrep&&!landPose&&!pcSeat&&!liftTrip&&!liftRequest){jumpPrep=.10;sitting=false;crouched=false;}}gameKeys.add(k);}});
window.addEventListener('keyup',e=>gameKeys.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>gameKeys.clear());document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement)gameKeys.clear()});document.addEventListener('mousemove',e=>{if(playing&&document.pointerLockElement===renderer.domElement){const sens=Number($('sensitivity').value)/.85;yaw-=e.movementX*.0025*sens;pitch=Math.max(-1.45,Math.min(1.45,pitch-e.movementY*.0022*sens));}});
let velX=0,velZ=0,cameraReady=false,landing=0,gameDistance=3.0;
function updateGame(dt){tickLift();renderLiftCabins();sun.position.set(px+5,groundY+8,pz+6);sun.target.position.set(px,groundY,pz);if(liftRequest||liftTrip||pcSeat)gameKeys.clear();let x=Number(gameKeys.has('d')||gameKeys.has('arrowright'))-Number(gameKeys.has('a')||gameKeys.has('arrowleft')),z=Number(gameKeys.has('s')||gameKeys.has('arrowdown'))-Number(gameKeys.has('w')||gameKeys.has('arrowup'));let moving=!!(x||z),run=moving&&!crouched&&gameKeys.has('shift');let speed=(crouched?.85:run?2.65:1.35)*(Number($('speed').value)/6.5)*(jumpPrep?.85:landPose?.92:1),n=Math.hypot(x,z)||1;const moveYaw=cameraView==='front'?yaw-Math.PI:yaw;let dx=(x*Math.cos(moveYaw)+z*Math.sin(moveYaw))*speed*dt/n,dz=(-x*Math.sin(moveYaw)+z*Math.cos(moveYaw))*speed*dt/n;const targetYaw=firstPerson?yaw:moving?Math.atan2(-dx,-dz):playerYaw;parts.turnLean=(parts.turnLean||0)*Math.exp(-dt*8)+Math.max(-.12,Math.min(.12,Math.atan2(Math.sin(targetYaw-playerYaw),Math.cos(targetYaw-playerYaw))*.035))*(1-Math.exp(-dt*10));playerYaw+=Math.max(-Math.PI*2.5*dt,Math.min(Math.PI*2.5*dt,Math.atan2(Math.sin(targetYaw-playerYaw),Math.cos(targetYaw-playerYaw))*(1-Math.exp(-dt*10))));if(moving&&!pcSeat)sitting=false;const acc=1-Math.exp(-dt*(moving?10:14));velX+=(dx/Math.max(dt,.0001)-velX)*acc;velZ+=(dz/Math.max(dt,.0001)-velZ)*acc;dx=velX*dt;dz=velZ*dt;const prevX=px,prevZ=pz;
if(!pcSeat&&!liftTrip&&!liftRequest){
 const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.035));
 const sx=dx/steps,sz=dz/steps;
 for(let i=0;i<steps;i++){
   if(valid(px+sx,pz+sz)&&peerClear(px+sx,pz+sz)){px+=sx;pz+=sz;continue;}
   if(valid(px+sx,pz)&&peerClear(px+sx,pz))px+=sx;
   if(valid(px,pz+sz)&&peerClear(px,pz+sz))pz+=sz;
 }
 const smooth=1-Math.exp(-dt*18);
 velX+=((px-prevX)/Math.max(dt,.0001)-velX)*smooth;
 velZ+=((pz-prevZ)/Math.max(dt,.0001)-velZ)*smooth;
}else velX=velZ=0;if(!pcSeat&&!liftTrip&&!liftRequest)groundY=campusHeight(prevZ);if(pcSeat||liftTrip||liftRequest){velX=velZ=0;}const traveled=Math.hypot(px-prevX,pz-prevZ);motionSpeed+=(traveled/Math.max(.0001,dt)-motionSpeed)*(1-Math.exp(-dt*12));moving=motionSpeed>.07;run=run&&moving;
if(jumpPrep>0){jumpPrep=Math.max(0,jumpPrep-dt);jumpStage='prep';jumpProgress=1-jumpPrep/.10;if(jumpPrep===0){vy=2.8;jumpStage='air';jumpProgress=0;}}
else if(jumpY>0||vy>0){jumpY=Math.max(0,jumpY+vy*dt-.5*11.5*dt*dt);vy-=11.5*dt;jumpStage='air';jumpProgress=Math.max(0,Math.min(1,(2.8-vy)/5.6));if(jumpY===0&&vy<=0){vy=0;landPose=.18;jumpStage='land';jumpProgress=0;landing=.035;playFX('land');}}
else if(landPose>0){landPose=Math.max(0,landPose-dt);jumpStage=landPose?'land':'';jumpProgress=1-landPose/.18;}
else{jumpStage='';jumpProgress=0;}
landing*=Math.exp(-dt*12);
if(moving)cancelFollow();let anim=pcSeat?'type':jumpStage?'jump':sitting?'sit':moving?(run?'run':'walk'):performance.now()<waveUntil?gesture:'idle';if(anim!==state.anim){state.anim=anim;timer=0;}parts.lookYaw=lookAtNearby(px,pz,playerYaw+Math.PI)||Math.max(-.55,Math.min(.55,Math.atan2(Math.sin(yaw-playerYaw),Math.cos(yaw-playerYaw))*.40));parts.speaking=voiceTalking;parts.voiceLevel=measureVoice(dt);parts.motionSpeed=motionSpeed;
const gy=playerYaw+Math.PI,gd=Math.hypot(px-prevX,pz-prevZ);
if(gd>.0001){const vx=(px-prevX)/gd,vz=(pz-prevZ)/gd,tx=vx*Math.cos(gy)-vz*Math.sin(gy),tz=vx*Math.sin(gy)+vz*Math.cos(gy),old=parts.gaitDirection||[0,1],f=1-Math.exp(-dt*16);const nx=old[0]+(tx-old[0])*f,nz=old[1]+(tz-old[1])*f,n=Math.hypot(nx,nz);parts.gaitDirection=n>.001?[nx/n,nz/n]:[tx,tz];}
parts.jumpStage=jumpStage;parts.jumpProgress=jumpProgress;parts.stepGround={x:px,z:pz,y:groundY,floor:currentFloor,yaw:playerYaw+Math.PI};
const priorGround=parts.visualGround;
parts.visualGround=(!cameraReady||priorGround===undefined||Math.abs(groundY-priorGround)>.6)?groundY:priorGround+Math.max(-2.8*dt,Math.min(2.8*dt,(groundY-priorGround)*(1-Math.exp(-dt*18))));
parts.groundOffset=parts.visualGround-groundY;animateAvatar(dt);
let scale=state.heightScale*HUMAN;avatarRoot.scale.set(scale,scale*(crouched?.75:1),scale);avatarRoot.position.set(px,groundY+jumpY-.165*scale,pz);avatarRoot.rotation.y=playerYaw+Math.PI;avatarRoot.visible=!firstPerson;
let eyeHeight=(crouched?1.72:sitting?1.85:2.52)*scale+groundY+jumpY,dxCam=Math.sin(yaw),dzCam=Math.cos(yaw);
camera.fov=Number($('fov').value);
// El ángulo vertical es independiente de la distancia de la cámara.
// En tercera persona se orbita alrededor del pecho, no se desplaza el objetivo junto con la cámara.
let aimX=px,aimY=(cameraView==='front'?2.04:1.95)*scale+groundY+jumpY,aimZ=pz,aimFloor=currentFloor;
let camX=px,camY=eyeHeight,camZ=pz,following=false;
if(!firstPerson){
  const horizontal=Math.max(.38,gameDistance*Math.cos(pitch));
  camX=px+dxCam*horizontal;camZ=pz+dzCam*horizontal;
  camY=Math.max(groundY+.22,aimY-gameDistance*Math.sin(pitch));
}
if(followId){
  const p=remote.get(followId)?.data;
  if(!p)cancelFollow();
  else{
    following=true;aimX=p.x;aimY=p.y+1.28;aimZ=p.z;aimFloor=p.floor??0;
    camX=p.x+Math.sin(p.yaw)*3.0;camZ=p.z+Math.cos(p.yaw)*3.0;camY=p.y+2.1;
  }
}
if($('fxCamera').checked&&!firstPerson&&cameraReady){
  const k=1-Math.exp(-dt*18);
  camX=camera.position.x+(camX-camera.position.x)*k;
  camY=camera.position.y+(camY-camera.position.y)*k;
  camZ=camera.position.z+(camZ-camera.position.z)*k;
}
const bob=$('fxCamera').checked?(moving&&jumpY===0?Math.sin((parts.gaitPhase||0)*Math.PI*4)*.009:0)-landing:0;
camY+=bob;
if(liftTrip){const lp=liftPosition(liftTrip,(Date.now()+serverDelta)/1000);camX=(lp?.x??px)+.56;camY=groundY+1.65;camZ=(lp?.z??pz)+1.20;}else if(!firstPerson||following){
  [camX,camY,camZ]=cameraSafe(aimX,aimY,aimZ,camX,camY,camZ,aimFloor);
}
camera.position.set(camX,camY,camZ);
if(liftTrip){camera.lookAt(px,groundY+.94,pz);avatarRoot.visible=true;}else if(following){
  if(Math.hypot(aimX-camX,aimY-camY,aimZ-camZ)>.03)camera.lookAt(aimX,aimY,aimZ);
  else camera.lookAt(camX-dxCam,camY,camZ-dzCam);
}else{
  // Mirar arriba/abajo incluso cuando la órbita choca con suelo, techo o pared.
  const cp=Math.cos(pitch),sp=Math.sin(pitch);
  camera.lookAt(camX-dxCam*cp*5,camY+sp*5,camZ-dzCam*cp*5);
  avatarRoot.visible=!firstPerson&&Math.hypot(camX-px,camZ-pz)>.38;
}
cameraReady=true;camera.updateProjectionMatrix();updateShadow(localShadow,px,pz,scale,jumpY,groundY);updateVoiceTracks();
$('gameHint').textContent=liftTrip?((Date.now()+serverDelta)/1000<liftTrip.depart?'Embarque':liftTrip.to>liftTrip.from?'Subiendo':'Bajando')+' · Piso '+(liftTrip.to+1):nearEntry()?'E · '+(px<=building.entry.x?'Entrar al edificio':'Salir del edificio'):nearLift()?'E · Ascensor':nearClass()?'E · Puerta de aula':nearPC()?stationHint(nearPC()):'WASD · V cámara · T chat · B voz';worldTick(dt,moving);drawMap();}


// Red de prueba: cada pestaña tiene un token distinto, y PHP mantiene la sala temporal.
const remote=new Map();let mpGeneration=0,mpToken='',mpTimer=0,retryDelay=250;
function makeToken(){return Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('');}
function mpStart(){retryDelay=250;mpGeneration++;mpToken=makeToken();$('mpCount').hidden=false;$('peerTags').hidden=false;$('mpCount').textContent='Conectando…';mpPoll(mpGeneration);}
function removePeer(id){let r=remote.get(id);if(!r)return;scene.remove(r.group);clearGroup(r.group);if(r.shadow)scene.remove(r.shadow);closeVoice(id);r.tag.remove();remote.delete(id);}
function mpStop(){socialQueue=[];$('v23Social').hidden=true;mpGeneration++;clearTimeout(mpTimer);const token=mpToken;mpToken='';$('mpCount').hidden=true;$('peerTags').hidden=true;for(const id of remote.keys())removePeer(id);if(token)fetch('?mp=1',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token,scenario:activeScene,action:'leave'}),keepalive:true}).catch(()=>{});}
window.addEventListener('pagehide',()=>{if(mpToken)navigator.sendBeacon('?mp=1',new Blob([JSON.stringify({token:mpToken,scenario:activeScene,action:'leave'})],{type:'application/json'}));});
function buildPeer(p){let group=new THREE.Group();let tag=document.createElement('div');tag.style.cssText='position:absolute;transform:translate(-50%,-100%);background:#10243eee;border:1px solid #7899b8;padding:5px 9px;border-radius:7px;font-size:12px;font-weight:bold;white-space:nowrap;color:white';const name=document.createElement('span');name.className='peername';name.textContent=p.avatar.name;const react=document.createElement('span');react.className='peerReaction';const typing=document.createElement('span');typing.className='peerTyping';const identity=document.createElement('div');identity.className='peerIdentity';identity.style.cssText='font-size:10px;color:#b9d8ef;font-weight:normal;max-width:210px;white-space:normal;text-align:center';identity.textContent=studentInfo(p.avatar);tag.append(react,name,typing,identity);$('peerTags').appendChild(tag);
  const savedRoot=avatarRoot,savedParts=parts,savedState={...state};let peerParts;
  try{buildingPeer=true;avatarRoot=group;Object.assign(state,p.avatar,{autoRotate:false});buildAvatar();peerParts=parts;}
  finally{avatarRoot=savedRoot;parts=savedParts;Object.assign(state,savedState);buildingPeer=false;}
  scene.add(group);group.position.set(p.x,p.y-.165*p.avatar.heightScale*HUMAN,p.z);group.rotation.y=p.yaw+Math.PI;return {group,tag,shadow:makeShadow(),parts:peerParts,look:JSON.stringify(p.avatar),data:p,time:0,snapshots:[{t:Number(p.seen)||Date.now()/1000,p}]};
}
async function mpPoll(gen){if(gen!==mpGeneration||!playing)return;
  const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),6500);const startedPoll=performance.now(),seatSent=pcSeat?.id||'',liftSent=liftRequest,socialSent=socialQueue[0]||null,classDoorSent=classDoorQueue[0]||null,sent=pendingMessages[0]||null,doorSent=pendingDoor,voiceBatch=voiceOut.slice(0,30),ackBatch=voiceAcks.slice(0,150);
  try{const res=await fetch('?mp=1',{method:'POST',signal:controller.signal,headers:{'Content-Type':'application/json'},cache:'no-store',body:JSON.stringify({token:mpToken,scenario:activeScene,profileToken:profileKey(),social:socialSent,avatar:state,seat:seatSent,lift:liftSent,x:px,z:pz,y:groundY+jumpY,floor:currentFloor,yaw:playerYaw,anim:pcSeat?'type':state.anim,speed:motionSpeed,jumpStage,jumpProgress,jumpHeight:jumpY,crouch:crouched,status:currentPresence(),message:sent,doorEvent:doorSent,classDoor:classDoorSent,speaking:voiceTalking,voiceLevel:localVoiceLevel,typing:performance.now()<typingUntil,typingMode:lastTypingMode,typingTo:lastTypingTo,reaction:performance.now()<reactionUntil?reaction:'',reactionId,voiceSignals:voiceBatch,voiceAck:ackBatch})});const data=await res.json();if(gen!==mpGeneration||!playing)return;if(!data.ok)throw Error(data.error||'Error de sala');retryDelay=250;serverDelta=Number(data.serverTime)*1000-Date.now();liftList=data.lifts||[];if(liftRequest&&liftSent===liftRequest&&data.liftError){toast(data.liftError);liftRequest=null;$('liftInfo').textContent=data.liftError;$('liftClose').disabled=false;}if(liftRequest&&liftSent===liftRequest&&data.trip&&data.trip.members?.[data.self]===liftSent.nonce){liftTrip=data.trip;liftRequest=null;}else if(liftTrip&&data.trip&&data.trip.depart===liftTrip.depart){liftTrip=data.trip;}if(pcSeat&&seatSent===pcSeat.id){if(data.seat===pcSeat.id){if(!seatConfirmed){seatConfirmed=true;$('seatInfo').textContent='Puesto reservado · '+state.name;renderQuiz();syncActions();notice('Asiento reservado. Pulsa F para usar PC o E para levantarte.');}}else{leaveSeat();toast('No se pudo reservar: puesto ocupado.');}} 
  const ids=new Set();for(const p of data.players){ids.add(p.id);let r=remote.get(p.id);if(r&&r.look!==JSON.stringify(p.avatar)){removePeer(p.id);r=null;}if(!r){r=buildPeer(p);remote.set(p.id,r);}r.data=p;const stamp=Number(p.seen)||Number(data.serverTime);const list=r.snapshots,previous=list[list.length-1];if(!previous||stamp>previous.t){if(previous&&Math.hypot(p.x-previous.p.x,p.y-previous.p.y,p.z-previous.p.z)>5)list.length=0;list.push({t:stamp,p});while(list.length>12)list.shift();}}
  for(const id of remote.keys())if(!ids.has(id))removePeer(id);updateStationStatus();$('mpCount').textContent='● Jugadores conectados: '+(1+remote.size)+' / 40 · '+Math.round(performance.now()-startedPoll)+' ms';if(socialSent&&socialQueue[0]===socialSent)socialQueue.shift();receiveSocial(data);if(sent&&pendingMessages[0]===sent)pendingMessages.shift();if(doorSent===pendingDoor)pendingDoor='';doorOpen=true;building?.setDoorOpen(true);if(classDoorSent&&classDoorQueue[0]===classDoorSent)classDoorQueue.shift();sharedClassDoors=data.classDoors||{};for(const d of building?.classroomDoors||[]){const key=d.floor+':'+d.id,entry=sharedClassDoors[key];if(entry&&!classDoorQueue.some(q=>q.id===d.id&&q.floor===d.floor)&&d.open!==entry.open)building.setClassroomDoorOpen(d.floor,d.id,entry.open);}worldReceive(data);voiceOut.splice(0,voiceBatch.length);voiceAcks.splice(0,ackBatch.length);receiveVoice(data);
  }catch(e){if(gen===mpGeneration){retryDelay=Math.min(3000,retryDelay*1.7);$('mpCount').textContent='Reconectando · '+e.message.slice(0,100);}}
  finally{clearTimeout(timeout);if(gen===mpGeneration&&playing)mpTimer=setTimeout(()=>mpPoll(gen),retryDelay);}
}
function peerSnapshot(r){const list=r.snapshots,t=(Date.now()+serverDelta)/1000-.36;if(!list?.length)return r.data;while(list.length>2&&list[1].t<t)list.shift();const a=list[0],b=list[1];if(!b||t<=a.t)return a.p;if(t>=b.t)return b.p;const u=(t-a.t)/Math.max(.001,b.t-a.t),mix=k=>a.p[k]+(b.p[k]-a.p[k])*u,delta=Math.atan2(Math.sin(b.p.yaw-a.p.yaw),Math.cos(b.p.yaw-a.p.yaw));return {...b.p,x:mix('x'),y:mix('y'),z:mix('z'),yaw:a.p.yaw+delta*u};}
function updatePeers(dt){const savedRoot=avatarRoot,savedParts=parts,savedState={...state},savedTimer=timer;
  try{for(const r of remote.values()){const p=peerSnapshot(r),g=r.group,k=1-Math.exp(-24*dt),h=p.avatar.heightScale*HUMAN;const prevGX=g.position.x,prevGZ=g.position.z;g.position.x+=(p.x-g.position.x)*k;g.position.z+=(p.z-g.position.z)*k;g.position.y+=(p.y-.165*h-g.position.y)*k;let angle=p.yaw+Math.PI-g.rotation.y;g.rotation.y+=Math.atan2(Math.sin(angle),Math.cos(angle))*k;g.scale.set(h,h*(p.crouch?.75:1),h);avatarRoot=g;parts=r.parts;Object.assign(state,p.avatar,{anim:p.anim,autoRotate:false});timer=r.time;parts.lookYaw=lookAtNearby(p.x,p.z,p.yaw+Math.PI,p.id);parts.speaking=!!p.speaking;parts.voiceLevel=p.voiceLevel||0;parts.motionSpeed=(parts.motionSpeed||0)+(Math.hypot(g.position.x-prevGX,g.position.z-prevGZ)/Math.max(.001,dt)-(parts.motionSpeed||0))*(1-Math.exp(-dt*10));
const dx=g.position.x-prevGX,dz=g.position.z-prevGZ,d=Math.hypot(dx,dz),a=g.rotation.y;
if(d>.0001)parts.gaitDirection=[(dx*Math.cos(a)-dz*Math.sin(a))/d,(dx*Math.sin(a)+dz*Math.cos(a))/d];parts.jumpStage=p.jumpStage||'';parts.jumpProgress=p.jumpProgress||0;parts.stepGround={x:g.position.x,z:g.position.z,y:p.y-(p.jumpHeight||0),floor:p.floor??0,yaw:g.rotation.y};animateAvatar(dt);r.tag.querySelector('.peername').classList.toggle('talking',!!p.speaking);r.tag.querySelector('.peername').textContent=(p.speaking?'🎙 ':'')+p.avatar.name;r.tag.querySelector('.peerIdentity').textContent=studentInfo(p.avatar)+' · '+(statuses[p.status]||'Disponible');r.tag.querySelector('.peerReaction').textContent=p.reaction||'';r.tag.querySelector('.peerTyping').textContent=p.typing?'Escribiendo…':'';updateShadow(r.shadow,g.position.x,g.position.z,h,p.jumpHeight||0,p.y-(p.jumpHeight||0));r.time=timer;}}
  finally{avatarRoot=savedRoot;parts=savedParts;Object.assign(state,savedState);timer=savedTimer;}
  const norm=v=>{let d=Math.hypot(...v)||1;return v.map(x=>x/d)},dot=(a,b)=>a.reduce((n,x,i)=>n+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const c=[camera.position.x,camera.position.y,camera.position.z],f=norm(camera.target.map((v,i)=>v-c[i])),right=norm(cross(f,[0,1,0])),up=cross(right,f),fov=1/Math.tan(camera.fov*Math.PI/360),w=$('right').clientWidth,h=$('right').clientHeight;
  const own=$('ownReaction'),od=[px-c[0],avatarRoot.position.y+2.99*avatarRoot.scale.y-c[1],pz-c[2]],oz=dot(od,f),ox=dot(od,right)*fov/camera.aspect/oz,oy=dot(od,up)*fov/oz;own.hidden=firstPerson||performance.now()>=reactionUntil||oz<.3||Math.abs(ox)>1||Math.abs(oy)>1;own.textContent=reaction;own.style.left=((1+ox)*w/2)+'px';own.style.top=((1-oy)*h/2)+'px';
  for(const r of remote.values()){const g=r.group,d=[g.position.x-c[0],g.position.y+2.99*g.scale.y-c[1],g.position.z-c[2]],z=dot(d,f),x=dot(d,right)*fov/camera.aspect/z,y=dot(d,up)*fov/z;r.tag.hidden=Math.abs(r.data.y-groundY-jumpY)>3||z<.3||Math.abs(x)>1||Math.abs(y)>1;r.tag.style.left=((1+x)*w/2)+'px';r.tag.style.top=((1-y)*h/2)+'px';}
}


// Módulo social y educativo. La escena de prueba sigue siendo independiente.
let classDoorQueue=[],sharedClassDoors={},lastPlayerInput=Date.now();const blockedPeers=new Set();
for(const event of ['pointerdown','pointermove','keydown','touchstart'])window.addEventListener(event,()=>{lastPlayerInput=Date.now();},{passive:true});
function currentPresence(){const selected=$('worldStatus').value;return selected==='online'&&Date.now()-lastPlayerInput>90000?'afk':selected;}
let pendingMessages=[],pendingDoor='',gesture='wave',selfId='',seenMessages=new Set(),rosterKey='',knownPeers=new Set(),photoRequested=false,toastTimer=0,quizIndex=0,quizAnswered=false,soundOn=false,audio=null,stepClock=0;
let reaction='',reactionId='',reactionUntil=0,typingUntil=0,lastTypingMode='',lastTypingTo='',followId='',photoMode=false,pcSeat=null,localVoiceLevel=0,voiceAnalyser=null,voiceSource=null,voiceMeterContext=null,voiceSamples=null,peerNames=new Map();
const statuses={online:'Disponible',busy:'Ocupado',lab:'En laboratorio',call:'En llamada',afk:'Ausente / AFK'};
function followPlayer(id){if(!remote.has(id))return;followId=id;cameraReady=false;gameKeys.clear();$('followBadge').hidden=false;$('followName').textContent='Siguiendo a '+remote.get(id).data.avatar.name;toast('Cámara de seguimiento · F o movimiento para salir');}
function cancelFollow(){if(!followId)return;followId='';cameraReady=false;$('followBadge').hidden=true;}
function setPhoto(on){photoMode=on;$('right').classList.toggle('photo-mode',on);$('photoBar').hidden=!on;if(on){endTalk();cancelFollow();if(firstPerson)camMode();gameKeys.clear();if(document.pointerLockElement)document.exitPointerLock();}}
function setReaction(value){reaction=value;reactionId=makeToken();reactionUntil=performance.now()+4200;toast(value);}
function lookAtNearby(x,z,rotation,exclude=''){let angle=0,dist=3;const consider=(tx,tz)=>{const dx=tx-x,dz=tz-z,d=Math.hypot(dx,dz),a=Math.atan2(Math.sin(Math.atan2(dx,dz)-rotation),Math.cos(Math.atan2(dx,dz)-rotation));if(d>.25&&d<dist&&Math.abs(a)<1.15){dist=d;angle=a*.65;}};if(exclude)consider(px,pz);for(const [id,r] of remote)if(id!==exclude&&Math.abs(r.data.y-groundY-jumpY)<2.5)consider(r.data.x,r.data.z);return angle;}
function closestPeer(){let best=null,d=3;for(const [id,r] of remote){const v=Math.hypot(px-r.data.x,pz-r.data.z);if(v<d){best=id;d=v;}}return best;}
function selectNearby(){if(followId){cancelFollow();return;}const id=closestPeer();if(!id){toast('Acércate a un compañero (3 m)');return;}if(document.pointerLockElement)document.exitPointerLock();openSocial(id);}
function attachMeter(stream){try{if(!voiceMeterContext)voiceMeterContext=new (window.AudioContext||window.webkitAudioContext)();voiceMeterContext.resume().catch(()=>{});voiceSource?.disconnect();voiceSource=voiceMeterContext.createMediaStreamSource(stream);voiceAnalyser=voiceMeterContext.createAnalyser();voiceAnalyser.fftSize=512;voiceSamples=new Float32Array(512);voiceSource.connect(voiceAnalyser);}catch(e){voiceAnalyser=null;}}
function measureVoice(dt){let target=0;if(voiceTalking&&voiceAnalyser&&voiceSamples){voiceAnalyser.getFloatTimeDomainData(voiceSamples);const rms=Math.sqrt(voiceSamples.reduce((sum,x)=>sum+x*x,0)/voiceSamples.length);target=Math.min(1,Math.max(0,(rms-.012)*8));}localVoiceLevel+=(target-localVoiceLevel)*(1-Math.exp(-dt*24));$('micLevel').value=localVoiceLevel;return localVoiceLevel;}
const questions=[['¿Qué comando comprueba conectividad entre dos equipos?',['ping','mkdir','format'],0,'Ping envía solicitudes de eco para comprobar la conectividad.'],['¿Qué identifica una interfaz en una red local?',['Nombre del archivo','Dirección MAC','Resolución de pantalla'],1,'La dirección MAC identifica una interfaz de red en la capa de enlace.'],['¿Cuál es una dirección IPv4 privada?',['8.8.8.8','1.1.1.1','192.168.1.10'],2,'192.168.0.0/16 es un rango privado.']];
function toast(t){$('worldToast').textContent=t;$('worldToast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('worldToast').hidden=true,3300);}
function tabWorld(t){for(const b of document.querySelectorAll('[data-tab]'))b.classList.toggle('sel',b.dataset.tab===t);for(const p of document.querySelectorAll('[data-pane]'))p.hidden=p.dataset.pane!==t;$('worldBody').hidden=false;$('worldToggle').textContent='−';}
function worldStart(){resetLift();classDoorQueue=[];sharedClassDoors={};lastPlayerInput=Date.now();seatConfirmed=false;socialQueue=[];seenSocial.clear();inGroup=false;$('groupStatus').textContent='Sin grupo privado';$('groupLeave').disabled=true;$('socialInbox').replaceChildren();$('v23Social').hidden=true;reaction='';reactionId='';reactionUntil=typingUntil=0;peerNames.clear();$('typingHint').textContent='';pcSeat=null;cancelFollow();setPhoto(false);pendingMessages=[];pendingDoor='';selfId='';seenMessages.clear();knownPeers.clear();rosterKey='';quizIndex=0;quizAnswered=false;$('worldLog').replaceChildren();$('worldPeople').replaceChildren();$('worldTarget').replaceChildren();$('worldText').value='';$('worldTools').hidden=false;tabWorld('chat');$('worldBody').hidden=true;$('worldToggle').textContent='+';localShadow.visible=true;}
function worldStop(){classDoorQueue=[];sharedClassDoors={};seatConfirmed=false;$('ownReaction').hidden=true;$('micLevel').value=0;cancelFollow();setPhoto(false);pcSeat=null;typingUntil=0;stopVoice();localShadow.visible=false;$('worldTools').hidden=true;$('worldQuiz').hidden=true;$('worldToast').hidden=true;clearTimeout(toastTimer);pendingMessages=[];pendingDoor='';}
function stationHint(p){const owner=Array.from(remote.values()).find(r=>r.data.seat===p.id);return owner?'PC ocupada · '+owner.data.avatar.name:'E · '+p.room+' · PC disponible';}
function updateStationStatus(){for(const p of stations){const occupied=(pcSeat?.id===p.id&&seatConfirmed)||Array.from(remote.values()).some(r=>r.data.seat===p.id);if(p.screen?.material?.color)p.screen.material.color.set(occupied?'#e6ad46':'#64a6cc');}}
function nearPC(){return stations.reduce((a,p)=>{const d=Math.hypot(px-p.x,pz-p.z-.90);return d<1.75&&(!a||d<Math.hypot(px-a.x,pz-a.z-.90))?p:a;},null);}
function renderQuiz(){const q=questions[quizIndex];$('worldFeedback').textContent='';$('worldAnswers').replaceChildren();if(!q){$('worldQuestion').textContent='¡Reto completado!';$('worldFeedback').textContent='Has completado las tres preguntas.';return;}$('worldQuestion').textContent=(quizIndex+1)+'/3 · '+q[0];quizAnswered=false;q[1].forEach((text,i)=>{const b=document.createElement('button');b.textContent=text;b.onclick=()=>{if(quizAnswered)return;if(i!==q[2]){$('worldFeedback').textContent='Inténtalo otra vez.';return;}quizAnswered=true;$('worldFeedback').textContent='Correcto. '+q[3];$('worldAnswers').replaceChildren();const next=document.createElement('button');next.textContent='Continuar';next.onclick=()=>{quizIndex++;renderQuiz()};$('worldAnswers').append(next);};$('worldAnswers').append(b);});}
function openQuiz(){if(pcSeat||liftRequest||liftTrip)return;const best=nearPC();if(!best){notice('Acércate a una computadora para sentarte.');return;}const owner=Array.from(remote.values()).find(r=>r.data.seat===best.id);if(owner){toast('PC ocupada por '+owner.data.avatar.name);return;}seatConfirmed=false;pcSeat={x:px,z:pz,yaw,playerYaw,id:best.id};$('seatTitle').textContent=best.room+' · PC '+(Number(best.id.split(':')[1])+1);$('seatInfo').textContent='Solicitando reserva en MySQL…';px=best.x;pz=best.z+.90;playerYaw=0;yaw=cameraView==='front'?Math.PI:0;sitting=true;crouched=false;velX=velZ=0;cancelFollow();gameKeys.clear();if(document.pointerLockElement)document.exitPointerLock();$('worldQuestion').textContent='Reservando puesto…';notice('Reservando asiento…');syncActions();$('worldAnswers').replaceChildren();$('worldFeedback').textContent='';}
function leaveSeat(){$('worldQuiz').hidden=true;if(pcSeat){px=pcSeat.x;pz=pcSeat.z;yaw=pcSeat.yaw;playerYaw=pcSeat.playerYaw;pcSeat=null;}seatConfirmed=false;sitting=false;gameKeys.clear();syncActions();}
$('worldQuizClose').onclick=()=>{$('worldQuiz').hidden=true;gameKeys.clear();};
$('standPC').onclick=leaveSeat;
function usePC(){if(!pcSeat||!seatConfirmed){notice('Primero siéntate en una computadora.');return;}if(document.pointerLockElement)document.exitPointerLock();$('worldQuiz').hidden=false;gameKeys.clear();}
function worldTick(dt,moving){if(!soundOn||!audio)return;if(pcSeat){stepClock+=dt;if(stepClock>.18){stepClock=0;playFX('type');}return;}if(moving&&jumpY===0){stepClock+=dt;const interval=state.anim==='run'?.24:.42;if(stepClock>interval){stepClock=0;playFX('step');}}else if(state.anim==='clap'){stepClock+=dt;if(stepClock>.48){stepClock=0;playFX('clap');}}else stepClock=0;}

function renderPeople(players){const key=JSON.stringify(players.map(p=>[p.id,p.avatar.name,p.avatar.program,p.avatar.studentRole,p.status,p.floor,p.seat,p.friend,p.group]));if(key===rosterKey)return;rosterKey=key;const selected=$('worldTarget').value;$('worldPeople').replaceChildren();$('worldTarget').replaceChildren();const me=document.createElement('div');me.className='peerrow';me.textContent='● '+state.name+' (tú) · '+studentInfo(state);$('worldPeople').append(me);for(const p of players){const o=document.createElement('option');o.value=p.id;o.textContent=p.avatar.name;$('worldTarget').append(o);const row=document.createElement('div');row.className='peerrow';row.dataset.peer=p.id;const txt=document.createElement('span');txt.textContent=(p.status==='online'?'🟢 ':p.status==='afk'?'⚪ ':'🟠 ')+p.avatar.name;const sub=document.createElement('small');sub.textContent='Piso '+((p.floor??0)+1)+' · '+(statuses[p.status]||'Disponible')+' · '+studentInfo(p.avatar)+(p.seat?' · PC ocupada':'');txt.append(sub);const b=document.createElement('button');b.textContent='Chat';b.onclick=()=>{tabWorld('chat');$('worldMode').value='private';$('worldTarget').hidden=false;$('worldTarget').value=p.id;$('worldText').focus();};const actions=document.createElement('div');actions.className='peeractions';const follow=document.createElement('button');follow.textContent='Seguir';follow.onclick=()=>followPlayer(p.id);const more=document.createElement('button');more.textContent='Más';more.onclick=()=>openSocial(p.id);const block=document.createElement('button');block.textContent=blockedPeers.has(p.id)?'Desbloquear':'Bloquear';block.onclick=()=>{if(blockedPeers.has(p.id))blockedPeers.delete(p.id);else blockedPeers.add(p.id);updateVoiceTracks();rosterKey='';renderPeople(Array.from(remote.values(),r=>r.data));};const report=document.createElement('button');report.textContent='Reportar';report.onclick=async()=>{const reason=prompt('Motivo del reporte: acoso, insultos o conducta');if(!['acoso','insultos','conducta'].includes(reason))return;try{const response=await fetch('?mp=1',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:mpToken,profileToken:profileKey(),scenario:activeScene,action:'report',target:p.id,reason})});const result=await response.json();if(!result.ok)throw Error(result.error);notice('Reporte registrado.');}catch(e){notice('No se registró el reporte: '+e.message);}};actions.append(b,follow,more,block,report);if(p.friend)sub.textContent+=' · Amigo';if(p.group)sub.textContent+=' · Grupo';row.append(txt,actions);$('worldPeople').append(row);}if(players.some(p=>p.id===selected))$('worldTarget').value=selected;}
function worldReceive(data){selfId=data.self;renderPeople(data.players);const ids=new Set(data.players.map(p=>p.id));const typing=data.players.filter(p=>p.typing).map(p=>p.avatar.name);$('typingHint').textContent=typing.length?typing.slice(0,3).join(', ')+(typing.length>3?' y otros':'')+(typing.length===1?' está escribiendo…':' están escribiendo…'):'';for(const p of data.players){peerNames.set(p.id,p.avatar.name);}for(const id of knownPeers)if(!ids.has(id)){peerNames.delete(id);}knownPeers=ids;for(const m of data.messages||[]){if(seenMessages.has(m.id))continue;seenMessages.add(m.id);if(blockedPeers.has(m.sender))continue;const line=document.createElement('div');line.className='chatline';const b=document.createElement('b');b.textContent=m.name+' ';const small=document.createElement('small');small.textContent='· '+({global:'Global',near:'Cercanos',private:'Privado',group:'Grupo'}[m.mode]||'');const text=document.createElement('div');text.textContent=m.text;line.append(b,small,text);$('worldLog').append(line);while($('worldLog').children.length>80)$('worldLog').firstChild.remove();$('worldLog').scrollTop=$('worldLog').scrollHeight;const r=remote.get(m.sender);if(r&&['global','near'].includes(m.mode)&&Date.now()/1000-m.at<8){const bubble=document.createElement('span');bubble.className='peerbubble';bubble.textContent=m.text;r.tag.querySelector('.peerbubble')?.remove();r.tag.prepend(bubble);setTimeout(()=>bubble.remove(),5000);}}}
$('worldForm').onsubmit=e=>{e.preventDefault();const text=$('worldText').value.trim(),mode=$('worldMode').value,to=$('worldTarget').value;if(!text)return;if(mode==='group'&&!inGroup){toast('Primero forma un grupo');return;}if(mode==='private'&&!to){toast('No hay un destinatario conectado');return;}if(pendingMessages.length>=5){toast('Espera a que se envíen los mensajes');return;}pendingMessages.push({nonce:makeToken(),text,mode,to});$('worldText').value='';typingUntil=0;};
$('worldMode').onchange=()=>{$('worldTarget').hidden=$('worldMode').value!=='private';};
$('worldToggle').onclick=()=>{$('worldBody').hidden=!$('worldBody').hidden;$('worldToggle').textContent=$('worldBody').hidden?'+':'−';};
for(const b of document.querySelectorAll('[data-tab]'))b.onclick=()=>tabWorld(b.dataset.tab);
for(const b of document.querySelectorAll('[data-gesture]'))b.onclick=()=>{gesture=b.dataset.gesture;if(gesture==='sit')sitting=!sitting;else{sitting=false;waveUntil=performance.now()+(gesture==='dance'?10000:4000);}};
$('worldPhoto').onclick=()=>setPhoto(!photoMode);$('takePhoto').onclick=()=>photoRequested=true;$('exitPhoto').onclick=()=>setPhoto(false);$('stopFollow').onclick=cancelFollow;for(const b of document.querySelectorAll('[data-reaction]'))b.onclick=()=>setReaction(b.dataset.reaction);$('worldText').addEventListener('input',()=>{typingUntil=$('worldText').value.trim()?performance.now()+2500:0;lastTypingMode=$('worldMode').value;lastTypingTo=$('worldTarget').value;});$('worldText').addEventListener('blur',()=>typingUntil=0);$('worldMode').addEventListener('change',()=>typingUntil=0);$('worldTarget').addEventListener('change',()=>typingUntil=0);
$('worldShare').onclick=async()=>{const u=new URL('recorrer.php?guest=1',location.href).href;if(['localhost','127.0.0.1','[::1]'].includes(location.hostname)){toast('Abre la página usando la IP de tu PC para compartirla.');return;}try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(u);else{const a=document.createElement('textarea');a.value=u;document.body.append(a);a.select();const ok=document.execCommand('copy');a.remove();if(!ok)throw Error();}notice('Enlace copiado');}catch(e){prompt('Copia el enlace de la sala:',u);}};
$('worldSound').onclick=toggleFX;
window.addEventListener('keydown',e=>{if(!playing)return;const typing=/INPUT|TEXTAREA|SELECT/.test(e.target.tagName);if(e.key==='Escape'&&typing){e.target.blur();$('worldBody').hidden=true;$('worldToggle').textContent='+';gameKeys.clear();return;}if(typing||!$('worldQuiz').hidden||e.repeat)return;const k=e.key.toLowerCase();if(k==='t'||k==='enter'){e.preventDefault();endTalk();if(document.pointerLockElement)document.exitPointerLock();tabWorld('chat');$('worldText').focus();gameKeys.clear();}if(k==='b'){e.preventDefault();beginTalk();}if(k==='m'){e.preventDefault();toggleFX();}if(k==='r'){e.preventDefault();sitting=false;gesture='raise';waveUntil=performance.now()+4000;}if(k==='f'){e.preventDefault();usePC();}if(k==='g'){e.preventDefault();selectNearby();}if(k==='tab'&&document.pointerLockElement){e.preventDefault();cycleScenario();}if(k==='p'){e.preventDefault();setPhoto(!photoMode);}});
window.addEventListener('keyup',e=>{if(e.key.toLowerCase()==='b')endTalk();});window.addEventListener('blur',endTalk);document.addEventListener('visibilitychange',()=>{if(document.hidden)endTalk();});
$('worldText').addEventListener('focus',()=>{endTalk();gameKeys.clear();});
async function toggleFX(){try{if(!audio)audio=new (window.AudioContext||window.webkitAudioContext)();await audio.resume();soundOn=!soundOn;$('fxSounds').checked=soundOn;$('worldSound').textContent='Sonido: '+(soundOn?'encendido':'apagado');}catch(e){toast('Audio no disponible');}}
$('fxSounds').checked=false;$('fxSounds').onchange=()=>{if($('fxSounds').checked!==soundOn)toggleFX();};
$('fxQuality').onchange=()=>{const q=$('fxQuality').value,limit={low:1,medium:1.35,high:1.8,ultra:2}[q]||1.8;renderer.shadowMap.enabled=q!=='low';renderer.setPixelRatio(Math.min(devicePixelRatio||1,limit));sun.castShadow=q!=='low';const sz=Math.min(renderer.capabilities.maxTextureSize||4096,{low:768,medium:1536,high:2048,ultra:3072}[q]||2048);sun.shadow.mapSize.set(sz,sz);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null;}sun.shadow.needsUpdate=true;resize();};
function playFX(type){if(!soundOn||!audio)return;try{if(type==='join'||type==='leave'){const osc=audio.createOscillator(),g=audio.createGain();osc.type='sine';osc.frequency.setValueAtTime(type==='join'?510:660,audio.currentTime);osc.frequency.exponentialRampToValueAtTime(type==='join'?780:420,audio.currentTime+.14);g.gain.setValueAtTime(.045,audio.currentTime);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.18);osc.connect(g);g.connect(audio.destination);osc.start();osc.stop(audio.currentTime+.19);return;}const len=type==='land'?.19:type==='clap'?.12:.10,buf=audio.createBuffer(1,Math.floor(audio.sampleRate*len),audio.sampleRate),a=buf.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.exp(-i/a.length*6);const src=audio.createBufferSource(),f=audio.createBiquadFilter(),g=audio.createGain();src.buffer=buf;f.type='lowpass';f.frequency.value=type==='clap'?2500:type==='type'?3400:type==='land'?450:750;g.gain.value=type==='land'?.18:.075;src.connect(f);f.connect(g);g.connect(audio.destination);src.start();}catch(e){}}
const shadowCanvas=document.createElement('canvas');shadowCanvas.width=shadowCanvas.height=64;const shctx=shadowCanvas.getContext('2d'),grad=shctx.createRadialGradient(32,32,3,32,32,31);grad.addColorStop(0,'rgba(12,26,44,.42)');grad.addColorStop(.5,'rgba(12,26,44,.24)');grad.addColorStop(1,'rgba(12,26,44,0)');shctx.fillStyle=grad;shctx.fillRect(0,0,64,64);const shadowTex=new THREE.CanvasTexture(shadowCanvas);
function makeShadow(){let m=new THREE.Mesh(new THREE.PlaneGeometry(1.35,1.15),new THREE.MeshBasicMaterial({map:shadowTex,transparent:true}));m.rotation.x=-Math.PI/2;m.position.y=.035;scene.add(m);return m;}
const localShadow=makeShadow();localShadow.visible=false;
function updateShadow(m,x,z,h,y,base=0){if(!m)return;m.visible=$('fxQuality').value!=='low';m.position.set(x,base+.035,z);m.scale.set(h*(1+y*.25),h*(1+y*.25),1);m.material.opacity=1/(1+y*1.8);}

// Voz WebRTC de proximidad. PHP solo intercambia señales; no guarda el audio.
const voicePeers=new Map(),voiceSeen=new Set();let voiceOut=[],voiceAcks=[],voiceStream=null,voiceTalking=false,voiceHeld=false,voicePermission=null,voiceEpoch=0,voiceWork=Promise.resolve();
const voiceSupported=()=>window.isSecureContext&&!!navigator.mediaDevices?.getUserMedia&&typeof RTCPeerConnection!=='undefined';
function voiceStatus(text){$('voiceInfo').textContent=text;}
function voiceBadge(){const badge=$('voiceBadge');badge.hidden=!playing||!voiceTalking;badge.classList.toggle('live',voiceTalking);badge.textContent='🎙 MICRÓFONO ACTIVO · Suelta B';$('voiceHold').classList.toggle('live',voiceTalking);$('voiceHold').textContent=voiceTalking?'Hablando…':'Mantener para hablar · B';}
async function enableVoice(){if(!voiceSupported()){voiceStatus('Micrófono bloqueado: usa localhost o HTTPS de confianza.');toast('Para el micrófono necesitas localhost o HTTPS');return false;}if(voiceStream)return true;if(voicePermission)return voicePermission;const epoch=voiceEpoch;voicePermission=(async()=>{try{const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:false});stream.getAudioTracks().forEach(t=>t.enabled=false);if(epoch!==voiceEpoch||!playing){stream.getTracks().forEach(t=>t.stop());return false;}voiceStream=stream;attachMeter(stream);$('voiceButton').textContent='🎙 Micrófono habilitado';voiceStatus('Micrófono listo · mantén B para hablar (8 m).');updateVoiceTracks();return true;}catch(e){voiceStatus('No se pudo acceder al micrófono. Revisa los permisos.');toast('Permiso de micrófono no disponible');return false;}finally{if(epoch===voiceEpoch)voicePermission=null;}})();return voicePermission;}
async function beginTalk(){if(!playing||voiceHeld)return;voiceHeld=true;const epoch=voiceEpoch;if(!await enableVoice()||!voiceHeld||!playing||epoch!==voiceEpoch)return;voiceTalking=true;voiceStream.getAudioTracks().forEach(t=>t.enabled=true);updateVoiceTracks();voiceBadge();}
function endTalk(){voiceHeld=false;voiceTalking=false;localVoiceLevel=0;if(voiceStream)voiceStream.getAudioTracks().forEach(t=>t.enabled=false);updateVoiceTracks();voiceBadge();}
function stopVoice(){voiceEpoch++;endTalk();voiceSource?.disconnect();voiceSource=null;voiceAnalyser=null;voiceSamples=null;if(voiceMeterContext){voiceMeterContext.close().catch(()=>{});voiceMeterContext=null;}if(voiceStream)voiceStream.getTracks().forEach(t=>t.stop());voiceStream=null;voicePermission=null;voiceOut=[];voiceAcks=[];voiceSeen.clear();for(const id of voicePeers.keys())closeVoice(id);$('voiceButton').textContent='🎙 Habilitar micrófono';voiceStatus('Mantén B para hablar. Suelta para silenciarte.');voiceWork=Promise.resolve();}
$('voiceButton').onclick=async()=>{if(voiceStream){endTalk();voiceStream.getTracks().forEach(t=>t.stop());voiceStream=null;voiceSource?.disconnect();voiceSource=null;voiceAnalyser=null;voiceSamples=null;$('micLevel').value=0;$('voiceButton').textContent='🎙 Habilitar micrófono';voiceStatus('Micrófono deshabilitado.');}else await enableVoice();};
$('voiceHold').onpointerdown=e=>{e.preventDefault();$('voiceHold').setPointerCapture(e.pointerId);beginTalk();};$('voiceHold').onpointerup=endTalk;$('voiceHold').onpointercancel=endTalk;$('voiceHold').onlostpointercapture=endTalk;
function queueVoice(to,payload){if(playing&&voiceOut.length<400)voiceOut.push({id:makeToken(),to,payload});}
function voiceDistance(id){const r=remote.get(id);return r?Math.hypot(px-r.data.x,groundY+jumpY-r.data.y,pz-r.data.z):Infinity;}
function updateVoiceTracks(){for(const [id,v] of voicePeers){const track=voiceTalking&&voiceStream&&voiceDistance(id)<=8?voiceStream.getAudioTracks()[0]:null;if(v.sender&&v.track!==track){v.track=track;v.sender.replaceTrack(track).catch(()=>{});}if(v.audio){v.audio.volume=Math.max(0,1-voiceDistance(id)/8)*Number($('voiceVolume').value)/100*(peerVolumes.get(id)??1);v.audio.muted=voiceDistance(id)>8||mutedPeers.has(id)||blockedPeers.has(id);}}}
function closeVoice(id){const v=voicePeers.get(id);if(!v)return;voicePeers.delete(id);v.pc.onicecandidate=null;v.pc.ontrack=null;v.pc.close();v.audio.srcObject=null;v.audio.remove();}
function newVoice(id,initiator){if(voicePeers.has(id))return voicePeers.get(id);const pc=new RTCPeerConnection({iceServers:[]}),a=document.createElement('audio');a.autoplay=true;a.playsInline=true;a.style.display='none';document.body.append(a);const v={pc,audio:a,sender:null,track:null,candidates:[],created:Date.now()};voicePeers.set(id,v);pc.onicecandidate=e=>{if(e.candidate&&voicePeers.get(id)===v)queueVoice(id,{type:'candidate',candidate:e.candidate.toJSON()});};pc.ontrack=e=>{a.srcObject=e.streams[0]||new MediaStream([e.track]);a.play().catch(()=>{voiceStatus('Haz clic en el escenario para habilitar la reproducción de voz.');});};pc.onconnectionstatechange=()=>{if(pc.connectionState==='failed'||pc.connectionState==='closed')closeVoice(id);};if(initiator)v.sender=pc.addTransceiver('audio',{direction:'sendrecv'}).sender;return v;}
async function offerVoice(id){const v=newVoice(id,true);try{await v.pc.setLocalDescription(await v.pc.createOffer());if(voicePeers.get(id)===v)queueVoice(id,{type:'offer',sdp:v.pc.localDescription.sdp});}catch(e){closeVoice(id);}}
async function handleVoice(sig){const id=sig.from,p=sig.payload;if(!remote.has(id)||voiceDistance(id)>10||!p)return;let v=voicePeers.get(id);try{if(p.type==='offer'){if(!v)v=newVoice(id,false);await v.pc.setRemoteDescription({type:'offer',sdp:p.sdp});const transceiver=v.pc.getTransceivers().find(t=>t.receiver.track.kind==='audio');if(transceiver)transceiver.direction='sendrecv';v.sender=transceiver?.sender||null;await v.pc.setLocalDescription(await v.pc.createAnswer());queueVoice(id,{type:'answer',sdp:v.pc.localDescription.sdp});}else if(p.type==='answer'){if(!v||v.pc.signalingState!=='have-local-offer')return;await v.pc.setRemoteDescription({type:'answer',sdp:p.sdp});}else if(p.type==='candidate'){if(!v)v=newVoice(id,false);if(v.pc.remoteDescription)await v.pc.addIceCandidate(p.candidate);else v.candidates.push(p.candidate);}if(v?.pc.remoteDescription){for(const c of v.candidates.splice(0))await v.pc.addIceCandidate(c).catch(()=>{});}updateVoiceTracks();}catch(e){console.warn('Voz:',e.message);closeVoice(id);}}
function receiveVoice(data){if(!voiceSupported())return;const epoch=voiceEpoch;voiceWork=voiceWork.then(async()=>{if(epoch!==voiceEpoch||!playing)return;for(const sig of data.voiceSignals||[]){if(!voiceSeen.has(sig.id)){voiceSeen.add(sig.id);await handleVoice(sig);}if(epoch!==voiceEpoch)return;voiceAcks.push(sig.id);}for(const [id,v] of voicePeers){if(!remote.has(id)||voiceDistance(id)>10||(v.pc.connectionState==='new'&&Date.now()-v.created>15000))closeVoice(id);}for(const p of data.players){if(selfId<p.id&&voiceDistance(p.id)<=8&&!voicePeers.has(p.id)){await offerVoice(p.id);if(epoch!==voiceEpoch)return;}}updateVoiceTracks();if(voiceSeen.size>2500)voiceSeen.clear();}).catch(e=>console.warn('Voz:',e));}
$('voiceVolume').oninput=updateVoiceTracks;renderer.domElement.addEventListener('pointerdown',()=>{for(const v of voicePeers.values())if(v.audio.srcObject)v.audio.play().catch(()=>{});});

// V23: perfil persistente por dispositivo, interacción con consentimiento.
let socialQueue=[],seenSocial=new Set(),socialTarget='',inGroup=false,peerVolumes=new Map(),mutedPeers=new Set(),localProfileKeys={};
function profileKey(){const name=state.name.trim().toLowerCase()||'jugador';if(localProfileKeys[name])return localProfileKeys[name];let k;try{k=localStorage.getItem('senati23-profile:'+name);}catch(e){}if(!/^[a-f0-9]{32}$/.test(k||'')){k=makeToken();try{localStorage.setItem('senati23-profile:'+name,k);}catch(e){}}return localProfileKeys[name]=k;}
async function restoreSavedAvatar(){const requestedName=state.name;const snapshot=JSON.stringify(state);try{const res=await fetch('?mp=1',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:makeToken(),profileToken:profileKey(),action:'loadProfile'})});const data=await res.json();if(!data.ok)throw Error(data.error);if(!data.avatar||playing||state.name!==requestedName||JSON.stringify(state)!==snapshot)return;const role=state.studentRole;Object.assign(state,data.avatar,{name:requestedName,program:'',studentRole:role});$('backpackChoice').checked=!!state.backpack;modelHair[state.model]=state.hairStyle;updateHairOptions();syncUpperOptions();for(const b of document.querySelectorAll('#modelBtns button')){b.classList.toggle('active',b.dataset.model===state.model);b.setAttribute('aria-pressed',String(b.dataset.model===state.model));}for(const b of document.querySelectorAll('#outfitBtns button'))b.classList.toggle('active',b.dataset.outfit===state.outfit);$('casualOptions').hidden=state.outfit!=='casual';for(const k of ['expression','eyeSize','browStyle','shoesType','shoeColor','tie','jacket'])$(k).value=state[k];$('heightScale').value=Math.round(state.heightScale*100);$('heightVal').textContent=$('heightScale').value+'%';for(const [id,k] of [['skinSwatches','skin'],['eyeSwatches','eye'],['hairSwatches','hair'],['shirtSwatches','shirtColor'],['pantSwatches','pantColor']])for(const b of $(id).children){const c=document.createElement('span');c.style.color=state[k];b.classList.toggle('active',b.style.background===c.style.color);}buildAvatar();}catch(e){console.warn('Perfil guardado:',e.message);}}
function peerClear(x,z){for(const r of remote.values()){if(Math.abs(r.data.y-groundY-jumpY)>2.5)continue;const p=r.group.position;const d=Math.hypot(px-p.x,pz-p.z),next=Math.hypot(x-p.x,z-p.z);if(next<.66&&next<d)return false;}return true;}
function socialSend(type,to='',request=''){if(socialQueue.length<12)socialQueue.push({type,to,request,nonce:makeToken()});}
const socialLabels={friend:'Agregar como amigo',group:'Invitar a grupo',meet:'Invitar a reunirse',talk:'Invitar a conversar',handshake:'Dar la mano',highfive:'Chocar los cinco',dance:'Bailar juntos'};
function openSocial(id){const r=remote.get(id);if(!r)return;endTalk();gameKeys.clear();if(document.pointerLockElement)document.exitPointerLock();socialTarget=id;$('socialName').textContent=r.data.avatar.name;$('v23Social').hidden=false;$('socialActions').replaceChildren();for(const [k,t] of Object.entries(socialLabels)){let b=document.createElement('button');b.textContent=t;b.onclick=()=>{socialSend(k,id);toast('Invitación enviada');};$('socialActions').append(b);}$('socialVolume').value=(peerVolumes.get(id)??1)*100;$('socialMute').textContent=mutedPeers.has(id)?'Activar sonido':'Silenciar';}
$('socialClose').onclick=()=>{$('v23Social').hidden=true;};$('socialVolume').oninput=()=>{peerVolumes.set(socialTarget,Number($('socialVolume').value)/100);updateVoiceTracks();};$('socialMute').onclick=()=>{if(mutedPeers.has(socialTarget))mutedPeers.delete(socialTarget);else mutedPeers.add(socialTarget);$('socialMute').textContent=mutedPeers.has(socialTarget)?'Activar sonido':'Silenciar';updateVoiceTracks();};
function receiveSocial(data){inGroup=!!data.inGroup;$('groupStatus').textContent=inGroup?'Grupo privado activo':'Sin grupo privado';$('groupLeave').disabled=!inGroup;for(const ev of data.events||[]){if(seenSocial.has(ev.id))continue;seenSocial.add(ev.id);const other=ev.from===data.self?ev.to:ev.from;const p=remote.get(other)?.data;const name=p?.avatar.name||'Compañero';if(ev.type==='result'){toast(name+(ev.ok?' · Invitación aceptada':' · Invitación rechazada o fuera de alcance'));if(ev.ok&&['handshake','highfive','dance'].includes(ev.kind)&&p){const delay=Math.max(0,ev.start*1000-Date.now());setTimeout(()=>{if(!playing||!remote.has(other))return;$('v23Social').hidden=true;sitting=false;gameKeys.clear();playerYaw=Math.atan2(-(p.x-px),-(p.z-pz));gesture=ev.kind;waveUntil=performance.now()+3500;timer=0;},Math.min(1500,delay));}if(ev.ok&&(ev.kind==='talk'||ev.kind==='meet')){$('v23Social').hidden=true;tabWorld('chat');$('worldMode').value='private';$('worldTarget').hidden=false;$('worldTarget').value=other;}continue;}if(ev.answered)continue;const row=document.createElement('div');row.style.margin='8px 0';const t=document.createElement('div');t.textContent=name+' · '+(socialLabels[ev.type]||ev.type);row.append(t);for(const [a,label] of [['accept','Aceptar'],['decline','Rechazar']]){const b=document.createElement('button');b.textContent=label;b.onclick=()=>{socialSend(a,other,ev.id);row.remove();};row.append(b);}$('socialInbox').append(row);setTimeout(()=>row.remove(),40000);$('v23Social').hidden=false;toast('Nueva invitación de '+name);}if(seenSocial.size>1000)seenSocial.clear();}
$('groupLeave').onclick=()=>socialSend('leavegroup');
window.addEventListener('keydown',e=>{if(!playing||e.repeat||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;if(e.key==='Escape'){$('v23Social').hidden=true;}});
const fullBtn=document.createElement('button');fullBtn.textContent='Pantalla completa';fullBtn.style.width='100%';fullBtn.onclick=()=>{if(document.fullscreenElement)document.exitFullscreen?.();else document.documentElement.requestFullscreen?.().catch(()=>toast('Pantalla completa no disponible'));};document.querySelector('[data-pane="audio"]').append(fullBtn);
const clock = new THREE.Clock();
function loop(){
  requestAnimationFrame(loop);
  const dt = Math.min(clock.getDelta(), .04);
  if(unifiedMode==='preview'||unifiedMode==='individual')return;
  if(playing){updateGame(dt);updatePeers(dt);renderer.render(scene,camera);if(photoRequested){photoRequested=false;try{const a=document.createElement('a');a.download='SENATI-WORLD.png';a.href=renderer.domElement.toDataURL('image/png');a.click();toast('Captura guardada del escenario');}catch(e){toast('No se pudo capturar');}}return;}
  animateAvatar(dt);
  camera.position.set(Math.sin(orbitY)*distance, (previewFace?2.50*state.heightScale:2.1) + orbitX*2.0, Math.cos(orbitY)*distance);
  camera.lookAt(0, previewFace?2.50*state.heightScale:1.7, 0);
  renderer.render(scene, camera);
}
// Navegación única: el modo individual conserva intacto su motor original,
// pero sus controles se operan desde esta misma barra.
const frame=$('individualFrame'),scenarioSelect=$('scenario-select'),floorSelect=$('floor-select');
const gameHUD=$('gameHUD');$('walkLive').append(gameHUD);$('walkLive').append($('gameCamera'),$('gameExit'));
$('gameExit').textContent='Volver a explorar';$('gameExit').onclick=()=>{gameExit();showOriginal('preview');};
function notice(msg){$('unifiedStatus').textContent=msg;}
function selectTab(avatar){
 if(playing||unifiedMode==='individual')avatar=false;
 $('walkTab').hidden=avatar;$('avatarTab').hidden=!avatar;
 $('tabWalk').setAttribute('aria-selected',String(!avatar));$('tabAvatar').setAttribute('aria-selected',String(avatar));
}
function syncActions(){
 const active=playing||unifiedMode==='individual';$('backIndividual').hidden=unifiedMode!=='individual';$('tabAvatar').hidden=active;$('tabAvatar').disabled=active;if(active)selectTab(false);
 if(playing){$('sit-button').textContent=pcSeat?'Levantarse (E)':'Sentarse (E)';$('pc-button').disabled=!pcSeat||!seatConfirmed;}
 else if(unifiedMode==='avatar'){$('pc-button').disabled=true;}
}
function floorOptions(count){const keep=Number(floorSelect.value)||0;floorSelect.replaceChildren();for(let n=0;n<count;n++){const o=new Option(n===0&&scenarioSelect.value==='piramide'?'Piso 1 · plano de referencia':'Piso '+(n+1),String(n));floorSelect.add(o);}floorSelect.value=String(Math.min(keep,count-1));}
function getFrame(){try{return frameReady?frame.contentDocument:null;}catch{return null;}}
function originalEvent(id,type,value){const d=getFrame(),el=d?.getElementById(id);if(!el)return false;if(value!==undefined)el.value=String(value);if(type==='click')el.click();else el.dispatchEvent(new Event(type,{bubbles:true}));return true;}
function setOriginalSettings(){for(const id of ['speed','sensitivity','fov'])originalEvent(id,'input',$(id).value);const val={low:'rendimiento',medium:'equilibrado',high:'alto',ultra:'ultra'}[$('fxQuality').value];originalEvent('senati-graphics-quality','change',val);}
function syncFrame(){
 const d=getFrame();if(!d)return;
 const ss=d.getElementById('scenario-select'),fs=d.getElementById('floor-select');
 if(!ss||!fs||!fs.options.length)return;
 if(frameWantedScene!==null){
   if(!Array.from(ss.options).some(o=>o.value===frameWantedScene)){notice('No se pudo cargar ese escenario.');frameWantedScene=null;}
   else if(ss.value!==frameWantedScene){ss.value=frameWantedScene;ss.dispatchEvent(new Event('change',{bubbles:true}));frameWantedScene=null;return;}
   else frameWantedScene=null;
 }
 if(frameWantedFloor!==null){
  if(Array.from(fs.options).some(o=>o.value===String(frameWantedFloor))&&fs.value!==String(frameWantedFloor)){fs.value=String(frameWantedFloor);fs.dispatchEvent(new Event('change',{bubbles:true}));}
  frameWantedFloor=null;
 }
 for(const o of ss.options){if(!Array.from(scenarioSelect.options).some(x=>x.value===o.value))scenarioSelect.add(new Option(o.textContent+(o.value.startsWith('db:')?' · individual':''),o.value));}
 if(ss.value!==scenarioSelect.value)scenarioSelect.value=ss.value;
 if(Array.from(floorSelect.options).map(o=>o.value).join(',')!==Array.from(fs.options).map(o=>o.value).join(',')){floorSelect.replaceChildren();for(const o of fs.options)floorSelect.add(new Option(o.textContent,o.value));}
 floorSelect.value=fs.value;
 const sit=d.getElementById('sit-button'),pc=d.getElementById('pc-button');if(sit)$('sit-button').textContent=sit.textContent;if(pc)$('pc-button').disabled=pc.disabled;
}
frame.addEventListener('load',()=>{if(frame.hidden||!frame.getAttribute('src')||frame.getAttribute('src')==='about:blank')return;frameReady=true;setOriginalSettings();syncFrame();});
function hideOriginal(){frameReady=false;frame.hidden=true;frame.removeAttribute('src');frame.src='about:blank';}
function showOriginal(mode){
 if(playing)gameExit();unifiedMode=mode;selectTab(false);$('walkLive').hidden=true;
 frameWantedScene=scenarioSelect.value;frameWantedFloor=Number(floorSelect.value)||0;
 if(frame.hidden){frameReady=false;frame.hidden=false;frame.src='recorrer.php?individual=1&embedded=1';}
 else syncFrame();
 notice(mode==='individual'?'Recorrido individual · haz clic dentro de la vista 3D para empezar.':'Selecciona un escenario o personaliza tu avatar.');
 syncActions();if(mode==='individual')originalEvent('start-walk','click');
}
setInterval(()=>{if(unifiedMode==='preview'||unifiedMode==='individual')syncFrame();},400);
$('tabAvatar').onclick=()=>{if(playing||unifiedMode==='individual')return;hideOriginal();unifiedMode='avatar';selectTab(true);notice('');resize();};
$('tabWalk').onclick=()=>{if(unifiedMode==='avatar')showOriginal('preview');else selectTab(false);};
$('start-multi').onclick=()=>{if(playing){renderer.domElement.requestPointerLock?.();return;}gameStart();};
$('start-walk').onclick=()=>showOriginal('individual');$('backIndividual').onclick=()=>showOriginal('preview');
scenarioSelect.onchange=()=>{floorOptions(scenarioSelect.value==='aula'?1:6);floorSelect.value='0';if(playing){gameExit();if(scenarioSelect.value.startsWith('db:'))showOriginal('individual');else gameStart();}else showOriginal(unifiedMode==='individual'?'individual':'preview');};
floorSelect.onchange=()=>{if(playing){if(liftRequest||liftTrip){floorSelect.value=String(currentFloor);notice('Espera a que termine el viaje en ascensor.');return;}if(pcSeat)leaveSeat();if(activeScene==='piramide')teleport(Number(floorSelect.value));notice('Planta '+(currentFloor+1)+' seleccionada.');}else{frameWantedFloor=Number(floorSelect.value);syncFrame();}};
$('reset-walk').onclick=()=>{if(!playing){originalEvent('reset-walk','click');return;}if(liftRequest||liftTrip){notice('Espera a que termine el viaje.');return;}if(pcSeat)leaveSeat();cancelFollow();const spawn=building.entry.approach,sp=returnPoint||{x:spawn.x,z:spawn.z,y:outdoorHeight(spawn.x,spawn.z),floor:0,yaw:spawn.yaw||0};setFloor(sp.floor);stairRoute=null;px=sp.x;pz=sp.z;groundY=sp.y;playerYaw=sp.yaw;pitch=0;setCameraView(cameraView);jumpY=vy=jumpPrep=landPose=velX=velZ=motionSpeed=landing=0;jumpStage='';jumpProgress=0;sitting=crouched=false;waveUntil=0;gameKeys.clear();state.anim='idle';timer=0;parts.gaitPhase=0;parts.poseCache=null;parts.rootYCache=.38;cameraReady=false;notice('Volviste al punto inicial, sin salir de la sala multiplayer.');};
$('door-button').onclick=()=>playing?interact():originalEvent('door-button','click');
$('sit-button').onclick=()=>playing?(pcSeat?leaveSeat():openQuiz()):originalEvent('sit-button','click');
$('pc-button').onclick=()=>playing?usePC():originalEvent('pc-button','click');
for(const id of ['speed','sensitivity','fov'])$(id).oninput=()=>{$(id+'-value').textContent=$(id).value;if(!playing)originalEvent(id,'input',$(id).value);};
$('fxQuality').addEventListener('change',()=>{if(!playing)setOriginalSettings();});
function cycleScenario(){const opts=Array.from(scenarioSelect.options);scenarioSelect.value=opts[(scenarioSelect.selectedIndex+1)%opts.length].value;scenarioSelect.dispatchEvent(new Event('change'));}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&playing&&!$('worldQuiz').hidden)$('worldQuizClose').click();});
const togglePanel=document.createElement('button');togglePanel.type='button';togglePanel.textContent='Panel';togglePanel.onclick=()=>{$('app').classList.toggle('sidebarHidden');resize();};document.querySelector('.nav-buttons').prepend(togglePanel);
new ResizeObserver(()=>resize()).observe($('right'));
floorOptions(6);$('fxQuality').onchange();showOriginal('preview');
loop();
restoreSavedAvatar();
} catch(e) { document.getElementById("viewport").textContent="No se pudo iniciar la vista 3D: "+e.message; document.getElementById("viewport").style.cssText="position:absolute;inset:0;display:grid;place-items:center;padding:32px;text-align:center"; console.error(e); }
</script>
</body>
</html>
