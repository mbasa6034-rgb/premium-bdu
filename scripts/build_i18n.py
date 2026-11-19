import json,sys
en=json.load(open("i18n/en.json",encoding="utf-8"));am=json.load(open("i18n/am.json",encoding="utf-8"))
a,b=set(en)-set(am),set(am)-set(en)
if a or b:
    print("i18n mismatch. missing in am:",sorted(a),"missing in en:",sorted(b));sys.exit(1)
open("app/assets/www/i18n-data.js","w",encoding="utf-8").write("window.I18N_DATA="+json.dumps({"en":en,"am":am},ensure_ascii=False,separators=(",",":"))+";")
print("i18n ok:",len(en),"keys")
