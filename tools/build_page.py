# Prepara public/index.html (edición en línea) a partir de la página local.
# Uso: python3 tools/build_page.py ORIGEN.html public/index.html
# Después: python3 tools/build_rules.py public/index.html src/rules.js
import sys

src, dst = sys.argv[1], sys.argv[2]
h = open(src, encoding='utf8').read()

def rep(old, new, count=1):
    global h
    found = h.count(old)
    assert found == count, (old[:120], found)
    h = h.replace(old, new)

# 1. Edición en línea: las cuentas se guardan en el servidor, no en el navegador.
rep('<html lang="es" data-local>', '<html lang="es">')

# 2. Se entra con Discord. "Crear cuenta" no hace falta: la cuenta se crea al entrar por primera vez.
rep('<button id="login-button" type="button" aria-haspopup="dialog">Iniciar sesión</button>',
    '<button id="login-button" type="button">Entrar con Discord</button>')
rep("get('#login-button').addEventListener('click',()=>openAuth(false));",
    "get('#login-button').addEventListener('click',()=>soloLocal?openAuth(false):location.assign('/auth/discord'));")
rep('<button id="register-button" class="account-button" type="button" aria-haspopup="dialog">',
    '<button id="register-button" class="account-button" type="button" aria-haspopup="dialog" hidden>')
rep("get('#register-button').hidden=!!player || !!staff;",
    "get('#register-button').hidden=!soloLocal || !!player || !!staff;")

# Aviso al volver de Discord (?acceso=...).
rep("let player=null, staff=null;", """let player=null, staff=null, armory=null;
(()=>{
  const params=new URLSearchParams(location.search), outcome=params.get('acceso');
  if(!outcome)return;
  const text={
    'no-miembro':'Para jugar tienes que ser miembro del servidor de Discord.',
    'cancelado':'Cancelaste la entrada con Discord.',
    'caducado':'La entrada con Discord caducó. Inténtalo otra vez.',
    'error':'Discord no respondió bien. Inténtalo otra vez en un momento.',
    'sin-configurar':'La entrada con Discord aún no está configurada en el servidor.'
  }[outcome];
  params.delete('acceso');
  history.replaceState(null,'',location.pathname+(params.size?'?'+params:'')+location.hash);
  if(!text)return;
  const box=document.getElementById('realm-notice');
  if(box){box.textContent=text;box.hidden=false;}
})();""")
rep("  stock=data.stock || null;\n  syncMarket(data.market);", "  stock=data.stock || null;\n  armory=data.armory || null;\n  syncMarket(data.market);")

# 3. Menú de la marcha: muestra cuántas unidades tienes en UnbelievaBoat y no deja pasar de ahí.
rep("""  text.append(textNode('strong',unit.name),textNode('small',hint));
  const input=document.createElement('input');
  input.type='number';input.min='0';input.max='1000000';input.step='1';input.inputMode='numeric';input.value='0';""",
"""  const have=group!=='recruits' && armory ? armory[unit.id]??0 : null;
  text.append(textNode('strong',unit.name),textNode('small',have==null?hint:hint+' · tienes '+number.format(have)));
  const input=document.createElement('input');
  input.type='number';input.min='0';input.max=have==null?'1000000':String(have);input.step='1';input.inputMode='numeric';input.value='0';""")

# 4. Textos: las bajas ya no las descuenta el staff a mano.
rep('<p class="note kit-note">Escribe las cantidades que llevas de tu inventario de Discord. Al volver, entrega el informe de bajas al staff para que las descuente.</p>',
    '<p class="note kit-note">Las cantidades se comprueban con tu inventario de UnbelievaBoat. Al volver, las bajas se descuentan solas.</p>')
rep('<h3 id="war-title">Para descontar en Discord</h3>', '<h3 id="war-title">Bajas descontadas en UnbelievaBoat</h3>')
rep("detail.append(textNode('p','Para descontar en Discord · '+(list(result.losses)||'Sin bajas')));",
    "detail.append(textNode('p','Bajas descontadas en UnbelievaBoat · '+(list(result.losses)||'Sin bajas')));")
rep("textNode('p','Las tropas, el asedio y los barcos salen del inventario de Discord: cada jugador los declara al salir y el staff descuenta las pérdidas.",
    "textNode('p','Las tropas, el asedio y los barcos salen de tu inventario de UnbelievaBoat: la página comprueba que los tengas al salir y descuenta las pérdidas al volver.")

open(dst, 'w', encoding='utf8').write(h)
print('ok', len(h))
