import zipfile,json,sys
with zipfile.ZipFile(sys.argv[1],'w',zipfile.ZIP_STORED) as z:
 z.writestr('galerie.json',json.dumps({'format':'TQG-038','auteur':'Test','source':'Recette','images':[{'motId':37,'fichier':'test.png','alt':'Test'}]}))
 z.writestr('test.png',b'CRC')
