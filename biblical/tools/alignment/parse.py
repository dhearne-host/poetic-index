from lxml import etree
import re, json, collections
t = etree.parse('lxx/eng-lxx2012_usfx.xml')
books = {b.get('id'):b for b in t.getroot().findall('book')}
def clean(el):
    # text of verse container segments between <v> markers; returns dict (c,v)->{text,notes}
    pass
def extract(bid):
    b = books[bid]
    out = collections.OrderedDict(); cur_c=None; cur=None
    heads = collections.OrderedDict()
    def walk(node):
        nonlocal cur_c, cur
        tag=node.tag
        if tag=='c': cur_c=int(node.get('id')); cur=None; return 'skip_tail_ok'
        if tag=='v':
            m=re.match(r'(\d+)(?:-(\d+))?',node.get('id'))
            cur=(cur_c,int(m.group(1)))
            out.setdefault(cur,{'t':'','n':[]})
            if m.group(2): out[cur]['e']=int(m.group(2))
            return
        if tag=='ve': cur=None; return
        if tag in ('x','vp'): return 'notail'
        if tag=='f':
            if cur: out[cur]['n'].append(''.join(node.xpath('.//ft//text()')).strip())
            return 'notail'
        if tag in ('d',) and cur_c is not None and cur is None:
            heads[cur_c]=''.join(node.itertext()).strip(); return 'notail'
    # iterative with manual recursion handling text/tail
    def rec(node):
        nonlocal cur
        r = walk(node)
        if tag_is_container(node) is False: pass
        if r is None:
            if node.text and cur: out[cur]['t']+=node.text
            for ch in node: rec(ch)
        if node.tail and cur and node.tag not in ('c',): 
            out[cur]['t']+=node.tail
    def tag_is_container(n): return True
    for ch in b: rec(ch)
    for k,v in out.items():
        v['t']=re.sub(r'\s+',' ',v['t']).strip()
    return out, heads
if __name__=='__main__':
    import pythonbible as pb
    o,h=extract('PSA'); print(len(o), o[(3,2)], h.get(3))
