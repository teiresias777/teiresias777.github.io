/* Stretch Pro 1.01 · build 20261223.1205 · by Lambros Kazan
   Piano makes, common models, and serial-number → year tables.
   Serial tables are added only from tables the maker itself publishes. */
window.STRETCH_PIANOS={
makes:['Yamaha','Kawai','Steinway & Sons','Bösendorfer','C. Bechstein','W. Hoffmann','Blüthner','Haessler','Grotrian-Steinweg','Steingraeber & Söhne','Schimmel','Seiler','Petrof','Rösler','Weinbach','Fazioli','August Förster','Sauter','Feurich','Ibach','Zimmermann','Rönisch','Irmler','Wilh. Steinberg','Pleyel','Érard','Gaveau','Broadwood','Chappell','Challen','Kemble','Welmar','Bentley','Knight','Baldwin','Mason & Hamlin','Knabe','Chickering','Sohmer','Kimball','Wurlitzer','Boston','Essex','Young Chang','Samick','Hyundai','Pearl River','Ritmüller','Kayserburg','Hailun','Estonia','Belarus','Red October (Krasny Oktyabr)','Lirika','Akkord','Ukraina','Weber','Atlas','Apollo','Diapason','Eavestaff','Rippen','Brodmann','Perzina','Bösendorfer (Wiener)','Ackermann & Lazar','Adam Schaaf','Aeolian','Alexander Herrmann','Amadeus','Anton Kühn','Arnold Fibiger','Astin-Weight','Bachmann','Baldur','Bechstein (Hoffmann)','Becker','Bernhard Steiner','Bieber','Blüthner Haessler','Bohemia','Bord','Bremen','Brinsmead','Burger & Jacobi','Cable','Cavendish','Clavier','Cramer','Danemann','Dietmann','Doerr','Dörner','Ehrbar','Elysian','Euterpe','Everett','Falcone','Fischer','Förster (Georgsdorf)','Frank & Söhne','Fritz Kuhla','Gebr. Zimmermann','Geyer','Gors & Kallmann','Grand Piano Co.','Hamilton','Hardman Peck','Heintzman','Hellas','Herrburger','Heyl','Hupfeld','Iwan Jacobi','J. Becker','J. Strauss','Kaps','Kawai (Shigeru)','Kirchhoff','Kohler & Campbell','Kranich & Bach','Krakauer','Lester','Lindner','Lipp','Mand','Manthey','May Berlin','Mendelssohn','Möhrle','Monington & Weston','Neupert','Niendorf','Nordiska','Opus','Otto Bach','Pfeiffer','Philipps','Pianova','Polygon','Rachals','Rameau','Reid-Sohn','Riga','Rogers','Rosenkranz','Sängerbund','Schiedmayer','Schiedmayer & Soehne','Schulze Pollmann','Schumann','Scholze','Shigeru Kawai','Sielaff','Sohmer & Co.','Squire','Steck','Steinmayer','Story & Clark','Strauss','Tokai','Toyo','Uebel & Lechleiter','Victor','Vogel','Weber (Young Chang)','Wendl & Lung','Weltmann','Wertheim','Westbrook','Wieler','Wirth','Yamaha (Kemble)','Zeitter & Winkelmann','Zender'],
models:{
'Yamaha':['U1','U2','U3','UX','UX1','UX3','UX5','YUS1','YUS3','YUS5','SU7','SU118','b1','b2','b3','P116','P121','P22','T118','T121','M1J','MX100','YM5','C108','C110','C113','GB1K','G1','G2','G3','G5','G7','C1','C1X','C2','C2X','C3','C3X','C5','C5X','C6','C6X','C7','C7X','CF4','CF6','CFX','CFIIIS','S3X','S5X','S6X','DC Disklavier'],
'Kawai':['K-15','K-200','K-300','K-400','K-500','K-600','K-800','K-8','K-48','K-60','BL-12','BL-31','BL-51','BL-61','BL-71','KS-1F','KS-2F','KS-3F','KS-5F','US-50','US-60','ND-21','GE-1','GE-30','GL-10','GL-20','GL-30','GL-40','GL-50','GL-70','GM-10','GX-1','GX-2','GX-3','GX-5','GX-6','GX-7','RX-1','RX-2','RX-3','RX-5','RX-6','RX-7','KG-1','KG-2','KG-3','KG-5','KG-6','KG-7','SK-2','SK-3','SK-5','SK-6','SK-7','SK-EX','EX'],
'Steinway & Sons':['K-132','V-125','Z-114','K-52','1098','S-155','M-170','O-180','L','A-188','B-211','C-227','D-274','Spirio'],
'Bösendorfer':['120','130','155','170VC','185VC','200','214VC','225','280VC','Imperial 290'],
'C. Bechstein':['Millennium 116K','Academy A114','Academy A124','Concert 8','Classic 118','Classic 124','A 160','A 175','A 190','A 208','A 228','B 212','C 234','D 282','M/P 192','L 167'],
'Blüthner':['Model A','Model B','Model C','Model D','Model S','Model 1','Model 2','Model 4','Model 6','Model 10','Model 11'],
'Grotrian-Steinweg':['Friedrich Grotrian','Carat','Cristal','Canto','Concertino','Classic','Chambre','Charis','Cabinet','Concert','Concert Royal'],
'Schimmel':['C 116','C 120','C 126','K 122','K 125','K 132','F 116','F 121','F 123','F 126','C 169','C 189','C 213','K 169','K 195','K 213','K 230','K 256','K 280','Konzert'],
'Seiler':['114','116','118','122','126','131','132','168','186','206','208','242','278'],
'Petrof':['P 118','P 122','P 125','P 127','P 131','P 135','P 159','P 173','P 194','P 210','P 237','P 284','Bora','Breeze','Storm','Monsoon'],
'Fazioli':['F156','F183','F212','F228','F278','F308'],
'August Förster':['116','125','134','170','190','215','275'],
'Sauter':['Carus 112','Vista 112','Cosmo 116','Peter 122','Masterclass 130','Delta 185','Alpha 160','Omega 220','275'],
'Feurich':['115','118','122','123','133','162','179','218'],
'Boston':['UP-118','UP-126','UP-132','GP-156','GP-163','GP-178','GP-193','GP-215'],
'Essex':['EUP-108','EUP-111','EUP-116','EUP-123','EGP-155','EGP-161','EGP-173','EGP-183'],
'Mason & Hamlin':['Model 50','Model A','Model AA','Model B','Model BB','Model CC'],
'W. Hoffmann':['Tradition T 122','Tradition T 128','Vision V 112','Vision V 120','Professional P 114','Professional P 126','T 161','T 177','T 186','V 158','V 175','P 188','P 206'],
'Steingraeber & Söhne':['122','130','138','A-170','B-192','C-212','D-232','E-272'],
'Zimmermann':['Z 2','Z 3','Z 5','Z 175','Z 185'],
'Rönisch':['118','125','132','175','186','210'],
'Irmler':['P 112','P 116','P 118','P 122','P 125','F 160','F 175','F 186'],
'Schulze Pollmann':['SP 116','SP 118','SP 122','SP 126','SP 135','190/GK','197/G5'],
'Young Chang':['U-109','U-116','U-121','U-131','Y-121','Y-131','G-150','G-157','G-175','G-185','G-208'],
'Samick':['JS-115','JS-118','JS-121','JS-131','JS-132','JS-143','SIG-48','SIG-50','SIG-54','SIG-57','SIG-61'],
'Pearl River':['UP-108','UP-115','UP-118','UP-125','UP-130','GP-150','GP-160','GP-170','GP-188'],
'Ritmüller':['UP-110','UP-118','UP-121','UP-126','UP-132','GH-148','GH-160','GH-170','GH-188'],
'Hailun':['HU1-P','HU5-P','HU7-P','HG151','HG161','HG178','HG198'],
'Kayserburg':['KA121','KA126','KA132','KA160','KA180','KA212'],
'Estonia':['L168','L190','L210','L225','L274'],
'Shigeru Kawai':['SK-2','SK-3','SK-5','SK-6','SK-7','SK-EX'],
'Ibach':['F-S','F-II','F-III','F-IV'],
'Baldwin':['Hamilton','Acrosonic','Model L','Model M','Model R','Model SD-10','BP-152','BP-178','BP-190','BP-211'],
'Kimball':['Console','Studio','Viennese Edition'],
'Wurlitzer':['Spinet','Console','Studio','Butterfly'],
'Red October (Krasny Oktyabr)':['Красный Октябрь'],
'Belarus':['Беларусь'],
'Lirika':['Лирика'],
'Akkord':['Аккорд'],
'Pleyel':['P 118','P 124','P 131','P 170','P 190','P 280']
},
/* serial → year: [[year, first serial of that year], …], ascending */
serial:{
 /* Yamaha, pianos made in Japan (Hamamatsu/Kakegawa), no letter prefix.
    Source: Yamaha Corporation, kakegawa_serial_history2025.pdf (jp.yamaha.com), first serial of each year. */
 'Yamaha':[[1926,10000],[1934,20000],[1938,30000],[1947,40000],[1952,50000],[1954,60000],[1956,70000],[1957,80000],[1958,90000],[1959,100000],[1960,120000],[1961,150000],[1962,180000],[1963,230000],[1964,300000],[1965,370000],[1966,460000],[1967,570000],[1968,700000],[1969,820000],[1970,980000],[1971,1150000],[1972,1340000],[1973,1540000],[1974,1740000],[1975,1950000],[1976,2150000],[1977,2360000],[1978,2570000],[1979,2800000],[1980,3030000],[1981,3260000],[1982,3480000],[1983,3680000],[1984,3890000],[1985,4040000],[1986,4210000],[1987,4360000],[1988,4560000],[1989,4680000],[1990,4820000],[1991,4960000],[1992,5080000],[1993,5190000],[1994,5300000],[1995,5390000],[1996,5460000],[1997,5520000],[1998,5590000],[1999,5810000],[2000,5860000],[2001,5920000],[2002,5970000],[2003,6020000],[2004,6060000],[2005,6100000],[2006,6150000],[2007,6180000],[2008,6220000],[2009,6250000],[2010,6280000],[2011,6310000],[2012,6340000],[2013,6360000],[2014,6380000],[2015,6400000],[2016,6420000],[2017,6440000],[2018,6460000],[2019,6480000],[2020,6500000],[2021,6520000],[2022,6540000],[2023,6560000],[2024,6580000],[2025,6600000]]
},
serialNote:{'Yamaha':'Yamaha table, pianos made in Japan (serial without a letter). Approximate, ±1 year.'}
};
window.STRETCH_PIANOS.yearOf=function(make,serial){
  const t=this.serial[make];if(!t||!serial)return null;
  const s=String(serial).trim();if(!/^\d{4,8}$/.test(s))return null; // letter prefix = other factory, no table
  const n=+s;if(n<t[0][1])return null;let y=null;for(const [yr,first] of t){if(n>=first)y=yr;else break}
  const last=t[t.length-1];if(y===last[0]&&n>last[1]+40000)return null;return y};
