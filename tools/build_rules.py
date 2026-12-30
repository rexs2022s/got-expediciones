# Genera src/rules.js a partir del script de la página: todo lo que va antes del
# registro de cuentas del navegador (accountService) son las reglas compartidas.
import re,sys
page=open(sys.argv[1],encoding='utf8').read()
i=page.rindex('<script>')+8; j=page.rindex('</script>'); s=page[i:j]
cut=s.index('const soloLocal')
rules=s[:cut]
# El servidor no necesita los retratos: se quitan para que el Worker pese poco.
rules=re.sub(r'data:image/[a-z0-9.+-]+;base64,[A-Za-z0-9+/=]+','',rules)
names=['PlayerError','ensurePlayer','newJourney','marketActions','partyActions','civicChanges','world',
 'partyChanges','civicRevolts','forge','marketOrder','movePlayer','houseStock','partyView','civicView',
 'marketFor','sessionMessage','staleMessage','usedMessage','armyUnits','recruitNames','withMarches','marchTick','committedUnits','findHero','realmData','chroniclesOf','chronicleTime','stableRecruits','recruitRoom']
head='// Generado por tools/build_rules.py desde public/index.html. No editar a mano.\n'
open(sys.argv[2],'w',encoding='utf8').write(head+rules+'\nexport { '+', '.join(names)+' };\n')
print('ok',len(rules))
