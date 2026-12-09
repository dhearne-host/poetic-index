import re, json, math, collections, sys
from parse import extract, books
APP='app/unified-poetic-index/'
def load_store(fn, name):
    s=open(APP+fn,encoding='utf-8').read()
    i=s.index('window.BIBLE_VERSIONS.'+name+' =')
    j=s.index('{',i); k=s.rindex('};')
    return json.loads(s[j:k+1])
KJV=load_store('bible-kjv.js','kjv')
BK={'GEN':'Genesis','EXO':'Exodus','LEV':'Leviticus','NUM':'Numbers','DEU':'Deuteronomy','JOS':'Joshua','JDG':'Judges','RUT':'Ruth','1SA':'1 Samuel','2SA':'2 Samuel','1KI':'1 Kings','2KI':'2 Kings','1CH':'1 Chronicles','2CH':'2 Chronicles','EZR':'Ezra','NEH':'Nehemiah','EST':'Esther','JOB':'Job','PSA':'Psalm','PRO':'Proverbs','ECC':'Ecclesiastes','SNG':'Song of Songs','ISA':'Isaiah','JER':'Jeremiah','LAM':'Lamentations','EZK':'Ezekiel','DAN':'Daniel','HOS':'Hosea','JOL':'Joel','AMO':'Amos','OBA':'Obadiah','JON':'Jonah','MIC':'Micah','NAM':'Nahum','HAB':'Habakkuk','ZEP':'Zephaniah','HAG':'Haggai','ZEC':'Zechariah','MAL':'Malachi'}
if __name__=='__main__':
    print(len(KJV)); 
    ks=[k for k in KJV if k.startswith('Psalm')][:3]; print(ks)
    print([k for k in KJV if k.startswith('Song')][:2], [k for k in KJV if 'Nehem' in k][:1])
    o,h=extract('NEH'); print('NEH lxx',len(o))
    print([b for b in books])
