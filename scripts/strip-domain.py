"""Remove referências ao domínio provisório (SEU-DOMINIO) do index.html de produção."""
import re
import sys

f = sys.argv[1]
s = open(f, encoding='utf-8').read()
s = re.sub(r'\s*<link rel="canonical"[^>]*SEU-DOMINIO[^>]*>', '', s)
s = re.sub(r'\s*<meta property="og:url"[^>]*SEU-DOMINIO[^>]*>', '', s)
s = s.replace('https://www.SEU-DOMINIO.com.br/images/og-felipe-andrade.jpg', '/images/og-felipe-andrade.jpg')
s = re.sub(r'\s*"url": "https://www\.SEU-DOMINIO\.com\.br/",', '', s)
assert 'SEU-DOMINIO' not in s
open(f, 'w', encoding='utf-8').write(s)
