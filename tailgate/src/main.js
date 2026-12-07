// Tailgate: college football on the BUSY Bar. One game at a time as a score strip of 72 x 16: your team's game first,
// and alone while it is being played; when it is not on, the games of the AP Top 25 take turns. All of Division I,
// FBS and FCS: 265 schools. The numbers come straight from ESPN's public scoreboard over the bar's Wi-Fi.
//
// This file is generated from the author's working sources (one file, so that the bar has one script to read):
//   D        generated data: team colours, ESPN's number of each school, sizes of the pictures, widths of the bar's
//            letters, lengths of the animations
//   part 1   the bar: its API, its clock, its controls, drawing, how one picture gives way to the next, the loop
//            that asks the internet and what it does when nothing answers
//   part 2   the score strip: the week's games read one small request at a time, one game as a strip, the
//            carousel, the controls, the big-play signs
//   part 3   the settings, and the start
// No school's artwork: a team is a football helmet of our own drawing in its colours, over its letters.

// Generated data. Not edited by hand.
const D = {
  "app": "io.github.windagh.tailgate",
  "name": "Tailgate",
  "bold": {" ":4,"'":1,"+":6,"-":3,".":2,"0":6,"1":6,"2":6,"3":6,"4":6,"5":6,"6":6,"7":6,"8":6,"9":6,"A":6,"B":6,"C":6,"D":6,"E":5,"F":5,"G":6,"H":6,"I":4,"J":5,"K":6,"L":5,"M":9,"N":7,"O":6,"P":6,"Q":6,"R":6,"S":6,"T":6,"U":6,"V":7,"W":10,"X":6,"Y":6,"Z":6},
  "card": 300,
  "cd": {"r":[[62,127,99,99,99,99,99,99,99,127,62],[6,14,30,6,6,6,6,6,6,31,31],[62,127,99,3,7,30,56,112,96,127,127],[62,127,99,3,30,30,3,3,99,127,62],[6,14,30,54,102,102,127,127,6,6,6],[127,127,96,96,126,127,3,3,99,127,62],[62,127,99,96,126,127,99,99,99,127,62],[127,127,3,6,6,12,12,24,24,24,24],[62,127,99,99,62,127,99,99,99,127,62],[62,127,99,99,99,127,63,3,99,127,62]],"t":["#FFF4DE","#FEF1D6","#FEECCB","#FDE6BF","#FCDFB0","#FBD8A1","#F9D191","#F8C980","#F7C16E","#F5B95B","#F4B048"],"w":[7,5,7,7,7,7,7,7,7,7]},
  "gilt": {"ALST":["#E5BE5B","#BC9148","#936936"],"COLO":["#E9C76A","#BF9A54","#957040"],"ELON":["#DEBA5A","#B68F47","#8E6735"],"GT":["#DDBE62","#B5934E","#8D6B3B"],"PUR":["#E9C770","#BF9A59","#957144"],"UCF":["#E0BA4B","#B88D3A","#8F652B"],"VAN":["#E9C365","#BF9650","#956D3C"],"WAKE":["#E9C770","#BF9A59","#957144"],"WOF":["#D8B558","#B18B46","#8A6534"]},
  "halftime": 20,
  "ink": {"AAMU":"#FFFFFF","ACU":"#CBCDCD","AF":"#FFFFFF","AKR":"#C5B783","ALA":"#FFFFFF","ALCN":"#CA47E1","ALST":"#FFFFFF","APP":"#E1C247","APSU":"#C8CDD2","ARIZ":"#E1476D","ARK":"#FFFFFF","ARMY":"#D3BC8D","ARST":"#E14765","ASU":"#E1B847","AUB":"#E17847","BALL":"#FFFFFF","BAY":"#E1B147","BC":"#D55366","BCU":"#E1B247","BGSU":"#E17847","BOIS":"#E17247","BRWN":"#E14760","BRY":"#BFA069","BTLR":"#47B7E1","BUCK":"#E18947","BUF":"#4792E1","BYU":"#FFFFFF","CAL":"#FFC72C","CAM":"#E18847","CARK":"#C9CCCF","CCSU":"#477CE0","CCU":"#47DEE1","CHSO":"#DED090","CHST":"#47E1B8","CIN":"#FFFFFF","CIT":"#7BADD3","CLEM":"#E18747","CLT":"#FFFFFF","CMU":"#FFC82E","COLG":"#FFFFFF","COLO":"#CFB87C","COLU":"#9BCBEB","CONN":"#FFFFFF","COR":"#FFFFFF","CP":"#FFFFFF","CSU":"#C8C372","DART":"#47E1A2","DAV":"#E14747","DAY":"#FFFFFF","DEL":"#E1C647","DRKE":"#479FE1","DSU":"#E14751","DUKE":"#FFFFFF","DUQ":"#FFFFFF","ECU":"#FDC82F","EIU":"#479FE1","EKU":"#FFFFFF","ELON":"#BEA66A","EMU":"#FFFFFF","ETAM":"#FFC72C","ETSU":"#FFC72C","EWU":"#FFFFFF","FAMU":"#47E18E","FAU":"#FFFFFF","FIU":"#D5A853","FLA":"#E16747","FOR":"#FFFFFF","FRES":"#FFFFFF","FSU":"#C3657B","FUR":"#955FC9","GASO":"#FFFFFF","GAST":"#FFFFFF","GRAM":"#E1C447","GT":"#FFFFFF","GTWN":"#574FD9","GWEB":"#DD4B5A","HAMP":"#47A3E1","HARV":"#FFFFFF","HAW":"#47E1A8","HC":"#FFFFFF","HCU":"#4799E1","HOU":"#FFFFFF","HOW":"#E1475D","IDHO":"#E1B947","IDST":"#E18847","ILL":"#E17E47","ILST":"#E14758","INST":"#47ADE1","IOWA":"#E1C447","ISU":"#F1BE48","IU":"#FFFFFF","JKST":"#FFFFFF","JMU":"#CBB677","JXST":"#FFFFFF","KENN":"#FDBB30","KENT":"#E1B747","KSU":"#E2E3E4","KU":"#478AE1","LAF":"#AB9B7D","LAM":"#E14758","LEH":"#B79F71","LIB":"#DF494E","LIN":"#B8A770","LIU":"#69B3E7","LOU":"#FFFFFF","LSU":"#E1C147","LT":"#D4545B","M-OH":"#FFFFFF","MASS":"#FFFFFF","MCN":"#4798E1","MD":"#FFFFFF","ME":"#6CACE4","MEM":"#CCCCCC","MER":"#FF7F29","MERC":"#C8CDD2","MIA":"#E18347","MICH":"#E1C147","MINN":"#FFCC33","MISS":"#E14758","MIZ":"#E1B447","MONM":"#C8CDD2","MONT":"#CCCCCC","MORE":"#E1C847","MORG":"#4798E1","MOST":"#FFFFFF","MRMK":"#E1B247","MRSH":"#47E17F","MRST":"#E14760","MSST":"#FFFFFF","MSU":"#FFFFFF","MTST":"#C19C67","MTSU":"#4794E1","MUR":"#E1B747","MVSU":"#D94F55","NAU":"#E1C647","NAVY":"#B5A67C","NCAT":"#E1B047","NCCU":"#FFFFFF","NCSU":"#FFFFFF","ND":"#E1BB47","NDSU":"#47E1B4","NEB":"#E1475C","NEV":"#C9CDCF","NHVN":"#FFFFFF","NICH":"#E14761","NIU":"#E14760","NMSU":"#FFFFFF","NORF":"#E1B247","NU":"#FFFFFF","NWST":"#7A5DCB","ODU":"#FFFFFF","OHIO":"#FFFFFF","OKST":"#E17F47","ORE":"#D9D9D9","ORST":"#E17447","OSU":"#C8CBD0","OU":"#FFFFFF","PENN":"#FFFFFF","PITT":"#E1B147","PRES":"#4781E0","PRIN":"#E18147","PRST":"#EBEBEB","PSU":"#FFFFFF","PUR":"#CEB888","PV":"#955FC9","RICE":"#FFFFFF","RICH":"#E14752","RMU":"#DE4959","RUTG":"#FFFFFF","SAC":"#CDB97D","SAM":"#FFFFFF","SC":"#E14754","SCST":"#4787E1","SDAK":"#E1476E","SDST":"#E1C547","SDSU":"#E1475E","SELA":"#64C482","SEMO":"#E14760","SFA":"#FFFFFF","SHSU":"#FFFFFF","SHU":"#E1476E","SIU":"#FFFFFF","SJSU":"#E1B147","SMU":"#5E75CA","SOU":"#58B6E7","STAN":"#FFFFFF","STBK":"#C8CDD2","STET":"#47E1B4","STMN":"#FFFFFF","STO":"#C8CDD2","SUU":"#E1474C","SYR":"#E16247","TA&M":"#FFFFFF","TAR":"#FFFFFF","TCU":"#FFFFFF","TEM":"#FFFFFF","TENN":"#E19547","TEX":"#E18D47","TLSA":"#D0B787","TNST":"#FFFFFF","TNTC":"#FFFFFF","TOL":"#FFFFFF","TOW":"#FFC229","TROY":"#FFFFFF","TTU":"#FFFFFF","TULN":"#47E1B1","TXSO":"#C9CDCF","TXST":"#B59B73","UAB":"#5BCD88","UALB":"#C9CDCF","UAPB":"#E1B947","UCD":"#CBCCCD","UCF":"#B8A670","UCLA":"#5185D7","UGA":"#FFFFFF","UIW":"#E14760","UK":"#FFFFFF","UL":"#FFFFFF","ULM":"#E1B447","UNA":"#FFFFFF","UNC":"#FFFFFF","UNCO":"#FFFFFF","UND":"#CCCDCB","UNH":"#4795E1","UNI":"#E1C247","UNLV":"#CDCBCB","UNM":"#CACCCE","UNT":"#FFFFFF","URI":"#5AB3E8","USA":"#477DE1","USC":"#FFC72C","USD":"#75BEE9","USF":"#47E1B1","USM":"#FFC72C","USU":"#FFFFFF","UTAH":"#FFFFFF","UTC":"#E1B647","UTEP":"#FFFFFF","UTM":"#FFFFFF","UTSA":"#E17147","UTU":"#FFFFFF","UVA":"#E16747","UWF":"#4797E1","VAL":"#E19F47","VAN":"#FFFFFF","VILL":"#47BBE1","VMI":"#E1475F","VT":"#E16747","W&M":"#FFFFFF","WAG":"#C9CDCF","WAKE":"#CEB888","WASH":"#8460C7","WCU":"#FFFFFF","WEB":"#FFFFFF","WGA":"#E1474C","WIS":"#FFFFFF","WIU":"#E1BF47","WKU":"#FFFFFF","WMU":"#CB895D","WOF":"#F0F0F0","WSU":"#FFFFFF","WVU":"#E1B747","WYO":"#E1B747","YALE":"#FFFFFF","YSU":"#E1475D"},
  "league": "college-football",
  "logo": {"AAMU":[15,14,0,-1],"ACU":[14,14,0,0],"AF":[14,9,0,0],"AKR":[14,14,0,0],"ALA":[14,14,0,0],"ALCN":[14,14,0,0],"ALST":[14,14,0,0],"APP":[14,14,0,0],"APSU":[15,14,0,-1],"ARIZ":[14,13,0,0],"ARK":[14,14,0,0],"ARMY":[15,14,0,-1],"ARST":[14,14,0,0],"ASU":[14,14,0,0],"AUB":[14,14,0,0],"BALL":[14,14,0,0],"BAY":[14,13,0,0],"BC":[14,9,0,0],"BCU":[14,14,0,0],"BGSU":[15,14,0,-1],"BOIS":[14,13,0,0],"BRWN":[15,14,0,-1],"BRY":[14,13,0,0],"BTLR":[14,14,0,0],"BUCK":[15,14,0,-1],"BUF":[14,14,0,0],"BYU":[14,13,0,0],"CAL":[14,14,0,0],"CAM":[14,14,0,0],"CARK":[15,14,0,-1],"CCSU":[15,14,0,-1],"CCU":[14,14,0,0],"CHSO":[15,14,0,-1],"CHST":[14,14,0,0],"CIN":[14,13,0,0],"CIT":[14,12,0,0],"CLEM":[14,14,0,0],"CLT":[14,13,0,0],"CMU":[14,14,0,0],"COLG":[14,14,0,0],"COLO":[14,14,0,0],"COLU":[14,14,0,0],"CONN":[15,14,0,-1],"COR":[14,14,0,0],"CP":[14,9,0,0],"CSU":[14,14,0,0],"DART":[14,14,0,0],"DAV":[14,14,0,0],"DAY":[14,13,0,0],"DEL":[14,14,0,0],"DRKE":[15,14,0,-1],"DSU":[14,14,0,0],"DUKE":[15,14,0,-1],"DUQ":[14,14,0,0],"ECU":[14,14,0,0],"EIU":[14,13,0,0],"EKU":[14,14,0,0],"ELON":[14,14,0,0],"EMU":[14,14,0,0],"ETAM":[14,14,0,0],"ETSU":[14,14,0,0],"EWU":[14,14,0,0],"FAMU":[14,14,0,0],"FAU":[14,14,0,0],"FIU":[14,13,0,0],"FLA":[14,14,0,0],"FOR":[14,14,0,0],"FRES":[14,14,0,0],"FSU":[14,14,0,0],"FUR":[14,14,0,0],"GASO":[15,14,0,-1],"GAST":[14,14,0,0],"GRAM":[15,14,0,-1],"GT":[14,8,0,0],"GTWN":[14,14,0,0],"GWEB":[15,14,0,-1],"HAMP":[15,14,0,-1],"HARV":[15,14,0,-1],"HAW":[14,14,0,0],"HC":[14,9,0,0],"HCU":[14,14,0,0],"HOU":[14,14,0,0],"HOW":[14,14,0,0],"IDHO":[14,13,0,0],"IDST":[14,14,0,0],"ILL":[14,13,0,0],"ILST":[14,14,0,0],"INST":[14,14,0,0],"IOWA":[14,13,0,0],"ISU":[14,13,0,0],"IU":[14,8,0,0],"JKST":[14,14,0,0],"JMU":[14,14,0,0],"JXST":[14,14,0,0],"KENN":[15,14,0,-1],"KENT":[14,14,0,0],"KSU":[14,14,0,0],"KU":[14,9,0,0],"LAF":[14,14,0,0],"LAM":[14,14,0,0],"LEH":[14,14,0,0],"LIB":[14,13,0,0],"LIN":[14,13,0,0],"LIU":[14,13,0,0],"LOU":[14,14,0,0],"LSU":[14,14,0,0],"LT":[14,8,0,0],"M-OH":[14,14,0,0],"MASS":[15,14,0,-1],"MCN":[14,14,0,0],"MD":[14,10,0,0],"ME":[14,10,0,0],"MEM":[14,14,0,0],"MER":[14,14,0,0],"MERC":[15,14,0,-1],"MIA":[14,14,0,0],"MICH":[14,13,0,0],"MINN":[14,13,0,0],"MISS":[14,13,0,0],"MIZ":[14,14,0,0],"MONM":[15,14,0,-1],"MONT":[14,14,0,0],"MORE":[15,14,0,-1],"MORG":[15,14,0,-1],"MOST":[14,14,0,0],"MRMK":[15,14,0,-1],"MRSH":[15,14,0,-1],"MRST":[14,14,0,0],"MSST":[14,14,0,0],"MSU":[14,14,0,0],"MTST":[14,14,0,0],"MTSU":[14,14,0,0],"MUR":[14,14,0,0],"MVSU":[15,14,0,-1],"NAU":[14,14,0,0],"NAVY":[15,14,0,-1],"NCAT":[14,14,0,0],"NCCU":[15,14,0,-1],"NCSU":[15,14,0,-1],"ND":[14,9,0,0],"NDSU":[15,14,0,-1],"NEB":[14,14,0,0],"NEV":[14,14,0,0],"NHVN":[15,14,0,-1],"NICH":[14,13,0,0],"NIU":[14,13,0,0],"NMSU":[15,14,0,-1],"NORF":[15,14,0,-1],"NU":[14,9,0,0],"NWST":[14,14,0,0],"ODU":[14,14,0,0],"OHIO":[14,13,0,0],"OKST":[14,14,0,0],"ORE":[14,14,0,0],"ORST":[14,14,0,0],"OSU":[14,14,0,0],"OU":[14,9,0,0],"PENN":[15,14,0,-1],"PITT":[14,14,0,0],"PRES":[15,14,0,-1],"PRIN":[14,13,0,0],"PRST":[14,14,0,0],"PSU":[14,14,0,0],"PUR":[14,14,0,0],"PV":[14,10,0,0],"RICE":[14,13,0,0],"RICH":[14,13,0,0],"RMU":[14,14,0,0],"RUTG":[14,14,0,0],"SAC":[14,14,0,0],"SAM":[14,14,0,0],"SC":[14,9,0,0],"SCST":[14,14,0,0],"SDAK":[15,14,0,-1],"SDST":[14,14,0,0],"SDSU":[15,14,0,-1],"SELA":[14,14,0,0],"SEMO":[15,14,0,-1],"SFA":[14,14,0,0],"SHSU":[15,14,0,-1],"SHU":[14,14,0,0],"SIU":[14,13,0,0],"SJSU":[15,14,0,-1],"SMU":[14,14,0,0],"SOU":[14,14,0,0],"STAN":[14,14,0,0],"STBK":[14,14,0,0],"STET":[14,14,0,0],"STMN":[14,14,0,0],"STO":[14,13,0,0],"SUU":[14,14,0,0],"SYR":[14,13,0,0],"TA&M":[14,14,0,0],"TAR":[14,13,0,0],"TCU":[14,13,0,0],"TEM":[14,14,0,0],"TENN":[14,14,0,0],"TEX":[14,13,0,0],"TLSA":[14,14,0,0],"TNST":[14,14,0,0],"TNTC":[14,14,0,0],"TOL":[14,13,0,0],"TOW":[14,14,0,0],"TROY":[14,14,0,0],"TTU":[14,12,0,0],"TULN":[14,14,0,0],"TXSO":[14,14,0,0],"TXST":[14,14,0,0],"UAB":[14,14,0,0],"UALB":[14,14,0,0],"UAPB":[15,14,0,-1],"UCD":[14,14,0,0],"UCF":[14,14,0,0],"UCLA":[14,14,0,0],"UGA":[14,14,0,0],"UIW":[14,14,0,0],"UK":[14,9,0,0],"UL":[14,9,0,0],"ULM":[14,14,0,0],"UNA":[14,14,0,0],"UNC":[14,14,0,0],"UNCO":[15,14,0,-1],"UND":[14,14,0,0],"UNH":[14,14,0,0],"UNI":[14,13,0,0],"UNLV":[14,14,0,0],"UNM":[14,14,0,0],"UNT":[14,13,0,0],"URI":[14,13,0,0],"USA":[14,14,0,0],"USC":[14,14,0,0],"USD":[14,14,0,0],"USF":[14,14,0,0],"USM":[14,14,0,0],"USU":[14,14,0,0],"UTAH":[14,14,0,0],"UTC":[14,13,0,0],"UTEP":[14,14,0,0],"UTM":[14,14,0,0],"UTSA":[14,14,0,0],"UTU":[14,13,0,0],"UVA":[14,14,0,0],"UWF":[14,14,0,0],"VAL":[14,14,0,0],"VAN":[14,14,0,0],"VILL":[14,13,0,0],"VMI":[14,14,0,0],"VT":[14,9,0,0],"W&M":[14,11,0,0],"WAG":[14,14,0,0],"WAKE":[15,14,0,-1],"WASH":[15,14,0,-1],"WCU":[14,14,0,0],"WEB":[14,14,0,0],"WGA":[14,14,0,0],"WIS":[14,14,0,0],"WIU":[14,14,0,0],"WKU":[14,14,0,0],"WMU":[14,14,0,0],"WOF":[14,14,0,0],"WSU":[14,14,0,0],"WVU":[14,14,0,0],"WYO":[14,14,0,0],"XXX":[14,13],"YALE":[14,14,0,0],"YSU":[14,13,0,0]},
  "nameW": 46,
  "normal": {"0":5,"1":5,"2":5,"3":5,"4":5,"5":5,"6":5,"7":5,"8":5,"9":5},
  "pd": {"r":[[62,127,99,99,99,99,99,99,127,62],[6,14,14,6,6,6,6,6,15,15],[62,127,99,7,14,28,56,112,127,127],[62,127,99,3,14,15,3,99,127,62],[6,14,30,54,102,127,127,6,6,6],[127,127,96,96,126,127,3,3,127,126],[62,127,96,96,126,127,99,99,127,62],[127,127,3,6,14,12,24,24,24,24],[62,127,99,99,62,127,99,99,127,62],[62,127,99,99,127,63,3,3,127,62]],"t":["#FFFFFF","#FFFDFA","#FFFAF4","#FFF7ED","#FFF4E5","#FFF1DD","#FFEDD5","#FFEACC","#FFE6C3","#FFE2BA"],"w":[7,4,7,7,7,7,7,7,7,7]},
  "plate": {"AAMU":"#790000","ACU":"#592D82","AF":"#003594","AKR":"#062C60","ALA":"#9E1B32","ALCN":"#570066","ALST":"#15110A","APP":"#3D3D3D","APSU":"#C8102E","ARIZ":"#CC0033","ARK":"#9D2235","ARMY":"#3D3D3D","ARST":"#CC092F","ASU":"#8C1D40","AUB":"#003066","BALL":"#BA0C2F","BAY":"#174F3A","BC":"#8C2232","BCU":"#7B1831","BGSU":"#B11F00","BOIS":"#0033A0","BRWN":"#5A290C","BRY":"#3D3D3D","BTLR":"#0D1361","BUCK":"#00316E","BUF":"#005BBB","BYU":"#0047BA","CAL":"#062C60","CAM":"#3D3D3D","CARK":"#616264","CCSU":"#1B49A2","CCU":"#006F71","CHSO":"#2E3192","CHST":"#60626A","CIN":"#3D3D3D","CIT":"#537094","CLEM":"#AB2F00","CLT":"#006644","CMU":"#660034","COLG":"#821019","COLO":"#15110A","COLU":"#536799","CONN":"#102F56","COR":"#B31B1B","CP":"#1E4D2B","CSU":"#00662F","DART":"#006638","DAV":"#3D3D3D","DAY":"#CE1141","DEL":"#00539F","DRKE":"#005596","DSU":"#486A9F","DUKE":"#00539B","DUQ":"#002F66","ECU":"#592A8A","EIU":"#3D3D3D","EKU":"#861F41","ELON":"#15110A","EMU":"#006938","ETAM":"#3D3D3D","ETSU":"#002F66","EWU":"#A10022","FAMU":"#AA3C10","FAU":"#003366","FIU":"#0D2C59","FLA":"#0021A5","FOR":"#830032","FRES":"#DB0032","FSU":"#782F40","FUR":"#582C83","GASO":"#062C60","GAST":"#0039A6","GRAM":"#A64600","GT":"#15110A","GTWN":"#161254","GWEB":"#C12535","HAMP":"#0067AC","HARV":"#A51C30","HAW":"#006640","HC":"#582C83","HCU":"#00539C","HOU":"#C8102E","HOW":"#003C66","IDHO":"#3D3D3D","IDST":"#A74B00","ILL":"#B22700","ILST":"#CE1126","INST":"#00669A","IOWA":"#41393B","ISU":"#C8102E","IU":"#970310","JKST":"#123297","JMU":"#450084","JXST":"#CC0000","KENN":"#B06C1B","KENT":"#002766","KSU":"#360B5B","KU":"#0051BA","LAF":"#790000","LAM":"#3D3D3D","LEH":"#6C2B2A","LIB":"#0C2B5A","LIN":"#3D3D3D","LIU":"#60626A","LOU":"#C9001F","LSU":"#461D76","LT":"#003087","M-OH":"#C41230","MASS":"#881C1C","MCN":"#00529C","MD":"#E03A3E","ME":"#084485","MEM":"#004991","MER":"#B23F16","MERC":"#3D3D3D","MIA":"#AA3812","MICH":"#003466","MINN":"#5E0A2F","MISS":"#486A9F","MIZ":"#A86B1A","MONM":"#07225F","MONT":"#751D4A","MORE":"#094FA3","MORG":"#014786","MOST":"#66000A","MRMK":"#3D3D3D","MRSH":"#007B3E","MRST":"#E53730","MSST":"#5D1725","MSU":"#1B4B3F","MTST":"#002366","MTSU":"#036EB7","MUR":"#002F66","MVSU":"#006631","NAU":"#003976","NAVY":"#002666","NCAT":"#004684","NCCU":"#880023","NCSU":"#CC0000","ND":"#8C5600","NDSU":"#026442","NEB":"#E31937","NEV":"#062C60","NHVN":"#062C60","NICH":"#C41230","NIU":"#C8102E","NMSU":"#7E141B","NORF":"#007A53","NU":"#4E2A84","NWST":"#492F91","ODU":"#003768","OHIO":"#174F3A","OKST":"#B12800","ORE":"#006743","ORST":"#DC4405","OSU":"#BA0C2F","OU":"#990000","PENN":"#082A74","PITT":"#003594","PRES":"#194896","PRIN":"#3D3D3D","PRST":"#00663E","PSU":"#091D5D","PUR":"#15110A","PV":"#582C83","RICE":"#002466","RICH":"#9E0712","RMU":"#002C66","RUTG":"#CC0033","SAC":"#006646","SAM":"#005485","SC":"#73000A","SCST":"#7D1315","SDAK":"#CD1241","SDST":"#0033A0","SDSU":"#A6192E","SELA":"#215732","SEMO":"#C8102E","SFA":"#3F2A85","SHSU":"#AB2C12","SHU":"#A40012","SIU":"#85283D","SJSU":"#0055A2","SMU":"#A80000","SOU":"#004B97","STAN":"#8C1515","STBK":"#990000","STET":"#0B5B44","STMN":"#3D3D3D","STO":"#2F2A7A","SUU":"#C72026","SYR":"#AC3100","TA&M":"#660000","TAR":"#4F2D7F","TCU":"#4D1979","TEM":"#A41E35","TENN":"#B24200","TEX":"#7A3223","TLSA":"#003595","TNST":"#003DA5","TNTC":"#4F2D7F","TOL":"#15397F","TOW":"#B27016","TROY":"#8A2432","TTU":"#DA291C","TULN":"#006747","TXSO":"#860038","TXST":"#531315","UAB":"#1A5632","UALB":"#3D2777","UAPB":"#9C6004","UCD":"#003066","UCF":"#15110A","UCLA":"#174279","UGA":"#BA0C2F","UIW":"#3D3D3D","UK":"#0033A0","UL":"#CE181E","ULM":"#840029","UNA":"#3D3D3D","UNC":"#537094","UNCO":"#13558D","UND":"#006B3E","UNH":"#004990","UNI":"#473282","UNLV":"#CF0A2C","UNM":"#BA0C2F","UNT":"#00642F","URI":"#0D2C59","USA":"#002466","USC":"#9D2235","USD":"#1C5894","USF":"#006747","USM":"#B27419","USU":"#153351","UTAH":"#BE0000","UTC":"#00386B","UTEP":"#B24200","UTM":"#B22F00","UTSA":"#102F56","UTU":"#BA1C21","UVA":"#232D4B","UWF":"#60626A","VAL":"#794500","VAN":"#15110A","VILL":"#002466","VMI":"#AE122A","VT":"#6A2C3E","W&M":"#115740","WAG":"#006652","WAKE":"#15110A","WASH":"#33006F","WCU":"#592C88","WEB":"#4B2683","WGA":"#0033A1","WIS":"#A00000","WIU":"#4E1E8A","WKU":"#C8102E","WMU":"#532E1F","WOF":"#15110A","WSU":"#A60F2D","WVU":"#A36000","WYO":"#492F24","YALE":"#004A81","YSU":"#E51936"},
  "roll": 150,
  "sd": {"r":[[14,27,27,27,27,27,14],[3,7,3,3,3,3,7],[14,27,3,6,12,24,31],[30,3,3,14,3,3,30],[3,7,11,19,31,3,3],[31,24,30,3,3,27,14],[14,24,24,30,27,27,14],[31,3,3,6,6,12,12],[14,27,27,14,27,27,14],[14,27,27,15,3,3,14]],"t":{"d":["#6E6E70","#6D6C6C","#6C6A67","#6B6762","#6A645C","#696156","#685E50"],"g":["#FFECA0","#FDE492","#FADA7F","#F7CE6A","#F3C254","#F0B53C","#ECA824"],"l":["#96783A","#927437","#8C6E33","#85682E","#7F6229","#775B24","#70541E"],"w":["#FFFFFF","#FFFCF7","#FFF7ED","#FFF2E1","#FFEDD5","#FFE8C8","#FFE2BA"]},"w":[5,3,5,5,5,5,5,5,5,5]},
  "shade": {"AAMU":"#33000E","ACU":"#1A1037","AF":"#00063F","AKR":"#000629","ALA":"#430721","ALCN":"#19002B","ALST":"#3A2C0E","APP":"#0C0C0C","APSU":"#550125","ARIZ":"#56002C","ARK":"#430A22","ARMY":"#0C0C0C","ARST":"#560028","ASU":"#3B0926","AUB":"#00092B","BALL":"#4F0025","BAY":"#08211F","BC":"#3B0B1F","BCU":"#34071E","BGSU":"#4B0007","BOIS":"#000444","BRWN":"#260602","BRY":"#0C0C0C","BTLR":"#070329","BUCK":"#00082F","BUF":"#00124F","BYU":"#00094F","CAL":"#000629","CAM":"#0C0C0C","CARK":"#131414","CCSU":"#070C45","CCU":"#002230","CHSO":"#16103E","CHST":"#29282D","CIN":"#0C0C0C","CIT":"#21263F","CLEM":"#490100","CLT":"#002B28","CMU":"#2B0021","COLG":"#370315","COLO":"#3A2C0E","COLU":"#212241","CONN":"#040A24","COR":"#4C0619","CP":"#0B2117","CSU":"#002B1F","DART":"#002B23","DAV":"#0C0C0C","DAY":"#57012E","DEL":"#001143","DRKE":"#001340","DSU":"#1C2143","DUKE":"#001242","DUQ":"#00092B","ECU":"#190F3B","EIU":"#0C0C0C","EKU":"#390A26","ELON":"#3A2C0E","EMU":"#002D23","ETAM":"#0C0C0C","ETSU":"#00092B","EWU":"#440020","FAMU":"#480302","FAU":"#000A2B","FIU":"#030826","FLA":"#040046","FOR":"#380024","FRES":"#5D002E","FSU":"#331122","FUR":"#191038","GASO":"#000629","GAST":"#000646","GRAM":"#460B00","GT":"#3A2C0E","GTWN":"#0A0524","GWEB":"#520A25","HAMP":"#001849","HARV":"#460721","HAW":"#002B27","HC":"#191038","HCU":"#001242","HOU":"#550125","HOW":"#000E2B","IDHO":"#0C0C0C","IDST":"#470D00","ILL":"#4B0003","ILST":"#570121","INST":"#001A41","IOWA":"#1C181A","ISU":"#550125","IU":"#400017","JKST":"#050340","JMU":"#0E0038","JXST":"#560017","KENN":"#4B1906","KENT":"#00052B","KSU":"#0C0227","KU":"#000E4F","LAF":"#33000E","LAM":"#0C0C0C","LEH":"#2E1017","LIB":"#020726","LIN":"#0C0C0C","LIU":"#29282D","LOU":"#550024","LSU":"#120932","LT":"#000539","M-OH":"#530225","MASS":"#3A0815","MCN":"#001142","MD":"#5F1329","ME":"#000C38","MEM":"#000F3D","MER":"#4B0404","MERC":"#0C0C0C","MIA":"#480203","MICH":"#000B2B","MINN":"#28011C","MISS":"#1C2143","MIZ":"#471A06","MONM":"#000228","MONT":"#320929","MORE":"#000D45","MORG":"#000F39","MOST":"#2B0010","MRMK":"#0C0C0C","MRSH":"#003428","MRST":"#610E21","MSST":"#270716","MSU":"#0A1F20","MTST":"#00032B","MTSU":"#001A4E","MUR":"#00092B","MVSU":"#002B20","NAU":"#000B32","NAVY":"#00052B","NCAT":"#000F38","NCCU":"#3A001E","NCSU":"#560017","ND":"#3B1500","NDSU":"#002A27","NEB":"#60042A","NEV":"#000629","NHVN":"#000629","NICH":"#530225","NIU":"#550125","NMSU":"#350515","NORF":"#003431","NU":"#180F38","NWST":"#19113D","ODU":"#000C2C","OHIO":"#08211F","OKST":"#4B0003","ORE":"#002C28","ORST":"#5D0300","OSU":"#4F0025","OU":"#410011","PENN":"#000231","PITT":"#00063F","PRES":"#060D40","PRIN":"#0C0C0C","PRST":"#002B26","PSU":"#020127","PUR":"#3A2C0E","PV":"#191038","RICE":"#00042B","RICH":"#430017","RMU":"#00072B","RUTG":"#56002C","SAC":"#002B29","SAM":"#001538","SC":"#310011","SCST":"#350412","SDAK":"#57012D","SDST":"#000444","SDSU":"#460620","SELA":"#0C251A","SEMO":"#550125","SFA":"#160F38","SHSU":"#490209","SHU":"#46001A","SIU":"#380E23","SJSU":"#001245","SMU":"#470013","SOU":"#000F40","STAN":"#3B0513","STBK":"#410011","STET":"#022726","STMN":"#0C0C0C","STO":"#140F34","SUU":"#54081F","SYR":"#490200","TA&M":"#2B000B","TAR":"#181036","TCU":"#140733","TEM":"#460823","TENN":"#4B0800","TEX":"#340C10","TLSA":"#00063F","TNST":"#000746","TNTC":"#181036","TOL":"#050936","TOW":"#4B1A04","TROY":"#3B0C1F","TTU":"#5C0516","TULN":"#002C2A","TXSO":"#390027","TXST":"#23060F","UAB":"#09241B","UALB":"#150E32","UAPB":"#421700","UCD":"#00092B","UCF":"#3A2C0E","UCLA":"#060E33","UGA":"#4F0025","UIW":"#0C0C0C","UK":"#000444","UL":"#57041D","ULM":"#380020","UNA":"#0C0C0C","UNC":"#21263F","UNCO":"#04133C","UND":"#002D26","UNH":"#000F3D","UNI":"#191237","UNLV":"#580026","UNM":"#4F0025","UNT":"#002A1F","URI":"#030826","USA":"#00042B","USC":"#430A22","USD":"#08153F","USF":"#002C2A","USM":"#4B1D05","USU":"#070D22","UTAH":"#510015","UTC":"#000C2D","UTEP":"#4B0800","UTM":"#4B0000","UTSA":"#040A24","UTU":"#4F071C","UVA":"#0E0D20","UWF":"#29282D","VAL":"#331000","VAN":"#3A2C0E","VILL":"#00042B","VMI":"#4A0220","VT":"#2D1120","W&M":"#052523","WAG":"#00282B","WAKE":"#3A2C0E","WASH":"#0B002F","WCU":"#19103A","WEB":"#160D38","WGA":"#000444","WIS":"#440012","WIU":"#14093B","WKU":"#550125","WMU":"#230C0B","WOF":"#3A2C0E","WSU":"#460121","WVU":"#451600","WYO":"#1F0F0E","YALE":"#001137","YSU":"#61042A"},
  "sign": {"block":1300,"downs":1300,"fg":1300,"final":1300,"fumble":1300,"half":1300,"int":1300,"kick":1400,"nogood":1300,"ot":1300,"punt":1400,"q1":1300,"q3":1300,"sack":1300,"safety":1300,"td":1300,"two":1300,"twomin":1300,"who":2200},
  "small": {" ":1,"#":5,"%":4,"&":4,"+":3,",":1,"-":2,".":1,"/":2,"0":3,"1":2,"2":3,"3":3,"4":3,"5":3,"6":3,"7":3,"8":3,"9":3,":":1,"A":4,"B":4,"C":4,"D":4,"E":4,"F":4,"G":4,"H":4,"I":1,"J":3,"K":4,"L":3,"M":5,"N":4,"O":4,"P":4,"Q":4,"R":4,"S":4,"T":3,"U":4,"V":3,"W":5,"X":3,"Y":3,"Z":3,"a":3,"b":3,"c":3,"d":3,"e":3,"f":2,"g":3,"h":3,"i":1,"j":2,"k":3,"l":1,"m":5,"n":3,"o":3,"p":3,"q":3,"r":2,"s":3,"t":2,"u":3,"v":3,"w":5,"x":3,"y":3,"z":3},
  "smallGap": 1,
  "swap": 733,
  "tall": {"n":{"A":[2046,33,2046],"B":[2047,1057,990],"C":[1022,1025,1025],"D":[2047,1025,1022],"E":[2047,1057,1025],"F":[2047,33,1],"G":[1022,1025,2017],"H":[2047,32,2047],"I":[2047],"J":[768,1024,1023],"K":[2047,32,2015],"L":[2047,1024,1024],"M":[2047,30,2047],"N":[2047,1,2046],"O":[1022,1025,1022],"P":[2047,33,30],"Q":[1022,1793,2046],"R":[2047,33,2014],"S":[1054,1057,961],"T":[1,2047,1],"U":[2047,1024,2047],"V":[255,1792,255],"W":[2047,960,2047],"X":[1799,248,1799],"Y":[31,2016,31],"Z":[1793,1249,1055]},"w":{"A":[2046,33,33,2046],"B":[2047,1057,1057,990],"C":[1022,1025,1025,1025],"D":[2047,1025,1025,1022],"E":[2047,1057,1057,1025],"F":[2047,33,33,1],"G":[1022,1025,1057,2017],"H":[2047,32,32,2047],"I":[1025,2047,1025],"J":[768,1024,1025,1023],"K":[2047,32,216,1799],"L":[2047,1024,1024,1024],"M":[2047,6,56,6,2047],"N":[2047,30,224,2047],"O":[1022,1025,1025,1022],"P":[2047,33,33,30],"Q":[1022,1025,769,1278],"R":[2047,33,225,1822],"S":[1054,1057,1057,961],"T":[1,2047,1],"U":[1023,1024,1024,1023],"V":[31,992,1024,992,31],"W":[2047,768,224,768,2047],"X":[1799,248,248,1799],"Y":[31,2016,31],"Z":[1793,1249,1049,1031]}},
  "team": {"AAMU":"#790000","ACU":"#592D82","AF":"#003594","AKR":"#062C60","ALA":"#9E1B32","ALCN":"#C9A55C","ALST":"#C5A35A","APP":"#3D3D3D","APSU":"#C8102E","ARIZ":"#CC0033","ARK":"#9D2235","ARMY":"#3D3D3D","ARST":"#CC092F","ASU":"#8C1D40","AUB":"#003066","BALL":"#BA0C2F","BAY":"#174F3A","BC":"#B9975B","BCU":"#7B1831","BGSU":"#FE5000","BOIS":"#0033A0","BRWN":"#5A290C","BRY":"#3D3D3D","BTLR":"#0D1361","BUCK":"#00316E","BUF":"#005BBB","BYU":"#0047BA","CAL":"#062C60","CAM":"#3D3D3D","CARK":"#A7A9AC","CCSU":"#1B49A2","CCU":"#006F71","CHSO":"#2E3192","CHST":"#8A8F98","CIN":"#3D3D3D","CIT":"#7BAFD4","CLEM":"#F56600","CLT":"#006644","CMU":"#660034","COLG":"#821019","COLO":"#CFB87C","COLU":"#7BA4DB","CONN":"#102F56","COR":"#B31B1B","CP":"#1E4D2B","CSU":"#00662F","DART":"#006638","DAV":"#3D3D3D","DAY":"#CE1141","DEL":"#00539F","DRKE":"#005596","DSU":"#6CACE4","DUKE":"#00539B","DUQ":"#002F66","ECU":"#592A8A","EIU":"#3D3D3D","EKU":"#861F41","ELON":"#B59A57","EMU":"#006938","ETAM":"#3D3D3D","ETSU":"#002F66","EWU":"#A10022","FAMU":"#F47A20","FAU":"#003366","FIU":"#0D2C59","FLA":"#0021A5","FOR":"#830032","FRES":"#DB0032","FSU":"#782F40","FUR":"#582C83","GASO":"#062C60","GAST":"#0039A6","GRAM":"#EE8601","GT":"#B3A369","GTWN":"#A2AAAD","GWEB":"#C12535","HAMP":"#0067AC","HARV":"#A51C30","HAW":"#006640","HC":"#582C83","HCU":"#00539C","HOU":"#C8102E","HOW":"#003C66","IDHO":"#3D3D3D","IDST":"#EF8C00","ILL":"#FF5F05","ILST":"#CE1126","INST":"#00669A","IOWA":"#41393B","ISU":"#C8102E","IU":"#970310","JKST":"#123297","JMU":"#450084","JXST":"#CC0000","KENN":"#FDBB30","KENT":"#002766","KSU":"#360B5B","KU":"#0051BA","LAF":"#790000","LAM":"#3D3D3D","LEH":"#B69E70","LIB":"#0C2B5A","LIN":"#3D3D3D","LIU":"#8A8F98","LOU":"#C9001F","LSU":"#461D76","LT":"#003087","M-OH":"#C41230","MASS":"#881C1C","MCN":"#00529C","MD":"#E03A3E","ME":"#127DBE","MEM":"#004991","MER":"#FF7F29","MERC":"#3D3D3D","MIA":"#F47423","MICH":"#003466","MINN":"#5E0A2F","MISS":"#6CACE4","MIZ":"#F1B82D","MONM":"#07225F","MONT":"#751D4A","MORE":"#094FA3","MORG":"#014786","MOST":"#66000A","MRMK":"#3D3D3D","MRSH":"#00B140","MRST":"#E53730","MSST":"#5D1725","MSU":"#1B4B3F","MTST":"#BC955C","MTSU":"#036EB7","MUR":"#002F66","MVSU":"#006631","NAU":"#003976","NAVY":"#C5B783","NCAT":"#004684","NCCU":"#880023","NCSU":"#CC0000","ND":"#C99700","NDSU":"#026442","NEB":"#E31937","NEV":"#062C60","NHVN":"#062C60","NICH":"#A2AAAD","NIU":"#C8102E","NMSU":"#7E141B","NORF":"#007A53","NU":"#4E2A84","NWST":"#492F91","ODU":"#003768","OHIO":"#174F3A","OKST":"#FE5C00","ORE":"#00934B","ORST":"#DC4405","OSU":"#A8ADB4","OU":"#990000","PENN":"#082A74","PITT":"#003594","PRES":"#194896","PRIN":"#3D3D3D","PRST":"#00663E","PSU":"#091D5D","PUR":"#CEB888","PV":"#582C83","RICE":"#002466","RICH":"#9E0712","RMU":"#002C66","RUTG":"#CC0033","SAC":"#006646","SAM":"#005485","SC":"#73000A","SCST":"#7D1315","SDAK":"#CD1241","SDST":"#0033A0","SDSU":"#A6192E","SELA":"#215732","SEMO":"#C8102E","SFA":"#3F2A85","SHSU":"#F56423","SHU":"#A40012","SIU":"#85283D","SJSU":"#0055A2","SMU":"#A80000","SOU":"#004B97","STAN":"#8C1515","STBK":"#990000","STET":"#0B5B44","STMN":"#3D3D3D","STO":"#2F2A7A","SUU":"#C72026","SYR":"#F76900","TA&M":"#660000","TAR":"#4F2D7F","TCU":"#4D1979","TEM":"#A41E35","TENN":"#FF8200","TEX":"#AF5C37","TLSA":"#C5B47F","TNST":"#003DA5","TNTC":"#4F2D7F","TOL":"#15397F","TOW":"#FFC229","TROY":"#8A2432","TTU":"#DA291C","TULN":"#006747","TXSO":"#860038","TXST":"#BBA16E","UAB":"#C5B47F","UALB":"#3D2777","UAPB":"#E0AA0F","UCD":"#B3A369","UCF":"#BA9B37","UCLA":"#D3B46A","UGA":"#BA0C2F","UIW":"#3D3D3D","UK":"#0033A0","UL":"#CE181E","ULM":"#840029","UNA":"#3D3D3D","UNC":"#7BAFD4","UNCO":"#13558D","UND":"#009A44","UNH":"#004990","UNI":"#473282","UNLV":"#A7A9AC","UNM":"#BA0C2F","UNT":"#068F33","URI":"#0D2C59","USA":"#002466","USC":"#9D2235","USD":"#2F99D4","USF":"#006747","USM":"#FFC72C","USU":"#153351","UTAH":"#BE0000","UTC":"#00386B","UTEP":"#FF8200","UTM":"#FF6700","UTSA":"#102F56","UTU":"#BA1C21","UVA":"#232D4B","UWF":"#8A8F98","VAL":"#794500","VAN":"#CFAE70","VILL":"#002466","VMI":"#AE122A","VT":"#6A2C3E","W&M":"#115740","WAG":"#006652","WAKE":"#CEB888","WASH":"#B7A57A","WCU":"#592C88","WEB":"#4B2683","WGA":"#0033A1","WIS":"#A00000","WIU":"#4E1E8A","WKU":"#C8102E","WMU":"#532E1F","WOF":"#A89052","WSU":"#A60F2D","WVU":"#EAAA00","WYO":"#492F24","YALE":"#004A81","YSU":"#E51936"},
  "teamId": {"AAMU":"2010","ACU":"2000","AF":"2005","AKR":"2006","ALA":"333","ALCN":"2016","ALST":"2011","APP":"2026","APSU":"2046","ARIZ":"12","ARK":"8","ARMY":"349","ARST":"2032","ASU":"9","AUB":"2","BALL":"2050","BAY":"239","BC":"103","BCU":"2065","BGSU":"189","BOIS":"68","BRWN":"225","BRY":"2803","BTLR":"2086","BUCK":"2083","BUF":"2084","BYU":"252","CAL":"25","CAM":"2097","CARK":"2110","CCSU":"2115","CCU":"324","CHSO":"2127","CHST":"2130","CIN":"2132","CIT":"2643","CLEM":"228","CLT":"2429","CMU":"2117","COLG":"2142","COLO":"38","COLU":"171","CONN":"41","COR":"172","CP":"13","CSU":"36","DART":"159","DAV":"2166","DAY":"2168","DEL":"48","DRKE":"2181","DSU":"2169","DUKE":"150","DUQ":"2184","ECU":"151","EIU":"2197","EKU":"2198","ELON":"2210","EMU":"2199","ETAM":"2837","ETSU":"2193","EWU":"331","FAMU":"50","FAU":"2226","FIU":"2229","FLA":"57","FOR":"2230","FRES":"278","FSU":"52","FUR":"231","GASO":"290","GAST":"2247","GRAM":"2755","GT":"59","GTWN":"46","GWEB":"2241","HAMP":"2261","HARV":"108","HAW":"62","HC":"107","HCU":"2277","HOU":"248","HOW":"47","IDHO":"70","IDST":"304","ILL":"356","ILST":"2287","INST":"282","IOWA":"2294","ISU":"66","IU":"84","JKST":"2296","JMU":"256","JXST":"55","KENN":"338","KENT":"2309","KSU":"2306","KU":"2305","LAF":"322","LAM":"2320","LEH":"2329","LIB":"2335","LIN":"2815","LIU":"2341","LOU":"97","LSU":"99","LT":"2348","M-OH":"193","MASS":"113","MCN":"2377","MD":"120","ME":"311","MEM":"235","MER":"2382","MERC":"2385","MIA":"2390","MICH":"130","MINN":"135","MISS":"145","MIZ":"142","MONM":"2405","MONT":"149","MORE":"2413","MORG":"2415","MOST":"2623","MRMK":"2771","MRSH":"276","MRST":"2368","MSST":"344","MSU":"127","MTST":"147","MTSU":"2393","MUR":"93","MVSU":"2400","NAU":"2464","NAVY":"2426","NCAT":"2448","NCCU":"2428","NCSU":"152","ND":"87","NDSU":"2449","NEB":"158","NEV":"2440","NHVN":"2441","NICH":"2447","NIU":"2459","NMSU":"166","NORF":"2450","NU":"77","NWST":"2466","ODU":"295","OHIO":"195","OKST":"197","ORE":"2483","ORST":"204","OSU":"194","OU":"201","PENN":"219","PITT":"221","PRES":"2506","PRIN":"163","PRST":"2502","PSU":"213","PUR":"2509","PV":"2504","RICE":"242","RICH":"257","RMU":"2523","RUTG":"164","SAC":"16","SAM":"2535","SC":"2579","SCST":"2569","SDAK":"233","SDST":"2571","SDSU":"21","SELA":"2545","SEMO":"2546","SFA":"2617","SHSU":"2534","SHU":"2529","SIU":"79","SJSU":"23","SMU":"2567","SOU":"2582","STAN":"24","STBK":"2619","STET":"56","STMN":"2900","STO":"284","SUU":"253","SYR":"183","TA&M":"245","TAR":"2627","TCU":"2628","TEM":"218","TENN":"2633","TEX":"251","TLSA":"202","TNST":"2634","TNTC":"2635","TOL":"2649","TOW":"119","TROY":"2653","TTU":"2641","TULN":"2655","TXSO":"2640","TXST":"326","UAB":"5","UALB":"399","UAPB":"2029","UCD":"302","UCF":"2116","UCLA":"26","UGA":"61","UIW":"2916","UK":"96","UL":"309","ULM":"2433","UNA":"2453","UNC":"153","UNCO":"2458","UND":"155","UNH":"160","UNI":"2460","UNLV":"2439","UNM":"167","UNT":"249","URI":"227","USA":"6","USC":"30","USD":"301","USF":"58","USM":"2572","USU":"328","UTAH":"254","UTC":"236","UTEP":"2638","UTM":"2630","UTSA":"2636","UTU":"3101","UVA":"258","UWF":"110242","VAL":"2674","VAN":"238","VILL":"222","VMI":"2678","VT":"259","W&M":"2729","WAG":"2681","WAKE":"154","WASH":"264","WCU":"2717","WEB":"2692","WGA":"2698","WIS":"275","WIU":"2710","WKU":"98","WMU":"2711","WOF":"2747","WSU":"265","WVU":"277","WYO":"2751","YALE":"43","YSU":"2754"},
  "xl": {"0":7,"1":4,"2":7,"3":7,"4":7,"5":7,"6":7,"7":7,"8":7,"9":7}
};

// ===== 1. The bar: talking to it, time, text widths, elements and drawing. =====
//
// What the bar taught us, and how this file answers it (times measured on the bar, from inside an app):
//  - every draw request costs about 40 ms before it has drawn anything, and then only 5-10 ms per element; a
//    request to delete a dozen elements takes 55 ms. Nothing an app sends one request at a time can move faster
//    than 15-20 steps a second  -> what has to MOVE smoothly is an animation file the bar plays by itself;
//  - while the bar works through ONE request it shows each element the moment it is drawn, in the order of the
//    request and on top of everything; z-indexes only count once the request is done. So a new page cannot be
//    put together unseen underneath the old one (it would flash on top, then vanish again). Instead a new page
//    is ONE request, placed above the old page, with its elements in the order in which they may appear: a
//    black column, the writing that ends in that column, the next column... - the old page is wiped away
//    sideways as the bar works through the request, and only then deleted, hidden underneath (change);
//  - an element that is no longer sent disappears when its timeout runs out, and a screen with nothing on it turns
//    into the bar's own "Loading..."  -> old elements are taken away only after the new ones are in place;
//  - an app may only call a short list of the bar's endpoints (display/draw, time, its own settings, ...). It cannot
//    start, stop or list other apps and cannot press keys: the bar answers 403.

const APP = D.app;
const API = "http://localhost/api/";

const OFF = 300;                    // where elements wait off-screen
const T = 20, STILL = 120;          // seconds an element lives without being sent again: moving parts, still parts
const WHITE = "#FFFFFFFF", SOFT = "#FFFFFFB0", FAINT = "#FFFFFF66";
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
/** What a game to come is shown under: Today, the weekday, or (12/07: a week and more ahead, where the weekday would be
 *  today's) the date, 12/14. lt, today: local times as local() gives them. */
function dayLabel(lt, today) {
  const a = Date.UTC(lt.getUTCFullYear(), lt.getUTCMonth(), lt.getUTCDate());
  const b = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
  const ahead = Math.round((a - b) / 86400000);
  if (ahead === 0) return "Today";
  return ahead >= 7 ? lt.getUTCMonth() + 1 + "/" + lt.getUTCDate() : DAYS[lt.getUTCDay()];
}
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

let stopped = false;
let busy = false;                   // a change of page or of game is running: no internet request starts meanwhile
let offline = false;                // the last request to the internet failed

const sleep = (ms) => new Promise((done) => setTimeout(done, Math.max(0, ms)));

// ---------- the bar's controls ----------
// The handler only takes notes; the page that is on screen reads them at its next step (a press cuts its wait short).
//   encoder: ctl.turn counts the clicks (+ clockwise, - the other way)     OK: ctl.ok is set
//   Start:   ctl.start is set (each page has its own use for it)            Back (short): the app ends
// ctl.held = "this stays": show() draws its mark.
// (Events as the bar sends them: { key: "encoder", action: "clockwise" | "counterclockwise", delta: 1 | -1 },
//  { key: "ok" | "start" | "back", action: "press" | "short" | "release" }.)
const ctl = { held: false, turn: 0, start: false, ok: false };
let onBack = null;                  // an app may take the Back key itself: a function that returns true = "taken, the app goes on"
let wake = null;

/** Waits ms, or until a control is used. */
function nap(ms) {
  return new Promise((done) => {
    const timer = setTimeout(() => {
      wake = null;
      done();
    }, Math.max(0, ms));
    wake = () => {
      clearTimeout(timer);
      wake = null;
      done();
    };
  });
}

/** A page stays while its time runs or while it is held with OK - and gives way at once when the encoder
 *  is turned. */
function stay(end) {
  if (ctl.ok) {
    ctl.ok = false;
    ctl.held = !ctl.held;
  }
  return !stopped && ctl.turn === 0 && (ctl.held || Date.now() < end);
}
const pad2 = (n) => (n < 10 ? "0" : "") + n;

function report(what, err) {
  console.error(APP + ": " + what + ": " + (err && err.message ? err.message : String(err)));
}

// ---------- the bar's API ----------
// While the bar is busy with something large from outside (a package being installed), it does not answer an app's
// requests; its own fetch gives one up after five seconds ("Inactivity timeout" - seen on the bar, 27 Nov 2026). A
// page is several requests, so a pass over it can take that long several times over, and the elements, not sent
// again in time, run out one after the other. Two things are done about it: a pass that meets an unanswered
// request is given up (show), and the next one starts afresh; and, as a net under the bar's own limit, an app can
// set how long it waits for an answer at all - from the bar itself (callWait) and from the internet (netWait), in
// ms; 0 = for as long as it takes. A request given up counts as failed (a draw is sent again at the next step, a
// look is tried again after the usual pause); its answer, should it still come, is dropped.
let callWait = 0, netWait = 0;
let unanswered = 0;                 // requests to the bar that got no answer at all, counted

function within(p, ms) {
  if (!ms) return p;
  return new Promise((done, fail) => {
    const timer = setTimeout(() => fail(new Error("no answer in " + ms + " ms")), ms);
    p.then((v) => {
      clearTimeout(timer);
      done(v);
    }, (err) => {
      clearTimeout(timer);
      fail(err);
    });
  });
}

async function call(method, path, body, type) {
  try {
    const init = body === undefined ? { method: method }
      : { method: method, headers: { "Content-Type": type || "application/json" }, body: body };
    const res = await within(fetch(API + path, init), callWait);
    const text = await within(res.text(), callWait);
    return { ok: res.ok, status: res.status, text: text };
  } catch (err) {
    unanswered++;
    return { ok: false, status: 0, text: String(err) };
  }
}

async function getJson(url) {
  const res = await within(fetch(url), netWait);
  const text = await within(res.text(), netWait);
  if (!res.ok) {
    throw new Error("HTTP " + res.status);
  }
  return JSON.parse(text);
}

// What went wrong while the app ran: draw requests the bar refused, and requests to the internet that failed.
// Written to the app's storage (errors.txt) 100 seconds after the start and whenever a number changes after that.
const errs = { draw: 0, net: 0, saved: "" };

function saveErrs() {
  const line = "draw " + errs.draw + " net " + errs.net;       // the file is rewritten when an error count changes,
  if (line === errs.saved) return;                            // not every time a host answers: that would wear the flash
  errs.saved = line;
  call("POST", "storage/write?path=/ext/data/errors.txt", line + " sources " + JSON.stringify(sources), "application/octet-stream");
}

/** The same request from one host after another until one answers; sources counts which one did. */
const sources = {};

async function getJsonAny(hosts, path) {
  let last;
  for (let i = 0; i < hosts.length; i++) {
    try {
      const got = await getJson(hosts[i] + path);
      sources[hosts[i].slice(8)] = (sources[hosts[i].slice(8)] || 0) + 1;
      if (i > 0) console.log(APP + ": " + hosts[i].slice(8) + " answered instead of " + hosts[0].slice(8));
      return got;
    } catch (err) {
      last = err;
    }
  }
  throw last;
}

/** This app's own settings as set on the bar (Apps > the app > Setup). An app cannot read another app's. */
async function loadSettings() {
  const got = await call("GET", "apps/settings?app_id=" + APP);
  try {
    return (got.ok && JSON.parse(got.text).values) || {};
  } catch (err) {
    return {};
  }
}

// ---------- time: the bar knows the local time and its zone, the script only trusts UTC ----------
let zoneMs = 0;

async function syncTime() {
  const got = await call("GET", "time");
  const m = got.ok && /T\d+:\d+:\d+(?:\.\d+)?(Z|[+-]\d\d:?\d\d)?/.exec(got.text);
  if (m && m[1] && m[1] !== "Z") {
    const sign = m[1][0] === "-" ? -1 : 1;
    const digits = m[1].replace(/[^0-9]/g, "");
    zoneMs = sign * (Number(digits.slice(0, 2)) * 60 + Number(digits.slice(2, 4))) * 60000;
  } else if (m) {
    zoneMs = 0;
  }
}

/** A Date whose getUTC...() read the local wall clock. */
function local(ms) {
  return new Date((ms === undefined ? Date.now() : ms) + zoneMs);
}

// ---------- widths (for layout, and to know when the light of a page change has passed an element) ----------
function smallWidth(s) {
  let w = 0;
  for (let i = 0; i < s.length; i++) {
    w += D.small[s[i]] || 4;
  }
  return w + D.smallGap * (s.length - 1);
}

function fontWidth(s, table, other) {
  let w = 0;
  for (let i = 0; i < s.length; i++) {
    w += s[i] === ":" ? 1 : (table[s[i]] || other);
  }
  return w + s.length - 1;
}

function textWidth(s, font) {
  if (font === "small") return smallWidth(s);
  if (font === "extra_large") return fontWidth(s, D.xl, 7);
  if (font === "bold") return fontWidth(s, D.bold, 6);
  return fontWidth(s, D.normal, 5);
}

// ---------- elements. Keys that start with "_" are ours and are not sent ----------
function text(id, s, font, x, y, color, align, z) {
  return { id: id, type: "text", text: s, font: font, x: x, y: y, align: align || "top_left", color: color,
    timeout: T, z_index: z === undefined ? 4 : z };
}

function bar(id, x, y, w, h, color, z) {
  return { id: id, type: "rectangle", x: x, y: y, width: w, height: h, fill: "solid", fill_colors: [color],
    border_width: 0, timeout: T, z_index: z };
}

/** w = its width. A picture with a width is a full-height, solid one (a background strip, an end of the score
 *  strip, a title card): it hides whatever is under it, like a piece of backdrop. */
function image(id, path, x, y, z, w) {
  return { id: id, type: "image", path: path, x: x, y: y, align: "top_left", timeout: STILL, z_index: z, _w: w,
    _solid: w !== undefined };
}

// A time of day, a player's number: in our own digits (D.sd, the scores' digits: bold, upright, seven rows, the 1
// three columns wide; 12/05: they were the bar's bold digits, whose 0 is slashed and whose 2 slants, next to our
// upright scores). ":" is two dots of 2 x 2 (rows 1-2 and 4-5). One dark column between two. Tone as the scores'
// ("w" white to a warm white). y = the top row.
const digitsMade = new Map();

function digitsWide(s) {
  let w = s.length - 1;
  for (let i = 0; i < s.length; i++) w += s[i] === ":" ? 2 : D.sd.w[s.charCodeAt(i) - 48] || 5;
  return w;
}

function digitsEl(id, s, x, y, tone, z) {
  const key = s + tone;
  let data = digitsMade.get(key);
  if (!data) {
    const lines = ["", "", "", "", "", "", ""], keys = "abcdefg";
    for (let i = 0; i < s.length; i++) {
      const d = s.charCodeAt(i) - 48, colon = s[i] === ":";
      const w = colon ? 2 : D.sd.w[d], rows = colon ? [0, 3, 3, 0, 3, 3, 0] : D.sd.r[d];
      for (let r = 0; r < 7; r++) {
        for (let k = w - 1; k >= 0; k--) lines[r] += rows[r] >> k & 1 ? keys[r] : ".";
        if (i < s.length - 1) lines[r] += ".";
      }
    }
    data = "! XPM2\n" + lines[0].length + " 7 8 1\n. c none\n";
    for (let r = 0; r < 7; r++) data += keys[r] + " c " + D.sd.t[tone][r] + "\n";
    data += lines.join("\n");
    if (digitsMade.size > 16) digitsMade.clear();
    digitsMade.set(key, data);
  }
  return { id: id, type: "xpmbitmap", x: x, y: y, align: "top_left", timeout: T, z_index: z === undefined ? 4 : z, data: data };
}

/** A kick-off / tip-off time ("7:30", "PM") centred on the screen: hours, colon and minutes as three pictures apart
 *  (so that the light of a page change passes between them, ids p + "m2" / "mc" / "mm"), the digits on rows y to
 *  y + 6, and AM / PM after them in the small letters, faint, on the digits' bottom five rows (p + "m3"). */
function clockEls(p, hour, ampm, y, faint) {
  const hh = hour.split(":")[0], mm = hour.split(":")[1];
  const hw = digitsWide(hour), x0 = 36 - ((hw + 2 + smallWidth(ampm)) >> 1);
  const cx = x0 + digitsWide(hh) + 1;
  return [digitsEl(p + "m2", hh, x0, y, "w"), digitsEl(p + "mc", ":", cx, y, "w"), digitsEl(p + "mm", mm, cx + 3, y, "w"),
    text(p + "m3", ampm, "small", x0 + hw + 2, y, faint)];
}

/** The columns an element covers: [first, last]. */
function span(el) {
  let w = el._w;
  if (w === undefined) {
    w = el.type === "text" ? textWidth(el.text, el.font) : el.type === "rectangle" ? el.width
      : el.type === "xpmbitmap" ? Number(el.data.split("\n")[1].split(" ")[0]) : 16;
  }
  if (el.align === "top_right") return [el.x - w + 1, el.x];
  if (el.align === "top_mid") return [el.x - (w >> 1), el.x - (w >> 1) + w - 1];
  return [el.x, el.x + w - 1];
}

// Every page (and every score strip) is solid: where none of its own full-height pictures covers a column of 12,
// it gets a black one. Each new page gets a band of z-indexes ABOVE the one before: it covers the old page column
// by column while the bar draws it, and the old page is deleted afterwards, unseen.
let band = 1000000000;           // pages can go above the one on screen (nextBand) or under it (roll)
const COLS = 6, COL_W = 12;

function nextBand() {
  band += 20;
  return band;
}

/** Puts a page's elements (z 0-9 among themselves) into band z and fills its uncovered columns with black
 *  (ids p + "bk0".."bk5"; column 0 is always there: it carries the page's band). */
function lift(els, p, z) {
  for (let i = 0; i < els.length; i++) els[i].z_index += z + 1;
  for (let n = COLS - 1; n >= 0; n--) {
    const a = n * COL_W, b = a + COL_W - 1;
    if (n > 0 && els.some((el) => el._solid && el.x <= a && el.x + el._w - 1 >= b)) continue;
    els.unshift({ id: p + "bk" + n, type: "rectangle", x: a, y: 0, width: COL_W, height: 16, fill: "solid",
      fill_colors: ["#000000FF"], border_width: 0, timeout: STILL, z_index: z, _bk: true, _solid: true, _w: COL_W });
  }
  return els;
}

/** The band of the page that is on screen under prefix p, or a new band. */
function bandOf(p) {
  const rec = live.get(p + "bk0");
  return rec ? rec.el.z_index : nextBand();
}

function skipOurs(key, value) {
  return key.charCodeAt(0) === 95 ? undefined : value;
}

/** The element as the bar wants it; dx / dy move it (dx = OFF parks it off-screen). */
function wire(el, dx, dy) {
  if (dx || dy) {
    const moved = Object.assign({}, el);
    moved.x = el.x + (dx || 0);
    moved.y = el.y + (dy || 0);
    return JSON.stringify(moved, skipOurs);
  }
  return JSON.stringify(el, skipOurs);
}

// ---------- drawing ----------
const live = new Map();             // id -> { s: the element as last sent, t: when, el }

async function post(parts) {
  const got = await call("POST", "display/draw",
    '{"application_name":"' + APP + '","priority":50,"elements":[' + parts.join(",") + "]}");
  if (!got.ok) {
    errs.draw++;
    report("draw", got.status + " " + got.text.slice(0, 80));
    // Refused (another app has the screen, at a higher priority): what the bar still shows of ours afterwards is not
    // known - the strip came back without its teams for seconds (12/04). Everything is taken as not on screen, so the
    // first pass whose drawing is accepted again sends the whole page, not only what changed. (Not for a request the
    // bar could not read at all: sending the same thing again would not help.)
    if (got.status !== 400) unsure();
  }
  return got.ok;
}

/** Sends elements in requests of at most `n` (the bar refuses a request that is too long). False if one was refused. */
async function postAll(parts, n) {
  let ok = true;
  for (let i = 0; i < parts.length; i += n || 8) {
    if (!(await post(parts.slice(i, i + (n || 8))))) ok = false;
  }
  return ok;
}

async function drop(ids) {
  for (let i = 0; i < ids.length; i++) {
    live.delete(ids[i]);
  }
  if (ids.length === 0) return;
  const got = await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: ids }));
  if (got.ok || got.status !== 400 || ids.length === 1) return;
  for (let i = 0; i < ids.length; i++) {     // one id that is already gone makes the bar refuse the whole list
    await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: [ids[i]] }));
  }
}

/** Notes that these elements are now what is on screen (after a change that sent them by itself). */
function remember(els) {
  const at = Date.now();
  live.clear();
  for (let i = 0; i < els.length; i++) {
    live.set(els[i].id, { s: wire(els[i]), t: at, el: els[i] });
  }
}

/** ... and that they may not be there after all (a request of the change failed): the next pass sends them all again. */
function unsure() {
  for (const rec of live.values()) rec.t = 0;
}

// "Held" (OK was pressed): two small dim bars in the top left corner, the same on every page, above the page.
const MARK = ["zz_h1", "zz_h2"];
let markOn = false, markAt = 0;

async function mark() {
  if (ctl.held && (!markOn || Date.now() - markAt > 40000)) {
    await post(MARK.map((id, n) => '{"id":"' + id + '","type":"rectangle","x":' + (n * 2) + ',"y":0,"width":1,"height":3,' +
      '"fill":"solid","fill_colors":["#FFFFFF8C"],"border_width":0,"timeout":' + STILL + ',"z_index":2147482000}'));
    markOn = true;
    markAt = Date.now();
  } else if (!ctl.held && markOn) {
    await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: MARK }));
    markOn = false;
  }
}

/** One or two short centred lines on a black plate over the page, for a moment (the answer to a press). */
let labelEnd = 0;

async function label(one, two, ms, dir) {
  const parts = (dx) => {
    const out = ['{"id":"zz_l0","type":"rectangle","x":' + (8 + dx) + ',"y":' + (two ? 0 : 2) + ',"width":56,"height":' +
      (two ? 16 : 12) + ',"radius":2,"fill":"solid","fill_colors":["#000000FF"],"border_width":1,' +
      '"border_color":"#FFFFFF40","timeout":4,"z_index":2147482500}',
      '{"id":"zz_l1","type":"text","text":"' + one + '","font":"small","x":' + (36 + dx) + ',"y":' + (two ? 0 : 3) +
      ',"align":"top_mid","color":"#FFFFFFB0","timeout":4,"z_index":2147482501}'];
    if (two) {
      out.push('{"id":"zz_l2","type":"text","text":"' + two + '","font":"small","x":' + (36 + dx) + ',"y":7,' +
        '"align":"top_mid","color":"#FFFFFF66","timeout":4,"z_index":2147482501}');
    }
    return out;
  };
  if (labelEnd) await unlabel(true);             // one label at a time
  if (dir) await post(parts(36 * dir));          // it comes in from the side the knob was turned to
  await post(parts(0));
  labelIds = two ? ["zz_l0", "zz_l1", "zz_l2"] : ["zz_l0", "zz_l1"];
  labelEnd = Date.now() + (ms || 1000);
}

let labelIds = [];

async function unlabel(now) {
  if (!labelEnd || (!now && Date.now() < labelEnd)) return;
  labelEnd = 0;
  await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: labelIds }));
}

/** Puts a page on screen, sending only what changed or is getting old. Unless `partial`, elements of ours that are
 *  not in the list are taken away afterwards (never before: the screen must not go empty). */
async function show(els, partial) {
  if (ctl.held !== markOn || markOn) await mark();
  if (labelEnd) await unlabel();
  const now = Date.now(), lost = unanswered;
  let batch = [];
  let refused = false;
  const flush = async () => {
    if (batch.length === 0) return;
    const sent = batch;
    batch = [];
    if (await post(sent.map((b) => b.s))) {
      const at = Date.now();
      for (let i = 0; i < sent.length; i++) {
        live.set(sent[i].el.id, { s: sent[i].s, t: at, el: sent[i].el });
      }
    } else {
      refused = true;
    }
  };
  for (let i = 0; i < els.length; i++) {
    const el = els[i];
    const s = wire(el);
    const old = live.get(el.id);
    if (old && old.s === s && now - old.t < 400 * el.timeout) continue;
    batch.push({ el: el, s: s });
    if (batch.length === 4) await flush();       // (four: the pieces of a strip's middle go in one request)
    if (unanswered !== lost) return;             // the bar is not answering: this pass is over, the next one starts afresh
    if (refused) return;                         // the screen is another app's: so is the rest; the next pass sends all
  }
  await flush();
  if (partial || unanswered !== lost || refused) return;
  const keep = new Set();
  for (let i = 0; i < els.length; i++) keep.add(els[i].id);
  const stale = [];
  for (const id of live.keys()) {
    if (!keep.has(id)) stale.push(id);
  }
  await drop(stale);
}

/** A page's elements in the order in which the bar should draw them for a change that travels `dir` (1 = left to
 *  right, -1 = right to left): column by column, in each column first the solid pieces that BEGIN there (they hide
 *  the old page), then the writing that ENDS there (so it never lies on old content, nor under a later piece). */
function inOrder(els, dir) {
  const out = [];
  const col = (x) => Math.floor(Math.max(0, Math.min(COLS * COL_W - 1, x)) / COL_W);
  for (let k = 0; k < COLS; k++) {
    const n = dir > 0 ? k : COLS - 1 - k;
    for (let i = 0; i < els.length; i++) {
      if (els[i]._solid && col(span(els[i])[dir > 0 ? 0 : 1]) === n) out.push(els[i]);
    }
    for (let i = 0; i < els.length; i++) {
      if (!els[i]._solid && col(span(els[i])[dir > 0 ? 1 : 0]) === n) out.push(els[i]);
    }
  }
  return out;
}

/** The very first page: one request, in order. */
async function firstShow(els) {
  if (await post(inOrder(els, 1).map((el) => wire(el)))) remember(els);       // (not taken as drawn when the bar refused it)
}

// ---------- the author's mark at the start ----------
// The first thing an app draws: one film over the whole screen (animations/splash.anim: the mark fades in, stands
// and fades out, and the film holds its last picture, which is black). While it plays the app reads its settings
// and what it has kept, and asks for its first numbers; when its time is over the first page takes its place.
//   splash(z) with a small z, for an app whose pages are solid and lie above it: the first page is drawn over the
//   black picture like any page over the one before, and the film is taken away underneath, unseen;
//   with a large z, for an app that changes its pages under a cover: the first page is put under the film, then
//   the film is taken away.
// Back during the film ends the app, as on the first page; whatever else was pressed or turned counts for nothing.
const SPLASH_MS = 1500;             // the film's length: 30 pictures, 20 a second
let splashUp = 0;                   // when the film was sent; 0: none is on screen

async function splash(z) {
  await post(['{"id":"zz_sp","type":"animation","path":"animations/splash.anim","x":0,"y":0,"align":"top_left",' +
    '"loop":false,"section":"default","timeout":60,"z_index":' + z + "}"]);
  splashUp = Date.now();
}

/** Waits until the film has played (a moment more: the bar starts a film a little after it is asked to) - or until
 *  Back has ended the app. A control that is used wakes the wait; it only looks at the clock again. */
async function splashEnd() {
  const end = splashUp + SPLASH_MS + 100;
  while (splashUp && !stopped && Date.now() < end) await nap(end - Date.now());
  ctl.turn = 0;
  ctl.ok = ctl.start = false;
}

/** Takes the film away: called when the first page is on screen. */
async function splashOff() {
  if (!splashUp) return;
  splashUp = 0;
  await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: ["zz_sp"] }));
}

// ---------- changing the whole picture: one page to the next, one game to the next ----------
// The new page is one request, above the old page, drawn column by column in the direction `dir` (see the top of
// this file): the old page is wiped away sideways at the pace at which the bar works through the request, about a
// quarter of a second. With `light` the bar first starts playing the band of light (animations/band.anim: white
// core, bluer as it thins, a short glow ahead and a long see-through tail), which crosses
// from left to right at about the same pace, on top. Then the old page, now hidden, is deleted.
// Writing of the two pages is never on screen at the same place, and nothing is ever black for longer than the
// moment between a column's black and its writing.

async function change(els, dir, light) {
  busy = true;
  const t0 = Date.now(), mark = [];
  try {
    const olds = [];
    for (const id of live.keys()) olds.push(id);
    // The band is the first element of the same request: measured on the bar, a request of some twenty new
    // elements is read for about a second before anything of it is drawn, and then drawn in a few tenths of a
    // second - so the light must start when the drawing starts, not when the request is sent.
    const parts = inOrder(els, dir || 1).map((el) => wire(el));
    if (light) {
      parts.unshift('{"id":"zz_band","type":"animation","path":"animations/band.anim","x":0,"y":0,"align":"top_left",' +
        '"loop":false,"section":"default","timeout":5,"z_index":2147483000}');
    }
    const drawn = await post(parts);
    mark.push(Date.now() - t0);                   // new page drawn
    await drop(olds);
    mark.push(Date.now() - t0);                   // old page gone
    remember(els);
    if (!drawn) unsure();
    if (light) {
      await sleep(D.band);
      await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: ["zz_band"] }));
    }
  } finally {
    busy = false;
  }
}

// ---------- up and down: a blind runs over the screen, the next page is there when it has passed ----------
// A page cannot be pushed smoothly: moving its thirty elements takes the bar about half a second a step, and they
// move one after the other. Two things are quick and whole: taking a page away (one frame), and what the bar
// plays by itself. So:
//   1. the next page is made off-screen (a new element is shown above everything while the bar makes it),
//   2. it is moved into place UNDER the page on screen (moving an element that exists keeps to its z-index),
//   3. the blind (animations/roll_<up|dn>_in.anim: black, soft edges, a faint line ahead) runs over the screen,
//   4. the old page is taken away behind it,
//   5. the blind runs on out of the screen (roll_<up|dn>_out.anim).
// dir 1 = upwards, -1 = downwards.
async function roll(els, dir, blind) {
  busy = true;
  try {
    const olds = [], way = blind || (dir < 0 ? "roll_dn" : "roll_up");   // (blind "flip": over the two marks only)
    for (const id of live.keys()) olds.push(id);
    for (let i = 0; i < els.length; i++) els[i].z_index -= 40;   // lifted one band above; it belongs one band under
    band -= 40;
    // In pieces of eight elements: both steps are out of sight (off-screen, then under the page on screen), and the
    // bar refuses a request that is too long - a whole in-game strip in one request is. If a piece is refused all the
    // same, the page is not taken as being on screen: it is drawn afresh below, piece by piece.
    const whole = (await postAll(inOrder(els, 1).map((el) => wire(el, OFF, 0)))) && (await postAll(els.map((el) => wire(el))));
    const t0 = Date.now();
    const ms = /^side/.test(way) ? Math.round(D.roll * 11 / 6) : D.roll;    // (the curtain sideways has 11 frames, up / down 6)
    await post([cardAnim("zz_c1", way + "_in", 0)]);
    await sleep(ms - 30 - (Date.now() - t0));         // the request below needs about that long to take effect
    await drop(olds);
    if (whole) remember(els);
    else await show(els, true);
    await post([cardAnim("zz_c2", way + "_out", 0), cardAnim("zz_c1", way + "_in", OFF)]);
    await sleep(ms + 50);
    await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: ["zz_c1", "zz_c2"] }));
  } finally {
    busy = false;
  }
}

/** A card that answers a control with nothing to do ("NO GAMES ON / RIGHT NOW"): down like the title cards,
 *  a moment, up again. The page under it is not touched. */
async function notice(name, ms) {
  busy = true;
  try {
    await post([cardAnim("zz_c1", "card_" + name + "_down", 0)]);
    await sleep(D.card + (ms || 1200));
    await post([cardAnim("zz_c2", "card_" + name + "_up", 0), cardAnim("zz_c1", "card_" + name + "_down", OFF)]);
    await sleep(D.card + 60);
    await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: ["zz_c1", "zz_c2"] }));
  } finally {
    busy = false;
  }
}

function cardAnim(id, name, x) {
  return '{"id":"' + id + '","type":"animation","path":"animations/' + name + '.anim","x":' + x + ',"y":0,"align":"top_left",' +
    '"loop":false,"section":"default","timeout":20,"z_index":' + (id === "zz_c1" ? 2147481000 : 2147481001) + "}";
}

async function shutter(kind, els) {
  busy = true;
  try {
    const olds = [], t0 = Date.now();
    for (const rec of live.values()) olds.push(rec.el);
    await post([cardAnim("zz_c1", "card_" + kind + "_down", 0)]);
    const made = await post(inOrder(els, 1).map((el) => wire(el, 0, 32)));
    await sleep(D.card + 1000 - (Date.now() - t0));
    const moved = await post(olds.map((el) => wire(el, 0, -32)).concat(els.map((el) => wire(el))));
    await drop(olds.map((el) => el.id));
    remember(els);
    if (!made || !moved) unsure();
    await post([cardAnim("zz_c2", "card_" + kind + "_up", 0), cardAnim("zz_c1", "card_" + kind + "_down", OFF)]);
    await sleep(D.card + 60);
    await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: ["zz_c1", "zz_c2"] }));
  } finally {
    busy = false;
  }
}

// ---------- the internet: one small request at a time, never while something on screen is changing ----------
const feeds = [];                   // async (now) => true when it asked for something
let fails = 0, netPause = 0;        // after a failure the internet is left alone for 10 s, 20 s, 40 s ... up to 2 min
let wifiUp = true;                  // what the bar said about its Wi-Fi when a request last failed

async function dataLoop() {
  while (!stopped) {
    let did = false;
    if (!busy) {
      const now = Date.now();
      for (let i = 0; i < feeds.length && !did; i++) {
        try {
          did = await feeds[i](now);
          if (did) {
            offline = false;
            fails = 0;
          }
        } catch (err) {
          did = true;
          offline = true;
          errs.net++;
          fails++;
          netPause = Date.now() + Math.min(120000, 10000 * Math.pow(2, fails - 1));
          report("data", err);
          const wifi = await call("GET", "wifi/status");     // is it the Wi-Fi, or do the hosts not answer?
          wifiUp = !wifi.ok || /"state"\s*:\s*"connected"/.test(wifi.text);
        }
      }
    }
    if (Date.now() - started > 100000 || errs.saved || errs.draw || errs.net) saveErrs();
    await sleep(did ? 250 : 1000);
  }
}

const started = Date.now();

let zoneDue = Date.now() + 3600000;
feeds.push(async (now) => {         // the time zone again every hour (summer time)
  if (now < zoneDue) return false;
  zoneDue = now + 3600000;
  await syncTime();
  return false;
});

// ---------- input ----------
const unbind = listen("input", (event) => {
  if (stopped) return;
  if (event.key === "back") {
    if (event.action !== "short") return;
    if (onBack && onBack()) {       // (Flight: a step back, or "end the flight?")
      if (wake) wake();
      return;
    }
    stopped = true;                 // every loop ends at its next step; then nothing keeps the app alive
    setTimeout(unbind, 10);
  } else if (event.key === "encoder") {
    ctl.turn += event.delta > 0 ? 1 : event.delta < 0 ? -1 : 0;
  } else if (event.action === "short" && event.key === "ok") {
    ctl.ok = true;
  } else if (event.action === "short" && event.key === "start") {
    ctl.start = true;
  } else {
    return;
  }
  if (wake) wake();
});

// ===== 2. The score strip: one game at a time, its data, the carousel, the controls, the big-play signs. =====
// Written for American football in general: the NFL, or college football's Division I (here: D.league =
// "college-football"). Needs part 1 before it.
//
// One strip, kept calm: team colour only in the logos and the glow behind them; all writing is white in three
// strengths, plus green for "the game is on" and yellow for the down.
//   before:  records . day            during:  score   Q3    score         after:       Final
//            kick-off time                             clock (now and then the down)   score       score
//                                              timeouts left above each score; field strip on the bottom row
//
// A game is "on" while it is being played and, already, in the hour before its kick-off (then it shows 0 - 0 and a
// countdown to the kick-off).
// The game clock is asked for every two seconds; between two looks the strip counts it down itself, once a second,
// towards the value it was last given - see "the game clock between two looks" below. So that the game on show
// really gets its two seconds, the other games that are being played are looked at once a minute meanwhile; and
// the followed team's game of the week is asked for by name and looked at first, so that the app starts on it and
// not on whichever game happens to answer first.
//
// The app (scoresPage with solo = true):
//   While a game is on, the app shows ONE game and stays on it; it never goes to another game by itself. At the
//   start that is the followed team's game if it is on, else the first game that is on. (When it ends its final
//   stays 20 seconds; then the next game that is on takes its place.)
//   When no game is on, the carousel runs by itself, for good: the finished games, then the ones to come.
//   encoder  the only way to another game: next / previous game that is on, round and round; the strips change
//            sideways, the way the knob was turned. With nothing on, a turn only says so ("No games right now").
//            While the week's games are still coming in after a start, the round ends with a LOADING page, the
//            place of the games still to come (see "the start" below).
//   Start    the carousel, one round: a title card ("AROUND THE LEAGUE") comes down like a roller shutter and goes
//            up again on the first of the other games that are on; then the finished ones, the ones to come; a
//            closing card ("BACK TO LIVE") the same way, and the game again. Inside the carousel one item rolls
//            out through the top and the next comes up from below.
//            Start again, or a turn of the knob, at any moment: back to the game at once, behind the closing card.
//            (With nothing on: Start = the next item at once.)
//   OK       teams as logos <-> as their three letters (until the app is closed; the "Show teams as" setting is
//            the starting state).
//   Back     ends the app.
// As one page among others (solo = false; not used by this app) the strip cycles by itself, six seconds a game:
// the followed team's game alone while it is on; otherwise the games that are on; when none is, the followed
// team's games, the finished ones, the ones to come. There the encoder changes page and OK holds the page
// (part 1); Start is "next game".

const LIVE = "#45E06FFF", DOWN = "#FFC61AFF";
const PER_GAME = 6000;              // ms a game stays up
const BREAK_TOUR = false;           // true: when the game on show goes into a break (end of a quarter, halftime, a
//                                     delay) and has been there for BREAK_WAIT, the carousel starts by itself, and
//                                     is dropped the moment the game is played again. Asked for, then taken out.
const BREAK_WAIT = 18000;
const FINAL_STAY = 20000;           // ms the final of the game on show stays before another game takes its place
const TIMEOUT_MS = 120000;          // how long a timeout usually takes on air; only used for the estimate
const HALFTIME_MS = (D.halftime || 13) * 60000;     // an NFL halftime (the title game's is about twice that); estimate only
const SOON_MS = 3600000;            // from this long before kick-off a game counts as "on"
let downStays = false;              // setting "Down & distance" = always: it keeps its row, clock and quarter take turns
let teamsAsText = !!D.lettersOnly;  // the two teams as their three letters instead of their logos
//                                     (D.lettersOnly: the public build, which carries no logos at all)
let TEAMS = ["CHI"];                // followed teams, first one first (set from the app's "My team" setting)
let gameIndex = 0;                  // which game of the playlist is next; carries on from one visit to the next
let scoresUp = false;               // the strip is on screen (live games are then refreshed faster)
let scoresWanted = true;            // false: the app does not show scores at all, so none are asked for
let onlyMine = false;               // true: only the followed team's game (when it has one this week)
let mainId = null;                  // THE game (the one the app stays on)
let onScreen = null;                // the game on screen

// ---------- data ----------
// ESPN's whole scoreboard comes as one answer of about 280 KB, more than an app's memory.
// So the bar asks for the list of this week's games (2 KB) and then for one game at a time (9-18 KB each, the very
// same record the big answer holds per game), keeping only the few fields the strip shows.
// Backup: every game is asked for from ESPN's two hosts in turn (the third mirror, cdn.espn.com, only has the whole
// scoreboard, 480 KB - too big for an app); the list of the week is kept in the app's storage, and used when the
// list cannot be fetched; with nothing kept either, the followed team's next game is taken from its team page
// (21 KB, on the same two hosts). When nothing answers, the last good numbers stay on screen and the internet is asked
// again after 10 s, 20 s, 40 s ... up to 2 minutes (part 1). These are all ESPN: they cover a host that is down
// or blocked, not ESPN itself failing.
// The league: the NFL, or college football's Division I (this app: D.league = "college-football").
const LEAGUE = D.league || "nfl", COLLEGE = LEAGUE === "college-football";
const LIST_HOSTS = ["https://sports.core.api.espn.com"], LIST_PATH = "/v2/sports/football/leagues/" + LEAGUE + "/events?limit=40";
const GAME_HOSTS = ["https://site.api.espn.com", "https://site.web.api.espn.com"];
const GAME_PATH = "/apis/site/v2/sports/football/" + LEAGUE + "/scoreboard/";
/** How the feed names a team in a path: the NFL by its letters, a college by its number. */
function teamKey(abbr) {
  return COLLEGE ? String((D.teamId || {})[abbr] || "") : abbr.toLowerCase();
}
const STALE_MS = 150000;            // a live game's numbers older than this are shown as not fresh
// A request the bar or a host never answers is given up (see the top of the bar's part). The bar's own limit is
// five seconds; these lie above it, as the net under it.
callWait = 7000;
netWait = 15000;
let gameIds = [];
// 12/07: the games still to come are those of the next seven days, not only the rest of the feed's week: the list is the
// feed's week (weekN games) followed by the games of the next seven days that are not in it. Those come in last: they are
// left out of the first round, and asked for only when no other game needs a look.
let weekN = 0;
// The first followed team's games of the week (ids; none: it does not play) - null while that is not known yet -
// and the team they were asked for. Asked for by the team's name (0.2 KB), right after the week's list.
let mineIds = null, mineFor = "";

/** The followed team plays this week and its game has not been looked at yet (or whether it plays is not known yet). */
function mineToCome() {
  if (mineIds === null) return true;
  for (let i = 0; i < mineIds.length; i++) if (!games.get(mineIds[i])) return true;
  return false;
}
const games = new Map();            // id -> game
const fetched = new Map();          // id -> { at: when we last have it from, hold: do not ask again before }
let listLoaded = false, listDue = 0;

// What the app knew of each game when it last looked: id -> [state, kick-off]. Kept with the week's list (week.json)
// and read at the next start, so that the games that are being played can be asked for first - see firstLooks.
let lastKnown = {}, lastRead = false, lastDirty = false, keepDue = 0;

/** What a finished game, or one more than two hours ahead, needs to be shown at the next start without asking
 *  for it: its plain values (a finished game does not change; one to come is looked at again later anyway). */
const KEPT_SKIP = { at: 1, play: 1, playAt: 1, playClock: 1, word: 1, wordAt: 1, wordBy: 1, wordPlay: 1, cardPlay: 1,
  tickFrom: 1, tickAt: 1 };

function keptOf(g) {
  if (!(g.state === "post" || (g.state === "pre" && g.start - Date.now() > 2 * 3600000))) return null;
  const k = {};
  for (const key in g) {
    const v = g[key];
    if (!KEPT_SKIP[key] && (typeof v === "number" || typeof v === "string" || typeof v === "boolean")) k[key] = v;
  }
  return k;
}

/** At a start: the games kept that way are on screen at once and asked for again only when they are due - the
 *  first round asks only for the games being played and the ones about to start (one request each, about a second
 *  or two on the bar). */
let keptUsed = false;

function useKept() {
  keptUsed = true;
  const now = Date.now();
  for (let i = 0; i < gameIds.length; i++) {
    const id = gameIds[i], k = lastKnown[id];
    if (!k || !k[2] || games.get(id) || k[2].id !== id) continue;
    if (k[0] === "pre" && k[1] - now < 2 * 3600000) continue;        // (by now about to start: asked for)
    const g = {};
    for (const key in k[2]) g[key] = k[2][key];
    g.at = now;
    g.play = "";
    games.set(id, g);
    fetched.set(id, { at: now, hold: 0 });
  }
}

function keepWeek() {
  const st = {};
  for (let i = 0; i < gameIds.length; i++) if (lastKnown[gameIds[i]]) st[gameIds[i]] = lastKnown[gameIds[i]];
  lastDirty = false;
  call("POST", "storage/write?path=/ext/data/week.json", JSON.stringify({ at: Date.now(), list: listAt, team: TEAMS[0], ids: gameIds, wk: weekN,
    st: st }), "application/octet-stream");
}

/** Every game of the week has been looked at once: the first round after a start is over. It also counts as over 45
 *  seconds after the week's games became known - a game that cannot be had must not hold up the rest. */
let roundUntil = 0;

function allSeen() {
  if (!roundUntil) return false;                 // which games there are is not known yet
  if (Date.now() > roundUntil) return true;
  for (let i = 0; i < weekN; i++) if (!games.get(gameIds[i])) return false;
  return true;
}

// The first round after a start: in which order the games never seen are asked for. One game takes the bar over a
// second, a week has sixteen: a game that is being played should be among the first two or three.
//   the followed team's game first; then the games that were being played when the app last ran, and the ones that
//   were to start by now; with nothing kept, the list itself helps: it comes in the order of the kick-offs, so the
//   games being played lie between the last one found over and the first one found still to come - next to a game
//   found being played, or else half-way between those two; last the ones known to be over, and the ones for later.
// Returns a number per place in the list, higher = sooner (all under 1e12).
function firstLooks(now) {
  const n = weekN, live = [], out = [];
  let lo = -1, hi = n;
  for (let i = 0; i < n; i++) {
    const g = games.get(gameIds[i]), k = lastKnown[gameIds[i]];
    const state = g ? (isOn(g) ? "in" : g.state) : k ? (k[0] === "pre" && k[1] < now ? "in" : k[0]) : "";
    if (state === "in") live.push(i);
    else if (state === "post") lo = i;
    else if (state === "pre" && hi === n) hi = i;
  }
  for (let i = 0; i < n; i++) {
    const id = gameIds[i], k = lastKnown[id];
    let v;
    if (mineIds && mineIds.indexOf(id) !== -1) v = 9e11;
    else if (k && k[0] === "in") v = 8e11;
    else if (k && k[0] === "pre") v = k[1] < now + 3600000 ? 7e11 - Math.abs(now - k[1]) / 1000 : 1e11;
    else if (k) v = 2e11;
    else if (live.length) {
      let d = n;
      for (let j = 0; j < live.length; j++) d = Math.min(d, Math.abs(i - live[j]));
      v = 6e11 - d * 1e9;
    } else v = (i > lo && i < hi ? 5e11 : 3e11) - Math.abs(i - (lo + hi) / 2) * 1e9;
    out.push(v - i);
  }
  return out;
}

/** College football: the week's Division I games worth a place on the bar - the followed team's and those of the
 *  AP Top 25 (a Saturday has over a hundred; one request each would take minutes). The week's lists of FBS and FCS
 *  games (numbers only), the poll, and each ranked team's season (numbers only): about thirty small requests,
 *  every six hours. Returns the games in the list's order (that of the kick-offs). */
let listAt = 0;
const ranked = {};                  // team number -> AP rank, from the last poll read

/** The feed's day ("20261207") for a time: the US day, which turns over at 10:00 UTC. */
function usDay(ms) {
  const d = new Date(ms - 36000000);
  return "" + d.getUTCFullYear() + pad2(d.getUTCMonth() + 1) + pad2(d.getUTCDate());
}

/** "&dates=" for today and the next seven days. */
function aheadDates() {
  const now = Date.now();
  return "&dates=" + usDay(now) + "-" + usDay(now + 7 * 86400000);
}

/** Adds the game numbers of a list to `into` (each once). */
async function addIds(into, path) {
  const got = await getJsonAny(LIST_HOSTS, path);
  const items = got.items || [];
  for (let i = 0; i < items.length; i++) {
    const m = /\/events\/(\d+)/.exec(items[i].$ref || "");
    if (m && into.indexOf(m[1]) === -1) into.push(m[1]);
  }
}

// 12/07: when the FBS has only a few games in the list (the week of Army-Navy, the bowls and the playoff: FBS_ALL or
// fewer), every one of them is shown, ranked teams or not.
const FBS_ALL = 30;

async function collegeIds() {
  const week = [], ahead = [], fbs = [];
  for (const group of ["80", "81"]) {            // FBS, FCS
    await addIds(week, LIST_PATH.replace("limit=40", "limit=200&groups=" + group));
    if (group === "80") for (let i = 0; i < week.length; i++) fbs.push(week[i]);
  }
  for (const group of ["80", "81"]) {            // and the next seven days (without them: the week alone)
    try {
      const got = [];
      await addIds(got, LIST_PATH.replace("limit=40", "limit=200&groups=" + group) + aheadDates());
      for (let i = 0; i < got.length; i++) {
        if (ahead.indexOf(got[i]) === -1) ahead.push(got[i]);
        if (group === "80" && fbs.indexOf(got[i]) === -1) fbs.push(got[i]);
      }
    } catch (err) {
      report("ahead", err);
    }
  }
  const teams = [];
  const mine = teamKey(TEAMS[0]);
  if (mine) teams.push(mine);
  let year = new Date().getUTCFullYear() - (new Date().getUTCMonth() < 6 ? 1 : 0);
  try {
    const index = await getJsonAny(LIST_HOSTS, "/v2/sports/football/leagues/" + LEAGUE + "/rankings");
    const items = index.items || [];
    let ref = "";
    for (let i = 0; i < items.length && !ref; i++) if (/\/rankings\/1\?/.test(items[i].$ref || "")) ref = items[i].$ref;
    const y = /\/seasons\/(\d{4})\//.exec(ref);
    if (y) year = Number(y[1]);
    if (ref) {
      const poll = await getJson(ref.replace(/^http:/, "https:"));
      const ranks = poll.ranks || [];
      for (const k in ranked) delete ranked[k];
      for (let i = 0; i < ranks.length; i++) {
        const m = /\/teams\/(\d+)/.exec((ranks[i].team || {}).$ref || "");
        if (m) {
          ranked[m[1]] = ranks[i].current;
          if (teams.indexOf(m[1]) === -1) teams.push(m[1]);
        }
      }
    }
  } catch (err) {
    report("poll", err);                         // without the poll: the followed team's game alone
  }
  const want = {};
  for (let i = 0; i < teams.length; i++) {
    try {
      const got = await getJsonAny(LIST_HOSTS, "/v2/sports/football/leagues/" + LEAGUE + "/seasons/" + year + "/teams/" + teams[i] + "/events?limit=30");
      const items = got.items || [];
      for (let k = 0; k < items.length; k++) {
        const m = /\/events\/(\d+)/.exec(items[k].$ref || "");
        if (m) want[m[1]] = true;
      }
    } catch (err) {
      if (i === 0) throw err;                    // not even the followed team's: tried again later
    }
  }
  listAt = Date.now();
  if (fbs.length <= FBS_ALL) for (let i = 0; i < fbs.length; i++) want[fbs[i]] = true;
  const mineWeek = week.filter((id) => want[id]);
  return { week: mineWeek, ahead: ahead.filter((id) => want[id] && mineWeek.indexOf(id) === -1) };
}

async function loadList() {
  let ids = [], ahead = [];
  try {
    if (COLLEGE) {
      const got = await collegeIds();
      ids = got.week;
      ahead = got.ahead;
    } else {
      await addIds(ids, LIST_PATH);
      try {
        const more = [];
        await addIds(more, LIST_PATH + aheadDates());
        ahead = more.filter((id) => ids.indexOf(id) === -1);
      } catch (err) {
        report("ahead", err);                    // the week alone
      }
    }
  } catch (err) {                                // no list: the one kept from last time, if it is under a week old
    const kept = await call("GET", "storage/read?path=/ext/data/week.json");
    let old = null;
    try {
      old = JSON.parse(kept.text);
    } catch (e) {
      // nothing kept
    }
    if (gameIds.length) throw err;
    if (kept.ok && old && old.ids && old.ids.length && Date.now() - old.at < 7 * 86400000) {
      gameIds = old.ids;
      weekN = old.wk || old.ids.length;
      lastKnown = old.st || lastKnown;
    } else {                                     // nothing kept either: at least the followed team's next game
      const team = await getJsonAny(GAME_HOSTS, "/apis/site/v2/sports/football/" + LEAGUE + "/teams/" + teamKey(TEAMS[0]));
      const next = (team.team && team.team.nextEvent) || [];
      gameIds = next.map((e) => String(e.id)).filter((id) => /^\d+$/.test(id));
      weekN = gameIds.length;
    }
    if (gameIds.length && !roundUntil) roundUntil = Date.now() + 45000;
    throw err;                                   // still a failure (it is tried again), but the games can be asked for
  }
  gameIds = ids.concat(ahead);
  weekN = ids.length;
  listLoaded = true;
  if (!roundUntil) roundUntil = Date.now() + 45000;
  keepWeek();
  for (const id of games.keys()) {
    if (gameIds.indexOf(id) === -1) {
      games.delete(id);
      fetched.delete(id);
    }
  }
}

function utc(s) {                                // "2026-11-26T01:00Z"
  const m = /(\d+)-(\d+)-(\d+)T(\d+):(\d+)/.exec(s || "");
  return m ? Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]), Number(m[4]), Number(m[5])) : 0;
}

/** A college team's place in the poll (1-25), or 0. */
function rankOf(c) {
  const r = Number(((c || {}).curatedRank || {}).current) || 0;
  return r >= 1 && r <= 25 ? r : 0;
}

function record(c) {
  const r = c.records && c.records[0];
  return (r && r.summary) || "";
}

// ---------- big plays: what a broadcast would put a graphic on ----------
// Found by looking twice at the game the app stays on: the score went up (6 or more: TOUCHDOWN, 3: FIELD GOAL,
// 2: SAFETY or 2 POINTS), or a new play is an interception (PICKED OFF), a fumble that changed hands (FUMBLE) or a
// sack (SACK), or a gain of 20 yards or more by pass or run (a smaller card: the player and "34 YD RUN"); the game went into OVERTIME; it is over (FINAL). The sign names the team by its colour and, when the feed lists the players of the play, the player:
// his number and name (whoOf). A look every 2 seconds can still miss a play; a sign is never made up.
// 12/05 (there was no prompt for a punt, the end of a quarter or halftime): PUNT (the film, the ball's
// flight over the field, who has it now), ON DOWNS, NO GOOD and BLOCKED when the ball changes hands without a score,
// the two-minute warning, and the breaks: END OF Q1 / Q3 and HALFTIME. A break has a slot of its own (hits.brk) and
// plays after the sign that waits, if there is one - a field goal at 0:00 and then HALFTIME both play.
const hits = { on: true,            // setting "Big play effects"
  wait: null,                       // { kind, team, who, rank, id, at }: a sign that waits for the page loop
  brk: null };                      // a break's sign (END OF Q1 / Q3, HALFTIME): after the one in `wait`
const RANK = { kick: 0, punt: 0, twomin: 1, big: 1, sack: 1, downs: 2, nogood: 2, block: 2, fumble: 2, int: 2, two: 3,
  safety: 3, fg: 3, td: 4, q1: 5, q3: 5, half: 5, ot: 5, final: 6 };
const NOBODY = { kick: 1, punt: 1, twomin: 1, q1: 1, q3: 1, half: 1, ot: 1, final: 1 };   // whole pictures: no team
const BREAKS = { q1: 1, q3: 1, half: 1 };
const NO_WHO = { downs: 1, nogood: 1, block: 1 };   // a team's sign without a player to look up
const SIGN_GAP = 20000;             // ms between two signs that are not points

function wantSign(g, kind, team, who) {
  if (!hits.on || g.id !== mainId || (!team && !NOBODY[kind])) return false;
  const s = { kind: kind, team: team, who: who, rank: RANK[kind], id: g.id, at: Date.now(), asked: true };
  if (BREAKS[kind]) {
    hits.brk = s;
    return true;
  }
  if (hits.wait && RANK[kind] < hits.wait.rank) return false;
  hits.wait = s;
  if (team && !NOBODY[kind] && !NO_WHO[kind] && !(who && who.num)) {      // who it was: from the play-by-play
    s.asked = false;
    lookWho(s);
  }
  return true;
}

/** The break a game is in, as its status says: "End of 1st" -> q1, "End of 3rd" -> q3, "End of 2nd" / "Halftime"
 *  -> half (the feed writes the one and then the other); else null. */
function breakOf(g) {
  if (!g || g.state !== "in") return null;
  const d = String(g.detail || ""), last = String(g.last || "");
  if (/^end of (the )?1st/i.test(d) || (/^end period/i.test(last) && g.period === 1)) return "q1";
  if (/^end of (the )?3rd/i.test(d) || (/^end period/i.test(last) && g.period === 3)) return "q3";
  if (/half/i.test(d) || /^end of (the )?2nd/i.test(d) || /^end of half/i.test(last)) return "half";
  return null;
}

/** Where a kick (kick-off or punt) went, on the field's scale (0 = the away side's goal line, 100 = the home side's):
 *  { from, land, spot } for the film over the field, or null. by = the side that kicked; los = where it was kicked
 *  from (a punt: the line of scrimmage, the punter 12 yards behind it); yards = how far it went from there. */
function kickPath(by, los, yards, spot) {
  if ((by !== "away" && by !== "home") || typeof los !== "number" || !(yards >= 0) || typeof spot !== "number") return null;
  const dir = by === "away" ? 1 : -1, cut = (v) => Math.max(-4, Math.min(104, v));
  return { from: cut(los), land: cut(los + dir * yards), spot: spot };
}

/** Who made the play a sign is for, and what it was ("1 YD RUSH", "40 YD FG"), from the game's play-by-play: the
 *  scoreboard's "last play" has usually moved on to the officials' timeout by the time a score is seen, and it
 *  never carries a number. Three small requests while the sign's word is on screen: how many plays there are, the
 *  last few of them, and the player (for his number). Sets s.who when it finds him; s.asked when it is done. */
async function lookWho(s) {
  try {
    const base = "/v2/sports/football/leagues/" + LEAGUE + "/events/" + s.id + "/competitions/" + s.id + "/plays?limit=";
    const n = Number((await getJsonAny(LIST_HOSTS, base + "1")).count) || 0;
    if (!n) return;
    const per = 6, page = Math.ceil(n / per);
    let items = (await getJsonAny(LIST_HOSTS, base + per + "&page=" + page)).items || [];
    if (items.length < 4 && page > 1) {
      items = ((await getJsonAny(LIST_HOSTS, base + per + "&page=" + (page - 1))).items || []).concat(items);
    }
    const want = { big: /reception|rush/i, td: /touchdown/i, fg: /field goal/i, safety: /safety/i, two: /two.point|2.point|touchdown/i, int: /intercept/i,
      fumble: /fumble/i, sack: /sack/i }[s.kind];
    let play = null;
    for (let i = items.length - 1; i >= 0 && !play; i--) {
      const type = String((items[i].type && items[i].type.text) || "");
      if (want.test(type) && !(s.kind === "fg" && /missed|blocked/i.test(type)) &&
        !(s.kind === "big" && Number(items[i].statYardage) !== s.yards)) play = items[i];
    }
    if (!play) return;
    const order = { big: ["receiver", "rusher"], td: ["scorer", "rusher", "receiver"], fg: ["scorer", "kicker"], two: ["patScorer", "scorer"] }[s.kind] || [];
    const parts = play.participants || [];
    let ref = "";
    for (let k = 0; k < order.length && !ref; k++) {
      for (let i = 0; i < parts.length && !ref; i++) {
        if (parts[i].type === order[k] && parts[i].athlete) ref = String(parts[i].athlete.$ref || "");
      }
    }
    let who = null;
    if (ref) {
      const a = await getJson(ref.replace(/^http:/, "https:").split("?")[0]);
      const name = String(a.lastName || a.displayName || "").toUpperCase().replace(/[^A-Z0-9 -]/g, "");
      if (name) who = { num: String(a.jersey || ""), name: name, first: String(a.firstName || "").charAt(0).toUpperCase() };
    }
    if (!who) who = whoOf(s.kind === "big" ? "td" : s.kind, { text: play.text });   // a turnover, a sack: the name in the play's own words
    if (!who) return;
    if (s.who && s.who.what && !who.what) who.what = s.who.what;     // (a big play's "34 YD RUN" is already known)
    const m = /(\d+)\s*Yd\.?\s*([A-Za-z]+)/.exec(String(play.shortText || ""));
    if (m && (s.kind === "td" || s.kind === "fg")) {
      const w = m[2].toLowerCase();
      who.what = m[1] + " YD " + (w === "field" ? "FG" : w === "pass" ? "PASS" : w === "rush" || w === "run" ? "RUSH" : "RETURN");
    }
    s.who = who;
  } catch (err) {
    // a name is a bonus: never in the way of the scores
  } finally {
    s.asked = true;
  }
}

/** The player a sign should name: { num, name } or null. The play's text says who did what ("... pass short right
 *  to T.Kelce for 12 yards, TOUCHDOWN"); the feed's list of the play's players gives the number and the full name.
 *  (Only what the bar's small JavaScript engine is known to read: regular expressions as literals, no quotes in them.) */
function whoOf(kind, lp) {
  try {
    const list = (lp && lp.athletesInvolved) || [];
    const text = String((lp && lp.text) || "");
    // a name in a play's text: "T.Kelce", "Dj.Moore"; after "by" there may be the team first: "KC-T.McDuffie"
    const last = (m) => (m ? m[m.length - 1] : null);
    let name = null;
    if (kind === "int") name = last(/INTERCEPTED by\s*([A-Z]+-)?[A-Z][a-z]?[a-z]?\.\s?([A-Z][A-Za-z-]+)/.exec(text));
    else if (kind === "fumble") name = last(/RECOVERED by\s*([A-Z]+-)?[A-Z][a-z]?[a-z]?\.\s?([A-Z][A-Za-z-]+)/i.exec(text));
    else if (kind === "sack") name = last(/sacked[^()]*\(\s*(sack split by\s*)?[A-Z][a-z]?[a-z]?\.\s?([A-Z][A-Za-z-]+)/.exec(text));
    else if (kind === "fg") name = last(/[A-Z][a-z]?[a-z]?\.\s?([A-Z][A-Za-z-]+)\s+\d+ yard field goal/.exec(text));
    else {                                       // points: the receiver of a pass, else whoever carried the ball
      const seg = text.split("TOUCHDOWN")[0].split("PENALTY on")[0];
      name = last(/INTERCEPTED by\s*([A-Z]+-)?[A-Z][a-z]?[a-z]?\.\s?([A-Z][A-Za-z-]+)/.exec(seg)) ||
        last(/RECOVERED by\s*([A-Z]+-)?[A-Z][a-z]?[a-z]?\.\s?([A-Z][A-Za-z-]+)/.exec(seg)) ||
        last(/pass[^.]*? to [A-Z][a-z]?[a-z]?\.\s?([A-Z][A-Za-z-]+)/.exec(seg)) ||
        last(/[A-Z][a-z]?[a-z]?\.\s?([A-Z][A-Za-z-]+)/.exec(seg));
    }
    const plain = (str) => String(str || "").toLowerCase().replace(/[^a-z]/g, "");
    const family = (full) => {                   // "Patrick Mahomes II" -> "Mahomes"
      const parts = String(full || "").split(" ").filter((w) => w && ["Jr.", "Jr", "Sr.", "Sr", "II", "III", "IV", "V"].indexOf(w) === -1);
      return parts.length > 1 ? parts.slice(1).join(" ") : parts.join(" ");
    };
    let pick = null;
    for (let i = 0; i < list.length && !pick; i++) {
      const fam = plain(family(list[i].displayName || list[i].fullName || list[i].shortName));
      // without a name from the text: the first player listed - but only for points (for a sack or a turnover the
      // first one listed is the man it happened to)
      if (name ? fam && fam === plain(name) : i === 0 && RANK[kind] >= RANK.two) pick = list[i];
    }
    if (!pick && !name) return null;
    const shown = pick ? family(pick.displayName || pick.fullName || pick.shortName) || name : name;
    // the initial of his first name: from the list, else as the play's text writes him ("J.Goff")
    let first = pick ? String(pick.displayName || pick.fullName || pick.shortName || "").charAt(0) : "";
    if (!first && name) {
      const at = text.indexOf("." + name) !== -1 ? text.indexOf("." + name) : text.indexOf(". " + name);
      const head = at > 0 ? /([A-Z])[a-z]?[a-z]?$/.exec(text.slice(0, at)) : null;
      if (head) first = head[1];
    }
    return { num: pick ? String(pick.jersey || "") : "", name: String(shown || "").toUpperCase().replace(/[^A-Z0-9 -]/g, ""),
      first: /[A-Za-z]/.test(first) ? first.toUpperCase() : "" };
  } catch (err) {
    return null;                                 // a name is a bonus: never in the way of the scores
  }
}

const BIG_YARDS = 20;                // a gain this long by pass or run gets the player's card

/** How many yards a play made: the feed's number, else the play's own words ("for 12 yards", "for no gain"). */
function playYards(lp) {
  const n = Number(lp && lp.statYardage);
  if (lp && lp.statYardage !== undefined && lp.statYardage !== null && !isNaN(n)) return n;
  const text = String((lp && lp.text) || "");
  if (/for no gain/i.test(text)) return 0;
  const m = /for (-?\d+) yards?/i.exec(text);
  return m ? Number(m[1]) : null;
}

// ---------- every play, in a word: over the clock for three seconds, in the colour of the team it was for ----------
// "Pass" over "+12", "Run" over "-2", "Pass" over "Inc", "Sack" over "-8" (the defence's colour), "Punt" over its
// length, "Flag" over the yards it cost (the colour of the team flagged), "FG" over "Miss". The yards are green when
// the play made a first down. Touchdowns, field goals, turnovers and kick-offs have their own signs and films;
// timeouts, the two-minute warning and the ends of quarters have their own words already: none of those here.
const WORD_MS = 3000;

function playWord(g, before, lp) {
  const type = String(g.last || "").toLowerCase(), text = String((lp && lp.text) || "");
  if (!type || /touchdown|field goal good|safety|interception|opponent|kickoff|timeout|end |end of|two-minute|extra point|two-point|coin toss/.test(type)) return null;
  const off = before.poss || g.poss, def = off === "away" ? "home" : off === "home" ? "away" : null;
  const y = playYards(lp);
  const ys = (n) => (n > 0 ? "+" + n : String(n));
  const first = (n) => n !== null && before.distance > 0 && n >= before.distance && /^1st/.test(g.down_text) && g.poss === off;
  if (/penalty/.test(type)) {
    const m = /PENALTY on ([A-Z]{2,3})-[^,]*, [^,]*, (\d+) yards?/.exec(text);
    const by = m ? sideOf(m[1], g) || off : off;
    return by ? { a: "Flag", b: m ? "-" + m[2] : "", by: by } : null;
  }
  if (/sack/.test(type)) return def ? { a: "Sack", b: y !== null ? ys(y) : "", by: def } : null;
  if (!off) return null;
  if (/incompletion/.test(type)) return { a: "Pass", b: "Inc", by: off };
  if (/pass reception|^pass$/.test(type)) return { a: "Pass", b: y !== null ? ys(y) : "", by: off, first: first(y) };
  if (/rush/.test(type)) {
    if (/ kneels/i.test(text)) return { a: "Kneel", b: "", by: off };
    return { a: "Run", b: y !== null ? ys(y) : "", by: off, first: first(y) };
  }
  if (/punt/.test(type)) {
    if (/blocked/i.test(type + text)) return { a: "Punt", b: "Block", by: off };
    const m = /punts? (\d+) yards?/.exec(text);
    return { a: "Punt", b: m ? m[1] : "", by: off };
  }
  if (/field goal missed|missed field goal/.test(type)) return { a: "FG", b: "Miss", by: off };
  if (/blocked field goal/.test(type)) return { a: "FG", b: "Block", by: off };
  if (/fumble/.test(type)) return { a: "Fumb", b: y !== null ? ys(y) : "", by: off };
  if (/spike/i.test(type + text)) return { a: "Spike", b: "", by: off };
  return null;
}

/** Two looks at a game -> at most one sign. */
function spot(before, g, lp) {
  if (!before || before.state !== "in") return;
  if (g.state === "post" && !off(g)) return wantSign(g, "final", null, null);        // the final whistle
  if (g.state !== "in") return;
  const brk = breakOf(g);
  if (brk && brk !== breakOf(before)) wantSign(g, brk, null, null);                // END OF Q1 / Q3, HALFTIME
  if (before.period === 4 && g.period > 4) return wantSign(g, "ot", null, null);      // into overtime
  const play = (g.last + " " + String((lp && lp.text) || "")).toLowerCase();
  const sides = [["away", "as"], ["home", "hs"]];
  for (let i = 0; i < 2; i++) {
    const gain = g[sides[i][1]] - before[sides[i][1]], team = g[sides[i][0]];
    const kind = gain >= 6 ? "td" : gain === 3 ? "fg" : gain === 2 ? (/safety/.test(play) ? "safety" : "two") : null;
    if (kind) return wantSign(g, kind, team, whoOf(kind, lp));
  }
  if (!g.play || g.play === before.play) return;
  if (/kickoff/.test(g.last.toLowerCase())) {    // a kick-off: the film, the ball's way over the field, and after it
    const has = g.poss ? g[g.poss] : null;       // who has the ball and where
    const who = has && g.ball ? { name: has + " BALL", what: "AT " + g.ball, team: has } : null;
    // "C.Santos kicks 65 yards from CHI 35 to DET 0. J.Williams to DET 28 for 28 yards": on the field's scale
    // (0 = the away side's goal line, 100 = the home side's) from where, to where, and where the ball is now
    const kt = String((lp && lp.text) || "");
    const m = /kicks (\d+) yards from ([A-Z]+) (\d+)/.exec(kt);
    if (who && m && typeof g.spot === "number") {
      const right = sideOf(m[2], g) !== "home";  // kicked by the away side: towards the right
      const from = right ? Number(m[3]) : 100 - Number(m[3]);
      who.kick = { from: from, land: Math.max(-4, Math.min(104, from + (right ? 1 : -1) * Number(m[1]))), spot: g.spot };
    } else if (who) {
      // college: "#46 B.Doane kickoff 65 yards to the UNT00, Touchback" - no "from": the side that kicked is the one
      // without the ball now, from its own 35
      const c = /kick(?:s|off|ed)?\s+(\d+)\s+yards?/i.exec(kt), by = g.poss === "away" ? "home" : g.poss === "home" ? "away" : null;
      if (c && by) who.kick = kickPath(by, by === "away" ? 35 : 65, Number(c[1]), g.spot);
    }
    return wantSign(g, "kick", null, who);
  }
  const lpText = String((lp && lp.text) || ""), kindNow = String(g.last || "").toLowerCase();
  const sideAcross = (side) => (side === "away" ? "home" : side === "home" ? "away" : null);
  if (/two.?minute/.test(kindNow)) return wantSign(g, "twomin", null, null);        // the two-minute warning
  // 12/05 (live, UCLA-IU: a punt return with a penalty on it was never announced): the feed may tag a punt with a
  // flag as the penalty, or move on to the next timeout before the punt is ever its last play. So: a punt is also a
  // play whose text says "punt(s) N yards", and the ball changing hands after a fourth down with nothing seen that
  // says why is taken as a punt too (the PUNT film and who has the ball now, without the flight).
  const puntText = /\bpunts?\s+\d+\s+yards?/i.test(lpText) && !/touchdown/i.test(lpText);
  const unexplained = before.poss && g.poss && before.poss !== g.poss && before.period === g.period &&
    /^4th/i.test(String(before.down_text || "")) && !/punt|kick|intercept|fumble|field goal|touchdown|safety|downs|rush|sack|pass/.test(play);
  if ((/punt/.test(kindNow) && !/touchdown/.test(kindNow)) || puntText || unexplained) {
    // A punt: BLOCKED (the colour of the side that blocked it), else the PUNT film, the ball's flight from the line
    // of scrimmage to where it came down and back to where the next play starts, and who has it now
    if (/block/.test(kindNow + " " + lpText.toLowerCase())) {
      const by = sideAcross(before.poss);
      if (by && wantSign(g, "block", g[by], null)) g.word = null;
      return;
    }
    const has = g.poss ? g[g.poss] : null;
    const who = has && g.ball ? { name: has + " BALL", what: "AT " + g.ball, team: has } : null;
    const y = /punts?\s+(\d+)\s+yards?/i.exec(lpText);
    if (who && y) who.kick = kickPath(before.poss, before.spot, Number(y[1]), g.spot);
    else if (who && /punts?\s+\d*\s*yards?\s+to\s+(the\s+)?end zone|touchback/i.test(lpText)) {
      const by = before.poss;                    // into the end zone: from the line of scrimmage to the goal line
      if (typeof before.spot === "number" && by) who.kick = kickPath(by, before.spot, Math.abs((by === "away" ? 100 : 0) - before.spot), g.spot);
    }
    if (wantSign(g, "punt", null, who)) g.word = null;
    return;
  }
  if (/field goal/.test(kindNow) && /block/.test(kindNow + " " + lpText.toLowerCase())) {
    const by = sideAcross(before.poss);
    if (by && wantSign(g, "block", g[by], null)) g.word = null;
    return;
  }
  if (/field goal missed|missed field goal/.test(kindNow)) {
    const by = g.poss && g.poss !== before.poss ? g.poss : sideAcross(before.poss);      // the side that gets the ball
    if (by && wantSign(g, "nogood", g[by], null)) g.word = null;
    return;
  }
  if (/^4th/i.test(String(before.down_text || "")) && before.poss && g.poss && g.poss !== before.poss &&
      (/^(rush|sack|pass|pass reception|pass incompletion|turnover on downs)$/.test(kindNow) || /downs/.test(kindNow)) &&
      !/intercept|fumble|punt|field goal|kick|touchdown/.test(play)) {
    return wantSign(g, "downs", g[g.poss], null);  // a stop on fourth down: the ball goes over
  }
  const has = g.poss ? g[g.poss] : null, other = g.poss === "away" ? g.home : g.poss === "home" ? g.away : null;
  const yards = playYards(lp), kindOf = String(g.last || "").toLowerCase();
  if ((/pass reception/.test(kindOf) || kindOf === "rush") && yards >= BIG_YARDS && !/penalty|fumble|intercept/.test(play)) {
    const by = before.poss ? before[before.poss] : has;           // (who had the ball when the play began)
    const who = whoOf("td", lp);
    if (by && who) {
      who.what = yards + " YD " + (kindOf === "rush" ? "RUSH" : "PASS");
      wantSign(g, "big", by, who);
      if (hits.wait && hits.wait.kind === "big") hits.wait.yards = yards;
    }
    return;
  }
  if (/intercept/.test(play)) wantSign(g, "int", has, whoOf("int", lp));
  else if (/fumble/.test(play) && g.poss !== before.poss) wantSign(g, "fumble", has, whoOf("fumble", lp));
  else if (/sack/.test(play)) wantSign(g, "sack", other, whoOf("sack", lp));
}

/** A side's letters: the feed's abbreviation. The two sides of the all-star week are the build's AFC and NFC
 *  whatever the feed's abbreviation for them is, as long as one of their names begins with those letters. A name the
 *  build does not know stays as the feed gives it (a place of the play-offs still open is "TBD"). */
function abbrOf(c) {
  const team = (c && c.team) || {};
  const a = String(team.abbreviation || "");
  if (D.team[a]) return a;
  const names = [a, team.shortDisplayName, team.location, team.displayName];
  for (let i = 0; i < names.length; i++) {
    const m = /^\s*([AN]FC)(?![A-Za-z])/i.exec(String(names[i] || ""));
    if (m && D.team[m[1].toUpperCase()]) return m[1].toUpperCase();
  }
  return a;
}

/** "DET 35" -> 35 yards from DET's goal line, on the field's scale (0 = the away side's goal line); "50" -> 50. */
function spotOf(str, g) {
  const where = str.split(/\s+/).filter((part) => part);
  if (where.length === 2 && /^\d+$/.test(where[1])) {
    if (sideOf(where[0], g) === "away") return Number(where[1]);
    if (sideOf(where[0], g) === "home") return 100 - Number(where[1]);
  } else if (where.length === 1 && /^\d+$/.test(where[0])) {
    return Number(where[0]);
  }
  return null;
}

async function loadGame(id) {
  const e = await getJsonAny(GAME_HOSTS, GAME_PATH + id);
  const comp = e.competitions[0];
  const t = {};
  for (let i = 0; i < comp.competitors.length; i++) {
    t[comp.competitors[i].homeAway] = comp.competitors[i];
  }
  if (!t.away) t.away = {};                      // (a game whose sides the feed does not name yet)
  if (!t.home) t.home = {};
  const st = e.status || comp.status;
  const sit = comp.situation || {};
  const g = {
    id: id, away: abbrOf(t.away), home: abbrOf(t.home),
    as: parseInt(t.away.score, 10) || 0, hs: parseInt(t.home.score, 10) || 0,
    state: st.type.state, period: st.period || 0, clock: st.displayClock || "", detail: st.type.shortDetail || "",
    start: utc(e.date), rec_a: record(t.away), rec_h: record(t.home), rank_a: rankOf(t.away), rank_h: rankOf(t.home),
    down_text: sit.shortDownDistanceText || "", distance: sit.distance, redzone: !!sit.isRedZone,
    poss: null, spot: null,
    status: st.type.name || "", last: (sit.lastPlay && sit.lastPlay.type && sit.lastPlay.type.text) || "",
    to_a: sit.awayTimeouts, to_h: sit.homeTimeouts,          // timeouts each side has left (3 at the start of a half)
    ball: String(sit.possessionText || ""),                  // where the ball is, as the feed writes it: "DET 25"
    play: String((sit.lastPlay && sit.lastPlay.id) || ""), timeout_by: null, timeout_since: 0, at: Date.now(),
  };
  if (/timeout/i.test(g.last)) g.timeout_by = timeoutBy((sit.lastPlay && sit.lastPlay.text) || "", g.last, t);
  const has = String(sit.possession || "");     // who has the ball, and where it is (scores.situation)
  if (has && has === String(t.away.id || (t.away.team || {}).id)) g.poss = "away";
  if (has && has === String(t.home.id || (t.home.team || {}).id)) g.poss = "home";
  const where = (sit.possessionText || "").split(/\s+/).filter((part) => part);   // "DET 35": 35 yards from DET's goal line
  if (where.length === 2 && /^\d+$/.test(where[1])) {
    if (sideOf(where[0], g) === "away") g.spot = Number(where[1]);
    else if (sideOf(where[0], g) === "home") g.spot = 100 - Number(where[1]);
  } else if (where.length === 1 && /^\d+$/.test(where[0])) {                    // midfield is written as just "50"
    g.spot = Number(where[0]);
  }
  // The feed says THAT a timeout is on, not how long is left: we note when we first saw it and count down from the
  // usual two minutes. An estimate - and the feed itself runs 10-30 seconds behind the stadium. It ends the moment
  // the next play comes in.
  const before = games.get(id);
  // Where the side with the ball took it over (after a kick-off: where the return ended): the feed's drive says so
  // when it has one ("DET 25"); else the first look after the ball changed hands. Kept for as long as the same side
  // has it. Not known for a game first seen in the middle of a drive.
  const drive = ((sit.lastPlay || {}).drive || {}).start || {};
  const from = spotOf(String(drive.text || ""), g);
  if (from !== null && g.poss) g.driveFrom = from;
  else if (before && g.poss && before.poss === g.poss && before.period === g.period) g.driveFrom = before.driveFrom;
  else if (before && g.poss && before.state === "in" && before.poss !== g.poss && typeof g.spot === "number") g.driveFrom = g.spot;
  else g.driveFrom = null;
  if (g.timeout_by && g.state === "in") {
    g.timeout_since = before && before.play === g.play && before.timeout_since ? before.timeout_since : Date.now();
  }
  if (inBreak(g)) g.breakSince = (before && before.breakSince) || Date.now();
  setTick(g, before);                            // from where the shown clock counts down to this look's value
  const lp = sit.lastPlay || {};
  if (before && before.state === "in" && g.state === "in" && g.play && g.play !== before.play) {
    let w = null;
    try {
      w = playWord(g, before, lp);
    } catch (err) {
      w = null;                                  // a word is a bonus: never in the way of the scores
    }
    if (w) { g.word = w; g.wordAt = g.at; }
  } else if (before && before.play === g.play) {
    g.word = before.word; g.wordAt = before.wordAt;
  }
  if (isHalf(g)) g.half_since = g.half_since || (before && before.half_since) || Date.now();
  if (!before && followed(g)) gameIndex = 0;     // the followed team's game has just arrived: it is next
  if (!lastKnown[id] || lastKnown[id][0] !== g.state) {       // (kept for the next start, when it changes)
    lastKnown[id] = [g.state, g.start, keptOf(g)];
    lastDirty = true;
  }
  try {
    spot(before, g, lp);
  } catch (err) {
    report("sign", err);                         // a sign is a bonus: never in the way of the scores
  }
  games.set(id, g);
}

/** "OT", then "2OT", "3OT"... (college games go on overtime after overtime) */
function otName(period) {
  return period > 5 ? (period - 4) + "OT" : "OT";
}

function isHalf(g) {
  return g.state === "in" && /half/i.test(g.detail);
}

/** Postponed or cancelled: it will not be played as listed. */
function off(g) {
  return /POSTPON|CANCEL|FORFEIT/.test(g.status);
}

/** In the last hour before its kick-off. */
function soon(g) {
  return g.state === "pre" && !off(g) && g.start - Date.now() <= SOON_MS;
}

function isOn(g) {
  return g.state === "in" || soon(g);
}

/** Being played right now (not before, after, or in a break). */
function playing(g) {
  return g.state === "in" && !inBreak(g);
}

/** Halftime, the end of a quarter, a delay: the game is on but nothing happens. The feed marks it in its status
 *  ("STATUS_HALFTIME", "STATUS_END_PERIOD", "STATUS_DELAYED"...) or only as the last play ("End Period"). */
function inBreak(g) {
  if (g.state === "post" || g.state === "pre") return /DELAY|SUSPEND/.test(g.status) && g.state !== "post";
  return g.status !== "STATUS_IN_PROGRESS" || /^end /i.test(g.last) || /half/i.test(g.detail);
}

function followed(g) {
  return TEAMS.indexOf(g.away) !== -1 || TEAMS.indexOf(g.home) !== -1;
}

/** How long a game's data stays good. */
function goodFor(g) {
  if (g.state === "in") {
    if (!scoresUp) return 30000;
    if (g.id === mainId || g.id === onScreen) return 2000;       // the game on show: every two seconds
    // The others, while the app stays on a game: once a minute. The bar asks one thing at a time, and on a Sunday
    // with nine games on at once the others would fill the line and the game on show would wait for its turn.
    const main = games.get(mainId);
    return main && main.state === "in" ? 60000 : 8000;
  }
  // about to start, or due and the feed still says "to come": looked at often, so that the start is seen at once
  if (g.state === "pre" && scoresUp && !off(g) && g.start - Date.now() < 120000 && Date.now() - g.start < 1800000) return 10000;
  if (g.state !== "post" && Math.abs(g.start - Date.now()) < 4 * 3600000) return 60000;
  return g.state === "post" ? 1800000 : 600000;
}

/** The game that most needs a fresh look, or null. */
function staleGame(now) {
  let pick = null, worst = -1, first = null;
  const round = allSeen();
  for (let i = 0; i < gameIds.length; i++) {
    const id = gameIds[i];
    const f = fetched.get(id);
    if (f && now < f.hold) continue;
    const g = games.get(id);
    let late;
    if (!g && i >= weekN) late = 0;              // the next seven days, never seen: when nothing else needs a look
    else if (!g) {                               // never seen: before the games that are only due again, the ones
      if (!first) first = firstLooks(now);       // most likely being played first (firstLooks)
      late = 1e12 + first[i];
    } else {
      late = now - f.at - goodFor(g);
      if (late < 0) continue;
      if (followed(g)) late += 1e9;
      // the game the app stays on and the one on screen come first - but not while the first round is still running:
      // then every game not seen yet goes before them (each look at them would hold all the others up)
      if ((id === mainId || id === onScreen) && round) late += 3e12;
    }
    if (late > worst) {
      worst = late;
      pick = id;
    }
  }
  return pick;
}

feeds.push(async (now) => {
  if (!scoresWanted || now < netPause) return false;
  if (!lastRead) {                               // what the last run knew of the week's games (the bar's own storage: quick)
    lastRead = true;
    const kept = await call("GET", "storage/read?path=/ext/data/week.json");
    try {
      const old = JSON.parse(kept.text);
      if (kept.ok && old && old.st && Date.now() - old.at < 7 * 86400000) lastKnown = old.st;
      if (COLLEGE && kept.ok && old && old.ids && old.list && old.team === TEAMS[0] && Date.now() - old.list < 6 * 3600000) {
        gameIds = old.ids;                       // (college: the thirty requests of the list are not made again)
        weekN = old.wk || old.ids.length;
        listAt = old.list;
        listLoaded = true;
        listDue = old.list + 6 * 3600000;
        if (!roundUntil) roundUntil = Date.now() + 45000;
      }
    } catch (e) {
      // nothing kept
    }
    try {
      if (listLoaded && !keptUsed) useKept();
    } catch (e) {
      // nothing kept
    }
  }
  if (lastDirty && now >= keepDue && allSeen()) {
    keepDue = now + 60000;
    keepWeek();
  }
  if (now >= listDue) {
    listDue = now + (gameIds.length ? 600000 : 0);                  // if it fails: again after the pause
    await loadList();
    if (listLoaded && !keptUsed) useKept();
    listDue = Date.now() + 6 * 3600000;
    return true;
  }
  if (listLoaded && gameIds.length && teamKey(TEAMS[0]) && mineFor !== TEAMS[0] + gameIds[0]) {       // which of the week's games is the followed team's (not asked for a team the league does not know)
    mineFor = TEAMS[0] + gameIds[0];
    mineIds = null;
    let ids = [];
    try {
      const got = await getJsonAny(LIST_HOSTS, "/v2/sports/football/leagues/" + LEAGUE + "/teams/" + teamKey(TEAMS[0]) + "/events?limit=" + (COLLEGE ? 25 : 5));
      const items = got.items || [];
      for (let i = 0; i < items.length; i++) {
        const m = /\/events\/(\d+)/.exec(items[i].$ref || "");
        if (m && gameIds.indexOf(m[1]) !== -1) ids.push(m[1]);
      }
    } catch (err) {
      ids = [];                                  // not to be had: the first game that is on, as it comes
    }
    mineIds = ids;
    return true;
  }
  const id = staleGame(now);
  if (!id) return seasonFeed(now);               // no game needs a look: is the season over?
  fetched.set(id, { at: (fetched.get(id) || { at: 0 }).at, hold: 0 });
  await loadGame(id);
  // (the game on show: its two seconds count from when it was asked for, not from when the answer had come - but
  // a slow answer still leaves the line free for a second, for the other games)
  fetched.set(id, { at: id === mainId || id === onScreen ? Math.max(now, Date.now() - 1000) : Date.now(), hold: 0 });
  return true;
});

// ---------- when the season is over ----------
// Nothing on, nothing to come, and the last game days old (or no game at all): the app asks who won the title game
// (the list of the postseason's last week: one game, 250 bytes; then that game like any other) and, for the
// countdown, when the next regular season starts (700 bytes; not there until the league has set it).
//   up to 30 days after the title game:  the champions' banner - gilded: a gold trophy before a sunburst, the
//                                        winner's mark - taking turns with the title game's own strip
//   after that:                          "SEASON IS OVER / OFFSEASON", taking turns with the days to the kick-off
const CHAMP_MS = 30 * 86400000;
let season = null;                  // { win, names, year, game: { away, home, as, hs }, at: when the title game was played, kick: next season's start or 0 }
let seasonDue = 0, seasonAsked = false;

function seasonNow() {
  return Date.now();
}

function quiet() {
  if (!listLoaded) return false;
  const all = allGames();
  if (all.length < gameIds.length) return false; // not every game of the list has been read yet
  for (let i = 0; i < all.length; i++) {
    if (all[i].state !== "post" || Date.now() - all[i].start < 2 * 86400000) return false;
  }
  return true;
}

async function loadSeason() {
  const now = new Date(seasonNow());
  const year = now.getUTCFullYear() - (now.getUTCMonth() < 8 ? 1 : 0);          // the season whose title game is in February
  const base = "/v2/sports/football/leagues/nfl/seasons/";
  const list = await getJsonAny(LIST_HOSTS, base + year + "/types/3/weeks/5/events");
  const m = /\/events\/(\d+)/.exec((((list.items || [])[0]) || {}).$ref || "");
  if (!m) return null;
  const e = await getJsonAny(GAME_HOSTS, GAME_PATH + m[1]);
  const comp = e.competitions[0], st = e.status || comp.status, c = comp.competitors;
  if (st.type.state !== "post" || c.length !== 2) return null;
  const s0 = parseInt(c[0].score, 10) || 0, s1 = parseInt(c[1].score, 10) || 0, w = s0 >= s1 ? 0 : 1;
  const side = (which) => c[c[0].homeAway === which ? 0 : 1];
  const clean = (name) => String(name || "").toUpperCase().replace(/[^A-Z0-9 ]/g, "");
  const got = { win: c[w].team.abbreviation, year: year, at: utc(e.date), kick: 0,
    names: [clean(c[w].team.name), clean(c[w].team.location), c[w].team.abbreviation],     // as the feed writes them
    game: { away: side("away").team.abbreviation, home: side("home").team.abbreviation,
      as: parseInt(side("away").score, 10) || 0, hs: parseInt(side("home").score, 10) || 0 } };
  try {
    got.kick = utc((await getJsonAny(LIST_HOSTS, base + (year + 1) + "/types/2")).startDate);
  } catch (err) {
    // the next season is not in the feed yet: no countdown
  }
  return got;
}

// College (12/05): no champions' banner, only the countdown - "SEASON IS OVER / OFFSEASON" and the days to the next
// season's first Saturday, from the end of the bowls to the kick-off. The feed's season (1.3 KB a type) says when the
// regular season starts (its Week 0 Saturday: 23 Aug 2025, 22 Aug 2026) and when the postseason ends. A season the
// feed has not set up yet (it does so about 1 February) gets the fourth Saturday of August, which Week 0 has been
// every year since 2022 - from 2027 the Thursday before it. In the season itself (a week without our games is not the
// end of it) there is nothing to show.
async function loadCollegeSeason() {
  const now = seasonNow(), y = new Date(now).getUTCFullYear();
  const base = "/v2/sports/football/leagues/college-football/seasons/";
  const at = async (year, type, key) => {
    try {
      return utc((await getJsonAny(LIST_HOSTS, base + year + "/types/" + type))[key]) || 0;
    } catch (err) {
      if (/404/.test(String(err))) return 0;     // not in the feed (yet)
      throw err;                                 // no answer: asked again later, nothing decided on a guess
    }
  };
  let kick = await at(y, 2, "startDate");
  if (kick && now >= kick) return null;          // this year's season has started: on, or its bowls
  // last year's bowls first (12/05: asked even when this year's start is already known - were the feed to set up the
  // new season before the title game, the countdown would have come in the middle of the bowls)
  const over = await at(y - 1, 3, "endDate");
  if (!over || now < over) return null;
  if (!kick) {
    let d = 1;
    while (new Date(Date.UTC(y, 7, d)).getUTCDay() !== 6) d++;
    // the fourth Saturday of August, midnight on the west coast; from 2027 the Thursday before it, the NCAA's new
    // first day for everyone (12/05: Week 0 folded into Week 1)
    kick = Date.UTC(y, 7, d + 21 - (y >= 2027 ? 2 : 0), 7);
  }
  return { win: "", names: ["", "", ""], year: y - 1, at: 0, kick: kick, game: null };
}

/** Asked for when the games need nothing (see the feed above). */
async function seasonFeed(now) {
  if (now < seasonDue || !quiet()) return false;
  seasonDue = now + 600000;                      // if it fails: again in ten minutes, without the whole app backing off
  try {
    season = COLLEGE ? await loadCollegeSeason() : await loadSeason();
    seasonDue = Date.now() + 6 * 3600000;
  } catch (err) {
    report("season", err);
  }
  seasonAsked = true;
  return true;
}

/** What the carousel shows while the season is out, or null: not games but pages, each a "game" with a `kind`. They
 *  take turns like the games do, with the same blind between them.
 *    the champions' banner <-> the title game, in the same gold   (for 30 days after the title game)
 *    "SEASON IS OVER / OFFSEASON" <-> the days to the kick-off    (after that; the countdown once the date is known) */
function seasonItems() {
  if (!season || !quiet()) return null;
  const now = seasonNow(), page = (kind) => ({ id: kind, kind: kind, state: "post", away: "", home: "", start: 0 });
  if (now - season.at < CHAMP_MS) return [page("champ"), page("title")];
  return season.kick > now ? [page("off"), page("kick")] : [page("off")];
}

let champFirst = 0;                 // when the champions' banner was first shown

/** Whole days from today on the bar's clock to the day a season starts. The feed writes that day at 07:00 UTC
 *  (midnight on the west coast), so its UTC date is the day itself. 12/05: counted in hours and rounded up, the
 *  east and the middle of the country saw one day more every night from midnight to 2 or 3 am. */
function daysTo(at) {
  return Math.floor(at / 86400000) - Math.floor((seasonNow() + zoneMs) / 86400000);
}

/** One of those pages. */
function seasonEls(g, p) {
  if (g.kind === "champ") {
    // The banner is one animation the bar plays by itself: first a gold plate over everything, then
    // see-through where the winner goes - its mark at the left, on a dim glow so that the gold leads, and under the
    // word its name as the feed writes it (the nickname; if that is too long for the room, the city; else the letters).
    // The hit opens the banner the first time only (for the six seconds of that first visit); after that the
    // gilded scene with a sweep of gold light across it (12/04: the hit came back every ten seconds).
    const els = [], now = Date.now();
    if (!champFirst) champFirst = now;
    const first = now - champFirst < 7000;
    cap(els, p + "ta", season.win, "a", false, true);
    els.push({ id: p + "ch", type: "animation", path: "animations/champ.anim", x: 0, y: 0, align: "top_left", loop: !first,
      section: first ? "first" : "again", timeout: STILL, z_index: 6, _w: 72 });
    let name = season.names[2];
    for (let i = 1; i >= 0; i--) if (season.names[i] && smallWidth(season.names[i]) <= 42) name = season.names[i];
    els.push(text(p + "m1", name, "small", 36, 7, "#FFE9A8FF", "top_mid", 5));         // (under the plate)
    return els;
  }
  if (g.kind === "title") {
    // The title game, dressed like the banner: both marks, the winner's score in gold and the loser's in dull gold,
    // under an animation with the same gold lines, FINAL in gold and stars round the winner's score (champ2.anim).
    const t = season.game, awayWon = t.as >= t.hs, els = [];
    cap(els, p + "ta", t.away, "a", awayWon, true);
    cap(els, p + "th", t.home, "h", !awayWon, true);
    els.push({ id: p + "ch", type: "animation", path: "animations/champ2.anim", x: 0, y: 0, align: "top_left", loop: true,
      section: awayWon ? "away" : "home", timeout: STILL, z_index: 6, _w: 72 });
    const room = rooms(t);
    els.push(scoreEl(p + "sa", String(t.as), centred(digitsWidth(String(t.as)), room[0], true), 7, awayWon ? "g" : "l", 5),
      scoreEl(p + "sh", String(t.hs), centred(digitsWidth(String(t.hs)), room[1], false), 7, awayWon ? "l" : "g", 5));
    return els;
  }
  if (g.kind === "kick") return countdownEls(p, daysTo(season.kick), "KICKOFF");
  return [image(p + "cd", "images/card_off.png", 0, 0, 0, 72)];
}

/** The days to the next season (12/04): the number large in warm white, "DAYS TO / KICKOFF" beside it, over a
 *  dark night with lights glowing in from the top corners and a little grass (animations/season.anim). */
function countdownEls(p, days, what) {
  // 12/05: our own upright digits (D.cd), exactly as tall as the two lines of words beside them - rows 2-12 - with
  // no offset shadow: the bar's extra_large digits sat a row high and their shadow made them look crooked.
  days = Math.max(1, days);
  const num = String(days), one = days === 1 ? "DAY TO" : "DAYS TO", keys = "abcdefghijk";
  const lines = ["", "", "", "", "", "", "", "", "", "", ""];
  for (let i = 0; i < num.length; i++) {
    const d = num.charCodeAt(i) - 48, w = D.cd.w[d], glyph = D.cd.r[d];
    for (let y = 0; y < 11; y++) {
      for (let x = w - 1; x >= 0; x--) lines[y] += glyph[y] >> x & 1 ? keys[y] : ".";
      if (i < num.length - 1) lines[y] += ".";
    }
  }
  const nw = lines[0].length, tw = Math.max(smallWidth(one), smallWidth(what));
  const x0 = 36 - ((nw + 4 + tw) >> 1), x1 = x0 + nw + 4;
  let data = "! XPM2\n" + nw + " 11 12 1\n. c none\n";
  for (let y = 0; y < 11; y++) data += keys[y] + " c " + D.cd.t[y] + "\n";
  return [{ id: p + "bg", type: "animation", path: "animations/season.anim", x: 0, y: 0, align: "top_left", loop: true,
    section: "default", timeout: STILL, z_index: 0, _w: 72, _solid: true },
  { id: p + "m1", type: "xpmbitmap", x: x0, y: 2, align: "top_left", timeout: STILL, z_index: 3, data: data + lines.join("\n") },
  text(p + "m2", one, "small", x1, 0, "#C9D4E4FF", "top_left", 3),
  text(p + "m3", what, "small", x1, 6, WHITE, "top_left", 3)];
}

function allGames() {
  const all = [];
  for (let i = 0; i < gameIds.length; i++) {
    const g = games.get(gameIds[i]);
    if (g) all.push(g);
  }
  return all;
}

const byStart = (a, b) => a.start - b.start || (a.id < b.id ? -1 : 1);

/** What the strip cycles through as one page among others (see the top of part 2). */
function playlist() {
  const out = seasonItems();                     // the season is out: the banner / the offseason card, not last games
  if (out) return out;
  let all = allGames();
  const rank = (g) => TEAMS.findIndex((t) => t === g.away || t === g.home);
  const mine = all.filter(followed).sort((a, b) => rank(a) - rank(b) || byStart(a, b));
  const mineOn = mine.filter(isOn).sort((a, b) => (b.state === "in") - (a.state === "in"));
  if (mineOn.length) return [mineOn[0]];
  if (onlyMine && mine.length) all = mine;
  const on = all.filter(isOn).sort(byStart);
  if (on.length) return on;
  return mine.concat(carousel(null).filter((g) => mine.indexOf(g) === -1));
}

/** The carousel away from game `home`: the other games that are on, the finished ones, the ones to come. */
function carousel(home) {
  const out = seasonItems();
  if (out) return out;
  const all = allGames().filter((g) => !home || g.id !== home.id);
  return all.filter(isOn).sort(byStart)
    .concat(all.filter((g) => g.state === "post").sort(byStart))
    .concat(all.filter((g) => g.state === "pre" && !soon(g)).sort(byStart));
}

// ---------- the start: the name, then LOADING, then the strip ----------
// After the author's mark the app shows its name, then a page that says it is waiting: the word LOADING over the
// line of the hour before a game, its light running. That page stays until the game the app will stay on is known
// and has been looked at - the followed team's if it is on, else the first one found on - or until it is clear
// that nothing is on (the games come in the order of their starts: once every game between the last one found
// over and the first one found still to come has been looked at, none is being played) and the carousel can
// begin. Not for the whole week: the other games come in behind the strip. Until then no game is shown, not
// the followed team's finished one either, and no control but Back does anything.
// The same page is a place in the round the knob turns through, for as long as games are still coming in: the games
// that are in, then LOADING - the place of the ones still to come, with how many of the week's games have been
// looked at. A game that arrives takes its place before it; whoever stands on LOADING at that moment gets that
// game. When the whole week is in, the page is gone. (Only where the strip is the whole app.)
const NAME_MS = 1000;               // how long the name stands before LOADING takes its place
const LOADPAGE = { id: "load", kind: "load", state: "pre", away: "", home: "", start: 0 };
let nameSince = 0, startDone = false;

/** A game that has not been looked at may still be one that is being played. (One that was over when the app last
 *  ran is over, and one that was more than an hour from its start then and still is cannot be on: neither need be
 *  waited for.) */
function bandOpen() {
  const n = weekN, now = Date.now();
  let lo = -1, hi = n;
  for (let i = 0; i < n; i++) {
    const g = games.get(gameIds[i]), k = lastKnown[gameIds[i]];
    const st = g ? (g.state === "post" ? "post" : g.state === "pre" && !isOn(g) ? "pre" : "")
      : k ? (k[0] === "post" ? "post" : k[0] === "pre" && k[1] - now > SOON_MS ? "pre" : "") : "";
    if (st === "post") lo = i;
    else if (st === "pre" && hi === n) hi = i;
  }
  for (let i = lo + 1; i < hi; i++) if (!games.get(gameIds[i])) return true;
  return false;
}

function startReady() {
  if (startDone) return true;
  if (!roundUntil) return false;                 // which games there are is not known yet
  if (allSeen()) startDone = true;
  else if (!mineToCome() && (firstOn() || !bandOpen())) startDone = true;
  return startDone;
}

function loadEls(p) {
  // the app's name in bold, a slow light crossing it every 1.8 s (animations/name.anim; 12/04: the name in faint
  // small letters, then LOADING in grey - two pages, like a placeholder)
  // (rows 0-8: 12/05 one row up, so that a dark row is left between the tails of p, g, y and the count under it)
  const els = [{ id: p + "e", type: "animation", path: "animations/name.anim", x: 36 - (D.nameW >> 1), y: 0, align: "top_left",
    loop: true, section: "default", timeout: STILL, z_index: 3, _w: D.nameW }];
  if (roundUntil && weekN) {
    let n = 0;
    for (let i = 0; i < weekN; i++) if (games.get(gameIds[i])) n++;
    els.push(text(p + "m2", n + " OF " + weekN, "small", 36, 8, FAINT, "top_mid"));
  }
  // (the line of the hour before a game, its light running)
  els.push(bar(p + "hb0", 4, 15, 64, 1, "#FFFFFF1C", 1),
    { id: p + "hfg", type: "animation", path: "animations/flow_g.anim", x: 4, y: 15, align: "top_left", loop: true,
      section: "n32", timeout: STILL, z_index: 2, _w: 64 });
  return els;
}

/** The game the app starts on and falls back to: the followed team's if it is on, else the first one on. */
function firstOn() {
  const on = allGames().filter(isOn).sort(byStart);
  const rank = (g) => TEAMS.findIndex((t) => t === g.away || t === g.home);
  const mine = on.filter(followed).sort((a, b) => rank(a) - rank(b) || (b.state === "in") - (a.state === "in"));
  if (mine[0]) return mine[0];
  if (on.length && listLoaded && gameIds.length && mineToCome()) return null;      // not before the followed team's game has been seen
  return on[0] || null;
}

// ---------- the game clock between two looks ----------
// The feed is looked at every two seconds or so, and its own clock is a staircase: while the clock of a game
// runs, the value the feed gives moves only every ten seconds or so, and with every play (watched on live games,
// 27 Nov 2026). Shown as it comes, the clock stands and jumps. So the strip counts it down itself, once a second -
// towards the feed's last value, never past it:
//   whenever the feed's value is below the shown one, the shown one counts down a second a second until it is
//     there, and waits there. So it never shows a time the feed has not given yet: when the clock is stopped it
//     stops on the feed's own value, it never has to go back up, and with no news it cannot run away;
//   it does not fall further behind the feed's value than TICK_LAG (TICK_LAG_LAST in a quarter's last minute,
//     where the seconds count most): a second and more beyond that, it skips to that distance;
//   it stands at the feed's value at once - in a break, while a timeout is shown, at a quarter's end, in a new
//     quarter, on a first look, and when the feed's value is above the shown one (time was put back).
// The price is that the shown clock runs up to TICK_LAG later than the feed's value while the clock runs.
// g.tick = { v: tenths of a second shown at t0, t0: from when it counts (ms), feed: the feed's value at this
// look - where it counts to } - set at every look (setTick). Whatever writes the clock reads clockText.
// TICK_LAG: one stair of the feed (ten seconds) and one gap between two looks (five) - with less, the shown clock
// would reach the feed's value and wait at every stair.
const TICK_LAG = 150, TICK_LAG_LAST = 80;         // tenths of a second

/** A game clock as the feed writes it ("7:42") in tenths of a second; null when it cannot be read. */
function clockTenths(str) {
  const parts = String(str || "").split(":");
  const v = parts.length > 1 ? parseInt(parts[0], 10) * 60 + parseFloat(parts[1]) : parseFloat(parts[0]);
  return v !== v ? null : Math.round(v * 10);   // (NaN: not a number)
}

function setTick(g, before) {
  const f = clockTenths(g.clock), now = g.at;
  g.tick = null;
  if (f === null) return;
  g.tick = { v: f, t0: now, feed: f };
  const k = before && before.tick && before.state === "in" && before.period === g.period ? before.tick : null;
  if (g.state !== "in" || inBreak(g) || timeoutLeft(g) > 0 || !k) return;
  const was = clockShown(before, now);                         // what stands on screen at this moment
  if (was <= f) return;                                        // there already (or time was put back): the feed's value
  const lag = f < 600 ? TICK_LAG_LAST : TICK_LAG;
  if (was - f >= lag + 10) g.tick.v = f + lag;                 // a second and more too far behind: from that distance, from now
  else if (was > k.feed) { g.tick.v = k.v; g.tick.t0 = k.t0; } // counting: on, in step
  else g.tick.v = was;                                         // it stood: from here, from now
}

/** The game's clock as the strip shows it at this moment, in tenths of a second; null when it cannot be read. */
function clockShown(g, at) {
  const k = g.tick;
  if (!k) return clockTenths(g.clock);
  const t = (at === undefined ? Date.now() : at) - k.t0;
  return Math.max(k.feed, k.v - 10 * Math.max(0, Math.floor(t / 1000)));
}

/** ... and as writing: the feed's own while it stands at the feed's value; else the same look ("7:41", "0:41"). */
function clockText(g) {
  const v = clockShown(g);
  if (!g.tick || v === g.tick.feed) return g.clock;
  const sec = Math.floor(v / 10);
  return Math.floor(sec / 60) + ":" + pad2(sec % 60);
}

// ---------- the strip (scores.elements_for) ----------
function mod(a, n) {
  return ((a % n) + n) % n;
}

// A team the build does not know (a place of the play-offs still open, an abbreviation that is new): the plain grey
// helmet for its picture; for its letters what the feed calls it, written here in the same tall capitals as the
// other teams' letters (D.tall: every letter's columns, bit y = row y of the 11; "w" the capitals, "n" the same
// three columns wide for a name they do not fit) - at most four letters, in the mark's 14 columns; and this light
// grey for the letters, its ends of the bottom line and its timeouts.
const GREY = "#C8CDD2";
const tallMade = {};

function teamColour(abbr) {
  return (D.team[abbr] || GREY) + "FF";
}

/** -> { s: the letters, w: the columns they take (0: none to write), data: their bitmap } */
function tallWord(abbr) {
  const s = String(abbr || "").toUpperCase().replace(/[^A-Z]/g, "").slice(0, 4);
  if (tallMade[s]) return tallMade[s];
  const made = tallMade[s] = { s: s, w: 0, data: "" };
  if (!s || !D.tall) return made;
  let glyphs = [], gaps = 0, w = 0;
  for (let narrow = 0; narrow < 2; narrow++) {
    const set = narrow ? D.tall.n : D.tall.w;
    glyphs = [];
    w = 0;
    for (let i = 0; i < s.length; i++) {
      glyphs.push(set[s.charAt(i)]);
      w += glyphs[i].length;
    }
    gaps = s.length - 1;                         // one dark column between two letters; too wide: the last one goes
    while (w + gaps > 14 && gaps > (narrow ? 0 : s.length - 2) && gaps > 0) gaps--;
    if (w + gaps <= 14) break;
  }
  const lines = [];
  for (let y = 0; y < 11; y++) {
    let line = "";
    for (let i = 0; i < glyphs.length; i++) {
      for (let x = 0; x < glyphs[i].length; x++) line += glyphs[i][x] >> y & 1 ? "a" : ".";
      if (i < gaps) line += ".";
    }
    lines.push(line);
  }
  made.w = w + gaps;
  made.data = "! XPM2\n" + made.w + " 11 2 1\n. c none\na c " + GREY + "\n" + lines.join("\n");
  return made;
}

/** One end of the strip: the glow in the team's colour (full, or dim for the team that lost) with the logo on it -
 *  one picture of 30 columns, made by the build from scores._tint_data and the 32 logos. The logo sits in its
 *  14 x 14 square, rows 1-14, and one that leaves an odd number of spare rows gets the extra row above it before
 *  and after a game (`low`), below it during one (scores._mark). With teamsAsText the picture carries the team's
 *  three letters in its colour instead of the logo. */
/** A team's letters as its pictures are named: "TA&M" -> "TAandM", "M-OH" -> "M_OH" (college). */
function fileOf(abbr) {
  return abbr.replace(/&/g, "and").replace(/-/g, "_");
}

function cap(els, id, abbr, side, strong, low) {
  const known = !!D.team[abbr], word = known ? null : tallWord(abbr);
  const letters = teamsAsText && (known || word.w > 0 || !!D.lettersOnly);   // (no name at all: the helmet stays)
  if (COLLEGE && known) {
    // (college: two pictures a team and end - the helmet over its letters, or the letters alone - each with the full
    // glow; the team that lost gets a see-through black over it. 265 schools: the bar installs a file at a time.)
    els.push(image(id, "images/team_" + fileOf(abbr) + "_" + side + (letters ? "t" : "") + ".png", side === "a" ? 0 : 42, 0, 0, 30),
      bar(id + "d", strong ? OFF : side === "a" ? 0 : 42, 0, 30, 16, "#00000090", 0));
    return;
  }
  const el = image(id, "images/team_" + (known ? fileOf(abbr) : "XXX") + "_" + side + (strong ? 1 : 0) + "_" +
    (letters ? "t" : "") + (low ? "l" : "u") + ".png", side === "a" ? 0 : 42, 0, 0, 30);
  els.push(el);
  if (known || !word.w) return;
  if (D.lettersOnly) {                           // (the build without pictures: under its helmet, in the small letters)
    els.push(text(id + "n", word.s.slice(0, 3), "small", side === "a" ? 7 : 65, 10, GREY + "FF", "top_mid", 1));
    return;
  }
  // its letters, on rows 2-12 like every team's; while the pictures are shown they wait off-screen
  els.push({ id: id + "n", type: "xpmbitmap", x: letters ? (side === "a" ? 0 : 58) + ((14 - word.w) >> 1) : OFF, y: 2,
    align: "top_left", timeout: T, z_index: 1, data: word.data });
}

// Each score sits in the middle of the room it really has: between its logo (as wide as that logo, or those letters,
// really are) and the middle block, which is centred on the screen and keeps columns 28-43 to itself (wide enough
// for "12:42", so the scores do not jump when the clock changes width). With an odd pixel to spare it goes on the
// logo's side on both halves, so the strip stays a mirror image of itself (scores._logo_span, _centred).
const MID = [28, 43];

function logoSpan(abbr, x0) {
  if (!D.team[abbr] && !D.lettersOnly) {         // the plain helmet fills its square; its letters are as wide as they are
    const word = tallWord(abbr);
    if (!teamsAsText || !word.w) return [x0, x0 + 13];
    const at = x0 + ((14 - word.w) >> 1);
    return [at, at + word.w - 1];
  }
  const d = D.logo[abbr] || D.logo.XXX, w = d[teamsAsText ? 1 : 0];
  // a logo stands where the build put it in its square (by its visual weight), letters in the middle
  const left = x0 + (!teamsAsText && d.length > 2 ? d[x0 === 0 ? 2 : 3] : (14 - w) >> 1);
  return [left, left + w - 1];
}

function centred(w, room, oddToTheRight) {
  const spare = room[1] - room[0] + 1 - w;
  if (spare < 0) return oddToTheRight ? room[0] : room[1] - w + 1;    // wider than its room: it keeps to its mark's side
  return room[0] + (spare >> 1) + (oddToTheRight ? spare % 2 : 0);
}

// [away score's room, home score's room]: at least one dark column next to the mark and two next to the middle block
// (12/04: with the clock at 10:00 and over, one column was all there was, and "10:30" ran into "10"). A score wider
// than that keeps to its mark's side (centred) and takes what it needs from the middle's side.
function rooms(g) {
  return [[logoSpan(g.away, 0)[1] + 2, MID[0] - 3], [MID[1] + 3, logoSpan(g.home, 58)[0] - 2]];
}

// The score in our own digits (the build makes them, 12/04: the bar's thin, slanting `normal` ones before): bold and
// upright, seven rows, five columns (the 1 three), one between two. A bitmap, each row its own colour of the tone:
// "w" the score (white to a warm white), "d" dimmed (the side that lost, the 0 - 0 before a game), "g" / "l" the
// title game's gold and dull gold. y = its top row.
const scoreMade = new Map();

function digitsWidth(s) {
  let w = s.length - 1;
  for (let i = 0; i < s.length; i++) w += D.sd.w[s.charCodeAt(i) - 48] || 5;
  return w;
}

function scoreEl(id, s, x, y, tone, z) {
  const key = s + tone;
  let data = scoreMade.get(key);
  if (!data) {
    const lines = ["", "", "", "", "", "", ""], keys = "abcdefg";
    for (let i = 0; i < s.length; i++) {
      const d = s.charCodeAt(i) - 48, w = D.sd.w[d], rows = D.sd.r[d];
      for (let r = 0; r < 7; r++) {
        for (let k = w - 1; k >= 0; k--) lines[r] += rows[r] >> k & 1 ? keys[r] : ".";
        if (i < s.length - 1) lines[r] += ".";
      }
    }
    data = "! XPM2\n" + lines[0].length + " 7 8 1\n. c none\n";
    for (let r = 0; r < 7; r++) data += keys[r] + " c " + D.sd.t[tone][r] + "\n";
    data += lines.join("\n");
    if (scoreMade.size > 12) scoreMade.clear();
    scoreMade.set(key, data);
  }
  return { id: id, type: "xpmbitmap", x: x, y: y, align: "top_left", timeout: T, z_index: z === undefined ? 4 : z, data: data };
}

function shortDown(s) {                          // "2nd & 7" -> "2&7", "1st & Goal" -> "1&G"
  const m = /^\s*(\d)\w*\s*&\s*(\w+)/.exec(s || "");
  if (!m) return "";
  return m[1] + "&" + (m[2][0].toLowerCase() === "g" ? "G" : m[2]);
}

/** The field line's colours: a-d the green field and the three steps of the running light; e the red zone, which
 *  breathes (deep red to bright red and back in 1.8 seconds - the colour is new in every update, the element is the
 *  same one that carries the running light, so the breathing costs nothing extra); f-h the light over the red. */
function flowHead(width, team) {
  const k = 0.5 + 0.5 * Math.sin(Date.now() / 1800 * 2 * Math.PI);
  const hex = (v) => ("0" + Math.round(v).toString(16).toUpperCase()).slice(-2);
  // the ground and the lights running over it: in the colour of the team that has the ball (green while nobody has)
  let tones = "a c #1F6B36\nb c #2E8F4C\nc c #49C473\nd c #8CF0AE";
  const col = team && D.team[team];
  if (col) {
    const v = [parseInt(col.slice(1, 3), 16), parseInt(col.slice(3, 5), 16), parseInt(col.slice(5, 7), 16)];
    const tone = (dark, light) => "#" + hex(v[0] * dark + 255 * light) + hex(v[1] * dark + 255 * light) + hex(v[2] * dark + 255 * light);
    tones = "a c " + tone(0.38, 0) + "\nb c " + tone(0.6, 0) + "\nc c " + tone(0.85, 0.05) + "\nd c " + tone(0.6, 0.4);
  }
  return "! XPM2\n" + width + " 1 8 1\n" + tones + "\ne c #" + hex(96 + 159 * k) +
    hex(10 + 34 * k) + hex(14 + 30 * k) + "\nf c #C85A5A\ng c #F08C8C\nh c #FFD0D0\n";
}

/** Bottom line: the field from the away goal line (left) to the home one (right). On row 14, just above the
 *  grass: the ball, one orange dot, on top of everything in the strip; on rows 14-15 the chains, two thin yellow poles 10 yards apart:
 *  where the set of downs began and the line to gain (not drawn when the line to gain is the goal line, or when the
 *  feed gives no down and distance). With `phase`, lights run along
 *  the stretch BEHIND the ball - the ground the offence has covered on this drive, from a white dot where it took
 *  the ball over (from its own goal line when that is not known) - towards the ball, bright head first; nothing
 *  runs ahead of it. The red zone - the last 20 yards in
 *  front of the goal line being attacked - turns red and breathes from the moment the ball is within 15 yards of
 *  it (scores._field). Nothing of this when nobody has the ball or the feed does not say where it is. */
// The chains stay where they were set (12/04: they were worked out again from the ball at every redraw, so when the
// feed moved the ball before it changed the down and distance - during a play, or lagging - the line to gain crept
// forward with the ball). Kept per game: who had the ball, the down and distance seen last, the line to gain. They
// are set anew only for a new set of downs: the first time a game is drawn, when the ball changes hands, when the
// down becomes a 1st down (or & Goal), or on a 1st down when the ball has reached the line to gain (a gain of ten or
// more from 1st & 10 leaves the words as they were). On 2nd, 3rd and 4th down they never move.
const chains = new Map();

function chainTarget(g, step) {
  // The line to gain is where the feed's own numbers put it: the ball's spot and the yards to go. It used to be
  // kept from the start of a set and only moved on a new first down - so when a play did not count (a flag, NO PLAY,
  // a replay overturned) and the feed went back to "2nd & 6" from the old spot, the yellow line stayed where the
  // cancelled first down had put it (12/05, live). Now it follows the feed - but only when two looks in a row agree,
  // so that a look where the spot and the distance do not yet belong together cannot make it jump (it never creeps).
  const want = g.spot + g.distance * step;
  const c = chains.get(g.id);
  if (!c || c.poss !== g.poss) {
    if (chains.size > 80) chains.clear();      // (games long gone)
    chains.set(g.id, { poss: g.poss, target: want, pend: null, at: g.at });
    return want;
  }
  if (c.at === g.at) return c.target;          // (drawn many times a second: one look counts once)
  c.at = g.at;
  if (Math.abs(want - c.target) >= 1) {
    if (c.pend !== null && Math.abs(want - c.pend) < 1) {
      c.target = want;
      c.pend = null;
    } else {
      c.pend = want;
    }
  } else {
    c.pend = null;
  }
  return c.target;
}

function field(els, p, g, phase, at) {
  const spot = at === undefined || at === null ? g.spot : at;
  const step = g.poss === "away" ? 1 : g.poss === "home" ? -1 : 0;
  const bx = spot === null || spot === undefined ? null : 4 + Math.round(spot * 63 / 100);
  const red = bx !== null && step !== 0 && (step > 0 ? spot >= 65 : spot <= 35);
  // where this drive began: the lights roll out from there to the ball, and a white dot stays on it
  const dx = bx !== null && step !== 0 && typeof g.driveFrom === "number" && (bx - (4 + Math.round(g.driveFrom * 63 / 100))) * step >= 2
    ? 4 + Math.round(g.driveFrom * 63 / 100) : null;
  const r0 = 4 + Math.round((step > 0 ? 80 : 0) * 63 / 100), r1 = 4 + Math.round((step > 0 ? 100 : 20) * 63 / 100);
  let cells = "";
  for (let i = 0; i < 64; i++) {
    const x = 4 + i;
    const inRed = red && (step > 0 ? x > r0 && x <= r1 : x >= r0 && x < r1);   // 20 yards = 13 of the 64 columns (not 14)
    const behind = bx !== null && step !== 0 && (x - bx) * step < 0 && (dx === null || (x - dx) * step >= 0);   // the ground this drive has covered
    const k = phase === undefined || phase === null || !behind ? 9 : mod(phase - i * step, 9);   // a bright head every
    cells += k < 3 ? (inRed ? "hgf" : "dcb")[k] : inRed ? "e" : "a";                           // 9 pixels, its tail behind
  }
  els.push({ id: p + "f", type: "xpmbitmap", x: 4, y: 15, align: "top_left", timeout: T, data: flowHead(64, null) + cells,              // (the grass stays green)
    z_index: 1 });
  els.push(bar(p + "za", 1, 15, 3, 1, teamColour(g.away), 1), bar(p + "zh", 68, 15, 3, 1, teamColour(g.home), 1));
  if (bx === null) return;
  if (dx !== null) els.push(bar(p + "fs", dx, 15, 1, 1, "#FFFFFFFF", 4));
  if (g.distance && step !== 0 && g.spot !== null) {
    // the chains, as on the sideline: two yellow poles 10 yards apart - where this set of downs began and the line
    // to gain (they stay put while the ball slides). Not when the line to gain is the goal line (& Goal).
    const target = chainTarget(g, step), from = target - 10 * step;
    const px = (yd) => Math.min(Math.max(4 + Math.round(yd * 63 / 100), 4), 67);
    if (target > 0 && target < 100) {
      els.push(bar(p + "fd", px(target), 14, 1, 2, "#FFD21AFF", 5));
      // the back pole only where it is not in front of the ball: after a sack or a flag the ball can stand yards
      // behind it (2nd & 18), and then both poles ahead of the ball read as wrong (12/05, live) - the ball
      // itself marks the scrimmage line then, the one pole left the line to gain
      if (from >= 0 && from <= 100 && (from - g.spot) * step <= 0) els.push(bar(p + "fc", px(from), 14, 1, 2, "#FFD21AFF", 5));
    }
  }
  els.push(bar(p + "b", Math.min(Math.max(bx, 4), 67), 14, 1, 1, "#FF7A1AFF", 6));    // the ball: one orange dot, just above the grass
}

// ---------- a change that should be noticed: a plate dims the part, the change happens under it, the plate lifts ----------
// Nothing on the strip is taken away before what follows it is there. What changes all the time - the clock's
// second, the ball on the field, the down taking turns with the clock - changes in place, in one request. A change
// the user makes or should notice gets one quiet move, the same everywhere: a see-through black plate comes down
// over just that part, stays for four tenths of a second and lifts (plate.anim, section "p" + part); the change is
// made under it, a tenth of a second after the film was asked for. Parts: "s" the two teams' sides (OK: logos <->
// letters), "a" / "h" / "b" a score, the other one, both, "m" the middle (a new quarter, a timeout called).
// The film is a NEW element each time (two ids in turn; it runs out by itself after two seconds): the bar plays a
// film from its start only when the element is new - a change of section on a film that has ended does nothing,
// nor does moving it (tried, 27 Nov 2026). If the bar is slow and the change comes after the plate has lifted,
// it is simply a change in place: nothing is ever dark.
const PLATE_MS = 90;                // from the request that brings the plate down to the one that makes the change
let plateN = 0;

function plateFilm(part, z) {
  plateN = 1 - plateN;
  return '{"id":"zz_p' + plateN + '","type":"animation","path":"animations/plate.anim","x":0,"y":0,"align":"top_left","loop":false,' +
    '"section":"p' + part + '","timeout":2,"z_index":' + (z + 11) + "}";
}

function gameEls(g, p, phase, at) {
  if (g && g.kind === "load") return loadEls(p); // the place of the games still to come
  if (g && g.kind) return seasonEls(g, p);       // a page of the season's end, not a game
  if (!g) {                                      // nothing to show: say why
    if (listLoaded && gameIds.length === 0 && seasonAsked && !seasonItems()) {   // (not before we know whether the season
      //                                         is over; college asks too since 12/05: its countdown)
      return [image(p + "cd", "images/card_noweek.png", 0, 0, 0, 72)];        // "NO GAMES / THIS WEEK"
    }
    if (offline && fails > 0 && games.size === 0) {
      // A request has really failed and there is nothing to show: say which it is. The bar's Wi-Fi is down
      // ("NO WI-FI"), or it is up and the hosts do not answer ("NO DATA / RETRYING").
      return [image(p + "cd", "images/card_" + (wifiUp ? "nodata" : "nowifi") + ".png", 0, 0, 0, 72)];
    }
    return loadEls(p);                           // nothing to show yet: the name, its light passing, the line
  }
  const on = isOn(g), over = g.state === "post";
  const loseA = over && g.as < g.hs, loseH = over && g.hs < g.as;
  const els = [];
  cap(els, p + "ta", g.away, "a", !loseA, !on);
  cap(els, p + "th", g.home, "h", !loseH, !on);
  if (off(g)) {                                  // postponed, cancelled: the two teams and the word, no score
    els.push(text(p + "m1", /CANCEL/.test(g.status) ? "Cancelled" : "Postponed", "small", 36, 4, SOFT, "top_mid"));   // rows 6-10
    return els;
  }
  if (soon(g)) {
    // The last hour before kick-off: the game already has the in-game layout, with a clock counting DOWN to the
    // kick-off (exact: it is the scheduled time). 0 - 0 in faint white where the scores will be, "Kick" over the
    // countdown, and the bottom line: the hour that is left as ONE length, shrinking from both ends towards the middle.
    // Green, with a light running along each half to the middle (flow_g.anim), down to five minutes before; then
    // what is left of it in the middle turns orange and breathes slowly (the clock turns orange too), and in the
    // last minute red, breathing fast.
    const left = Math.max(0, Math.floor((g.start - Date.now()) / 1000));
    const hot = left <= 60 ? "#FF4A3AFF" : left <= 300 ? "#FF9A1AFF" : null;
    const part = Math.min(1, left * 1000 / SOON_MS);          // one scale for the whole hour
    if (left > 0) {
      els.push(text(p + "m1", "Kick", "small", 36, -1, LIVE, "top_mid"),
        text(p + "m2", Math.floor(left / 60) + ":" + pad2(left % 60), "small", 36, 6, hot || WHITE, "top_mid"));
    } else {
      // (12/05: the countdown under it is moved away in the same request - left to the delete after it, it stood
      // under the word for a moment)
      els.push(text(p + "m2", "-", "small", OFF, 6, LIVE), text(p + "m1", "Soon", "small", 36, 4, LIVE, "top_mid"));     // due, and the feed has not started it yet
    }
    const room = rooms(g);
    els.push(scoreEl(p + "sa", "0", centred(5, room[0], true), 5, "d"),
      scoreEl(p + "sh", "0", centred(5, room[1], false), 5, "d"),
      bar(p + "za", 1, 15, 3, 1, teamColour(g.away), 1), bar(p + "zh", 68, 15, 3, 1, teamColour(g.home), 1),
      bar(p + "hb0", 4, 15, 64, 1, "#FFFFFF1C", 1));
    if (left > 0) {
      const c = left <= 60 ? "r" : left <= 300 ? "o" : "g";
      els.push({ id: p + "hf" + c, type: "animation", path: "animations/flow_" + c + ".anim", x: 4, y: 15, align: "top_left",
        loop: true, section: "n" + Math.max(1, Math.min(32, Math.ceil(32 * part))), timeout: STILL, z_index: 2, _w: 64 });
    }
    return els;
  }
  if (g.state === "pre") {                       // records . day / kick-off time
    const lt = local(g.start), today = local();
    const same = lt.getUTCFullYear() === today.getUTCFullYear() && lt.getUTCMonth() === today.getUTCMonth() &&
      lt.getUTCDate() === today.getUTCDate();
    const day = same ? "Today" : dayLabel(lt, today);
    const hour = (lt.getUTCHours() % 12 || 12) + ":" + pad2(lt.getUTCMinutes());
    const ampm = lt.getUTCHours() < 12 ? "AM" : "PM";
    // Each record sits in the middle of the room it really has, like the scores: between its logo and the day,
    // one dark column at least on either side - two next to the day when the record leaves the room for them
    // (12/05: "10-2Mon" read as one word). Shown only when both fit.
    const ra_ = g.rank_a ? "#" + g.rank_a : g.rec_a || "", rh_ = g.rank_h ? "#" + g.rank_h : g.rec_h || "";   // (college: the rank)
    const dw = smallWidth(day), d0 = 36 - (dw >> 1), wa = smallWidth(ra_), wh = smallWidth(rh_);
    const ra = [logoSpan(g.away, 0)[1] + 2, d0 - 2], rh = [d0 + dw + 1, logoSpan(g.home, 58)[0] - 2];
    if (wa < ra[1] - ra[0] + 1) ra[1]--;
    if (wh < rh[1] - rh[0] + 1) rh[0]++;
    if (ra_ && rh_ && wa <= ra[1] - ra[0] + 1 && wh <= rh[1] - rh[0] + 1) {
      els.push(text(p + "ra", ra_, "small", centred(wa, ra, true), -1, g.rank_a ? SOFT : FAINT),
        text(p + "rh", rh_, "small", centred(wh, rh, false), -1, g.rank_h ? SOFT : FAINT));
    }
    // the time in our own digits (clockEls), rows 8-14 as the bar's bold ones were
    return els.concat([text(p + "m1", day, "small", 36, -1, SOFT, "top_mid")], clockEls(p, hour, ampm, 8, FAINT));
  }
  const y = 3;                                   // rows 5-11, so that the timeout marks (row 3) and the digits together
  //                                                sit on the logo's middle; after the game too, "Final" above the middle
  //                                                (12/05: the final's scores were low, rows 8-14; now as basketball's)
  const room = rooms(g);
  els.push(scoreEl(p + "sa", String(g.as), centred(digitsWidth(String(g.as)), room[0], true), y + 2, loseA ? "d" : "w"),
    scoreEl(p + "sh", String(g.hs), centred(digitsWidth(String(g.hs)), room[1], false), y + 2, loseH ? "d" : "w"));
  if (over) {
    // (an overtime under the word, faint, as basketball has it: "Final/OT" on one line would reach the scores' rows)
    els.push(text(p + "m1", "Final", "small", 36, -1, SOFT, "top_mid"));
    if (g.period > 4) els.push(text(p + "m2", otName(g.period), "small", 36, 6, FAINT, "top_mid"));
    return els;
  }
  if (isHalf(g)) {
    // Halftime: "Half" over an estimated countdown to the second half, and the strip along the bottom, which has
    // no ball to show now, becomes a line that shrinks to the middle as the break runs out. The feed gives no halftime clock: we
    // count from the moment we first saw "Halftime", using the usual 13 minutes - an estimate. When it has run
    // out and the teams are still not back, the number goes and only "Half" is left.
    const left = g.half_since ? HALFTIME_MS - (Date.now() - g.half_since) : 0;
    // (the words first: they go to the bar in the same request, the lines after them. 12/05: the line and its light
    // went first and "Half" stood over the down - "2&7" - for a moment)
    if (left > 0) {
      const sec = Math.floor(left / 1000);
      els.push(text(p + "m1", "Half", "small", 36, -1, LIVE, "top_mid"),
        text(p + "m2", Math.floor(sec / 60) + ":" + pad2(sec % 60), "small", 36, 6, SOFT, "top_mid"));
    } else {
      // (its countdown moved away in the same request, as for "Soon")
      els.push(text(p + "m2", "-", "small", OFF, 6, LIVE), text(p + "m1", "Half", "small", 36, 4, LIVE, "top_mid"));
    }
    els.push(bar(p + "za", 1, 15, 3, 1, teamColour(g.away), 1), bar(p + "zh", 68, 15, 3, 1, teamColour(g.home), 1),
      bar(p + "hb0", 4, 15, 64, 1, "#FFFFFF1C", 1));
    if (left > 0) {
      // (the same line as in the hour before a game: it shrinks from both ends to the middle, a light running along it)
      els.push({ id: p + "hfg", type: "animation", path: "animations/flow_g.anim", x: 4, y: 15, align: "top_left", loop: true,
        section: "n" + Math.max(1, Math.min(32, Math.ceil(32 * left / HALFTIME_MS))), timeout: STILL, z_index: 2, _w: 64 });
    }
    return els;
  }
  const down = shortDown(g.down_text);
  const showDown = down !== "" && Math.floor(Date.now() / 1000) % 8 >= 5;     // the clock mostly, the down for a moment
  const left = timeoutLeft(g);
  if (g.word && Date.now() - g.wordAt < WORD_MS && left <= 0 && !/DELAY|SUSPEND/.test(g.status)) {
    const team = g.word.by === "away" ? g.away : g.home;
    els.push(text(p + "m1", g.word.a, "small", 36, -1, ((D.ink || {})[team] || GREY) + "FF", "top_mid"),
      text(p + "m2", g.word.b || clockText(g), "small", 36, 6, g.word.first ? LIVE : g.word.b || !inBreak(g) ? WHITE : SOFT, "top_mid"));
  } else if (left > 0) {                         // a timeout is on: the clock and the quarter take turns on top, and
    // under them what it is - a team's own "T/O" in yellow (its mark blinks for as long as it lasts, then stays
    // dim: one fewer), the officials' or the broadcast's, which costs nobody anything, a quiet "TV"
    const own = g.timeout_by === "away" || g.timeout_by === "home";
    const showQ = Math.floor(Date.now() / 1000) % 4 >= 2;
    els.push(text(p + "m1", showQ ? (g.period > 4 ? otName(g.period) : "Q" + Math.max(1, g.period)) : clockText(g), "small", 36, -1, showQ ? LIVE : SOFT, "top_mid"),   // (the clock stands: soft)
      text(p + "m2", own ? "T/O" : "TV", "small", 36, 6, own ? DOWN : SOFT, "top_mid"));
  } else if (/DELAY|SUSPEND/.test(g.status)) {   // stopped by the weather or the like: "Delay" over the quarter
    els.push(text(p + "m1", "Delay", "small", 36, -1, DOWN, "top_mid"),
      text(p + "m2", g.period > 4 ? otName(g.period) : "Q" + Math.max(1, g.period), "small", 36, 6, SOFT, "top_mid"));
  } else {
    const old = Date.now() - g.at > STALE_MS;    // no fresh numbers for a while: the quarter goes grey, the clock blank
    const quarter = g.period > 4 ? otName(g.period) : "Q" + Math.max(1, g.period);
    if (!old && (g.status === "STATUS_END_PERIOD" || /^end /i.test(g.last) && (g.clock === "0:00" || g.clock === "00:00"))) {
      // (the last play alone only with the clock run out: a new quarter can start before its first play is in)
      // the break between two quarters: "End" over the quarter that is over, as basketball's (12/05: "Q1 0:00"
      // before - a clock that looked stuck through the whole commercial break)
      els.push(text(p + "m1", "End", "small", 36, -1, LIVE, "top_mid"), text(p + "m2", quarter, "small", 36, 6, SOFT, "top_mid"));
    } else if (downStays && down !== "" && !old) {      // the down keeps the lower row; above it the clock, and for two
      const showQ = Math.floor(Date.now() / 1000) % 8 >= 6;                    // seconds in eight the quarter
      els.push(text(p + "m1", showQ ? quarter : clockText(g), "small", 36, -1, showQ ? LIVE : inBreak(g) ? SOFT : WHITE, "top_mid"),
        text(p + "m2", down, "small", 36, 6, DOWN, "top_mid"));
    } else {
      // (12/04: the clock white while it runs, soft when it stands - a break, stale numbers - as the timeout's is)
      els.push(text(p + "m1", quarter, "small", 36, -1, old ? FAINT : LIVE, "top_mid"),
        text(p + "m2", old ? "--:--" : showDown ? down : clockText(g), "small", 36, 6, showDown && !old ? DOWN : old || inBreak(g) ? SOFT : WHITE, "top_mid"));
    }
  }
  timeouts(els, p, g);
  field(els, p, g, phase, at);
  return els;
}

/** Who called the timeout of the feed's last play: "away", "home", or "tv" (the officials', the broadcast's).
 *  The feed writes it three ways (12/05: only the first was understood, so every college timeout and the Rams'
 *  showed as a grey "TV"): NFL "Timeout #2 by GB at 03:12." - but in the play's own letters, which are not always
 *  the scoreboard's (the Rams are "LA" there, "LAR" here); college "Timeout Indiana, clock 05:06." / "Timeout North
 *  Texas, clock 00:22" - the school's name; "Official Timeout at 13:05." - nobody's. */
const PLAY_ABBR = { LA: "LAR", LAR: "LA", WAS: "WSH", WSH: "WAS", JAC: "JAX", JAX: "JAC", ARZ: "ARI", BLT: "BAL", CLV: "CLE", HST: "HOU" };
/** Which side a team's letters in the feed's own words mean: the play texts do not always use the scoreboard's
 *  letters (NFL: the Rams are "LA" there, "LAR" here; college: "UCL" for UCLA). null when neither. (12/05: a Rams
 *  home kick-off flew the wrong way, a flag on "LA" went to the side with the ball.) */
function sideOf(abbr, g) {
  const a = String(abbr || "").toUpperCase();
  if (!a) return null;
  if (a === g.away || PLAY_ABBR[a] === g.away) return "away";
  if (a === g.home || PLAY_ABBR[a] === g.home) return "home";
  const inA = String(g.away || "").indexOf(a) === 0, inH = String(g.home || "").indexOf(a) === 0;
  return a.length >= 2 && inA !== inH ? (inA ? "away" : "home") : null;
}

function timeoutBy(text, type, t) {
  if (/official|tv|media|injury/i.test(type + " " + text) && !/ by [A-Z]/.test(text)) return "tv";
  const m = /timeout(?:\s*#\d+)?\s+(?:by\s+)?(.+?)(?:,|\s+at\s+\d|\.\s|\.$|$)/i.exec(String(text).trim());
  if (!m) return "tv";
  const said = m[1].trim().toUpperCase();
  const sides = [["away", t.away], ["home", t.home]];
  for (let i = 0; i < 2; i++) {
    const team = (sides[i][1] && sides[i][1].team) || {};
    const names = [team.abbreviation, team.location, team.shortDisplayName, team.displayName, team.name, team.nickname]
      .filter((n) => n).map((n) => String(n).toUpperCase());
    if (names.indexOf(said) !== -1 || names.indexOf(PLAY_ABBR[said]) !== -1) return sides[i][0];
  }
  return "tv";
}

function timeoutLeft(g) {
  return g.timeout_since ? TIMEOUT_MS - (Date.now() - g.timeout_since) : 0;
}

/** Timeouts left: three marks above each score (row 3; 2 wide, 1 apart), centred in the room the score is centred
 *  in, in the team's own colour: full while that timeout is still there, the same colour at a quarter strength once
 *  called. They go from the middle outwards: the one nearest the team's logo is the last one left. The one just
 *  called blinks twice a second while that timeout is on. (No play clock: the feed has none.) */
function timeouts(els, p, g) {
  const blink = timeoutLeft(g) > 0 && Math.floor(Date.now() / 500) % 2 === 0;
  const room = rooms(g);
  const sides = [["a", "away", centred(8, room[0], true), g.to_a, g.away], ["h", "home", centred(8, room[1], false), g.to_h, g.home]];
  for (let n = 0; n < 2; n++) {
    const have = sides[n][3];
    if (typeof have !== "number") continue;
    const colour = D.team[sides[n][4]] || GREY;
    for (let k = 0; k < 3; k++) {                // k = 0 is the mark nearest the logo
      const lit = k < have || (blink && g.timeout_by === sides[n][1] && k === have);
      els.push(bar(p + "o" + sides[n][0] + k, sides[n][2] + (n === 0 ? k : 2 - k) * 3, 3, 2, 1, colour + (lit ? "FF" : "40"), 4));
    }
  }
}

const spots = new Map();            // game id -> where we last drew the ball

// One game gives way to the next sideways: the new strip is one request above the old one, drawn column by column
// from the side it comes from (part 1: change), so the old strip is wiped away in the direction of travel in
// about a quarter of a second. dir 1 = the new game comes from the right (the knob turned on, the carousel moving
// on), -1 = from the left. (A true slide would move two dozen elements at every step: a quarter of a second per
// step on the bar, with the strips half-moved in between.)
function slide(els, dir) {
  return change(els, dir >= 0 ? -1 : 1, false);  // coming from the right = drawn from right to left
}

function sameGame(a, b) {
  return (a ? a.id : null) === (b ? b.id : null);
}

// ---------- the signs ----------
// A sign is staged like a broadcast hit. The animation is a new element: the bar shows it above everything at
// once, and it opens with frames that hide the screen; meanwhile the plate - one rectangle in the team's colour,
// made off-screen first - is moved in under it. Then, when the feed named the player: a second animation (the
// plate alone, after a hit of white) and on it his number with a shadow and a soft rim, his name, and what he did.
// The sign leaves behind the same blind that changes the games.
const SIGN_Z = 2147480000;
const run1 = (id, name) => '{"id":"' + id + '","type":"animation","path":"animations/' + name + '.anim","x":0,"y":0,' +
  '"align":"top_left","loop":false,"section":"default","timeout":20,"z_index":' + (SIGN_Z + 3) + "}";
const SIGN_WORD = { td: "TOUCHDOWN", fg: "FIELD GOAL", safety: "SAFETY", two: "2 POINTS", int: "PICKED OFF", fumble: "FUMBLE", sack: "SACK" };

const FILM_HOME = { td: 1, fg: 1, two: 1, safety: 1, who: 1 };      // films with a second cut for the team on the right

// A player's number on his card (12/05: it stood on a dark box, which read as a hard square at the LEDs' size): the
// bar's extra_large digits (D.pd, ten rows, a plain 0; small = the scores' seven-row ones, D.sd) drawn as one picture,
// white to a warm white, with the shadow the writing has (one column right, one row down, in the plate's shade) and a
// soft dark rim that follows the figures, one pixel wide and fainter at the corners - no box. The rim is laid as the
// plate looks there under the film's shading (darker towards the foot, in steps: a picture may have 31 colours at
// most) and keeps off the plate's own rim (rows 0 and 15, columns 0-1 and 70-71). x, y: the figures' top left.
const numbersMade = new Map();

function numberWide(num, small) {
  const F = small ? D.sd : D.pd;
  let w = num.length - 1;
  for (let i = 0; i < num.length; i++) w += F.w[num.charCodeAt(i) - 48] || 5;
  return w;
}

function numberEl(id, num, x, y, plate, shade, z, small) {
  const key = [num, x, y, plate, shade, small ? 1 : 0].join(",");
  let made = numbersMade.get(key);
  if (!made) {
    const F = small ? D.sd : D.pd, tone = small ? F.t.w : F.t, tall = F.r[0].length, lit = {};
    let cx = x;
    for (let i = 0; i < num.length; i++) {
      const d = num.charCodeAt(i) - 48, w = F.w[d];
      for (let r = 0; r < tall; r++) {
        for (let k = 0; k < w; k++) if (F.r[d][r] >> (w - 1 - k) & 1) lit[(y + r) * 100 + cx + k] = 1;
      }
      cx += w + 1;
    }
    const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const hex = (c) => "#" + c.map((v) => (256 + Math.round(v)).toString(16).slice(1)).join("").toUpperCase();
    const toward = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
    const lum = (c) => c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11;
    const p = rgb(plate), sh = rgb(shade), dark = lum(sh) < lum(p) ? sh : toward(p, [0, 0, 0], 0.6);   // (a black plate's shade is lighter than it)
    const keys = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ", pal = {}, list = [];
    const keyOf = (c) => {
      if (!pal[c]) {
        pal[c] = keys[list.length];
        list.push(pal[c] + " c " + c);
      }
      return pal[c];
    };
    const x0 = Math.max(2, x - 1), x1 = Math.min(69, cx - 1), y0 = Math.max(1, y - 1), y1 = Math.min(14, y + tall);
    const lines = [];
    for (let yy = y0; yy <= y1; yy++) {
      const under = toward(p, [0, 0, 24], Math.round(6 * Math.pow(yy / 15, 1.6)) / 20);     // (the film's shading)
      let line = "";
      for (let xx = x0; xx <= x1; xx++) {
        if (lit[yy * 100 + xx]) {
          line += keyOf(tone[yy - y]);
          continue;
        }
        const on = (dx, dy) => lit[(yy + dy) * 100 + xx + dx];
        line += on(-1, -1) ? keyOf(hex(sh))                                                 // the shadow
          : on(-1, 0) || on(1, 0) || on(0, -1) || on(0, 1) ? keyOf(hex(toward(under, dark, 0.45)))   // the rim
          : on(-1, 1) || on(1, -1) || on(1, 1) ? keyOf(hex(toward(under, dark, 0.2))) : ".";        // its corners
      }
      lines.push(line);
    }
    made = { x: x0, y: y0, data: "! XPM2\n" + (x1 - x0 + 1) + " " + lines.length + " " + (list.length + 1) + " 1\n. c none\n" +
      list.join("\n") + "\n" + lines.join("\n") };
    if (numbersMade.size > 16) numbersMade.clear();
    numbersMade.set(key, made);
  }
  return { id: id, type: "xpmbitmap", x: made.x, y: made.y, align: "top_left", timeout: T, z_index: z, data: made.data };
}

// The plate (12/05): the team's colour with its corners cut, as the films over it cut them - two rectangles, so a
// card looks the same in every frame. The black-and-gold teams' (college, D.gilt): black, a gold line along the top
// edge and a darker one along the bottom, over the plate and under the films and the writing.
function plateEls(team, up) {
  const z = SIGN_Z + up, colour = (D.plate[team] || "#4A5060") + "FF";
  const box = (id, x, y, w, h, c, zi) => ({ id: id, type: "rectangle", x: x, y: y, width: w, height: h, fill: "solid",
    fill_colors: [c], border_width: 0, timeout: T, z_index: zi });
  const els = [box("zz_s0", 2, 0, 68, 16, colour, z), box("zz_sp", 1, 1, 70, 14, colour, z)];
  const g = (D.gilt || {})[team];
  if (g) els.push(box("zz_e0", 2, 0, 68, 1, g[1] + "FF", z + 1), box("zz_e1", 2, 15, 68, 1, g[2] + "FF", z + 1));
  return els;
}

/** The writing of a player's card: his number (no box), his name, what he did (see playSign). */
function whoWords(who, kind, right, shade, up, team) {
  const ink = ((D.gilt || {})[team] || [])[0];   // (a gilded plate: the name in gold)
  const nameInk = ink ? ink + "FF" : WHITE;
  const words = [], put = (id, str, font, x, y, colour, align) => {
    words.push({ id: id + "s", type: "text", text: str, font: font, x: x + 1, y: y + 1, align: align || "top_left", color: shade,
      timeout: T, z_index: SIGN_Z + up + 6 }, { id: id, type: "text", text: str, font: font, x: x, y: y, align: align || "top_left",
      color: colour, timeout: T, z_index: SIGN_Z + up + 7 });
  };
  // his name: "J. GOFF" in bold when it fits (12/04), else in the small letters: without the gap, then without the
  // initial, when the room is short; cut as a last resort. What he did under it, in ice white (it was a dim white),
  // fitted to the room like the name (12/05: it ran off the screen, "99 YD RETURN" by a number of two digits):
  // RETURN short, then words off the end. -> [font, name, what]
  const full = who.first ? who.first + ". " + who.name : who.name;
  const tight = who.first ? who.first + "." + who.name : who.name;   // (in bold without the space: "D.  MOORE")
  const fit = (room) => {
    let what = who.what || SIGN_WORD[kind];
    if (smallWidth(what) > room) what = what.replace(/ RETURN$/, " RET");
    while (what.indexOf(" ") > 0 && smallWidth(what) > room) what = what.slice(0, what.lastIndexOf(" "));
    while (what.length > 1 && smallWidth(what) > room) what = what.slice(0, -1);
    if (textWidth(tight, "bold") <= room && smallWidth(what) <= room) return ["bold", tight, what];
    let name = full;
    if (smallWidth(name) > room && who.first) name = who.first + "." + who.name;
    if (smallWidth(name) > room) name = who.name;
    while (name.length > 1 && smallWidth(name) > room) name = name.slice(0, -1);
    if (name.length > 1 && name !== who.name) name = name.replace(/[- .]+$/, "");   // (not "WASHINGTON-")
    return ["small", name, what];
  };
  const letters = (a) => (a[1] + a[2]).replace(/ /g, "").length;
  // The away side's card reads from the left: the number at the left, the writing after it. The home side's is its
  // mirror image: the number at the right, the writing ending before it. Even margins (12/05: the patch had two
  // rows above it and three below, and the writing ran to the plate's rim on the other side): the writing on rows
  // 1-14 and columns 4-67, the number's ten rows on rows 3-12 and from column 4 (or to 67). Between the number's
  // rim or shadow and the writing (its shadow too) three clear columns. When the big digits would show fewer letters
  // of the name or the line under it than the card did before (the scores' seven-row digits on a patch, the writing
  // in 58 - their width columns, 59 on the right), those smaller digits take their place (rows 4-10); without a
  // number, a name that needs them gets the two columns more it had before (3-68).
  let edge = 36, lay = fit(64);
  if (!who.num) {
    if (letters(fit(66)) > letters(lay)) lay = fit(66);
  } else {
    const at = (small) => {
      const w = numberWide(who.num, small), x0 = right ? 68 - w : 4;
      return { small: small, x0: x0, edge: right ? x0 - 6 : x0 + w + 4, room: right ? x0 - 9 : 64 - w - 4 };
    };
    let n = at(false);
    lay = fit(n.room);
    const less = at(true), before = fit((right ? 59 : 58) - numberWide(who.num, true));
    if (letters(lay) < letters(before)) {
      n = less;
      lay = fit(less.room);
    }
    words.push(numberEl("zz_s1", who.num, n.x0, n.small ? 4 : 3, D.plate[team] || "#4A5060", shade, SIGN_Z + up + 5, n.small));
    edge = n.edge;
  }
  const align = !who.num ? "top_mid" : right ? "top_right" : "top_left";
  if (lay[0] === "bold") {
    put("zz_s3", lay[1], "bold", edge, -1, nameInk, align);           // rows 1-7, and under it rows 10-14
    put("zz_s4", lay[2], "small", edge, 8, "#E4F1FFFF", align);
  } else {
    put("zz_s3", lay[1], "small", edge, 0, nameInk, align);           // rows 2-6, and under it rows 9-13
    put("zz_s4", lay[2], "small", edge, 7, "#E4F1FFFF", align);
  }
  return words;
}

// A gain of 20 yards or more: a smaller card than a sign - no word comes down first, only the plate after a hit of
// white, with the player's number, his name and "34 YD RUN", for two seconds.
const BIG_STAY = 2000;

async function playCard(s) {
  const gm = games.get(s.id) || {};
  const team = s.team, right = team === gm.home;
  for (let i = 0; i < 25 && !s.asked; i++) await sleep(100);        // (his number is being looked up)
  const who = s.who && s.who.name ? s.who : null;
  if (!who) return;
  const shade = (D.shade[team] || "#101018") + "FF";
  const plate = plateEls(team, 0);
  let words;
  try {
    words = whoWords(who, s.kind, right, shade, 0, team);
  } catch (err) {
    return;                                      // no card rather than a wrong one
  }
  const all = plate.concat(words);
  busy = true;
  try {
    await post(all.map((el) => wire(el, OFF, 0)));
    await post(['{"id":"zz_s8","type":"animation","path":"animations/sign_who' + (right ? "_h" : "") + '.anim","x":0,"y":0,' +
      '"align":"top_left","loop":false,"section":"default","timeout":20,"z_index":' + (SIGN_Z + 3) + "}"]);
    await post(plate.map((el) => wire(el)));
    await post(words.map((el) => wire(el)));
    await sleep(BIG_STAY);
    await post([cardAnim("zz_c1", "roll_up_in", 0)]);
    await sleep(D.roll - 30);
    await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: all.map((el) => el.id).concat(["zz_s8"]) }));
    await post([cardAnim("zz_c2", "roll_up_out", 0), cardAnim("zz_c1", "roll_up_in", OFF)]);
    await sleep(D.roll + 50);
    await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: ["zz_c1", "zz_c2"] }));
  } finally {
    busy = false;
  }
}

async function playSign(s) {
  if (s.kind === "big") return playCard(s);
  const film = (id, name) => '{"id":"' + id + '","type":"animation","path":"animations/sign_' + name + '.anim","x":0,"y":0,' +
    '"align":"top_left","loop":false,"section":"default","timeout":20,"z_index":' + (SIGN_Z + 3) + "}";
  let ids = [];                                  // what of the sign is on screen
  const del = async (list) => {                  // (asking the bar to delete an element that is gone fails the whole request)
    const there = list.filter((id) => ids.indexOf(id) !== -1);
    ids = ids.filter((id) => there.indexOf(id) === -1);
    if (there.length) await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: there }));
  };
  const gm = games.get(s.id) || {};
  busy = true;
  try {
    let team = s.team, rounds = 2;               // a team's sign runs twice: the word, who it was, and both again
    const kicked = s.kind === "kick" || s.kind === "punt";
    if (!team) {                                 // FINAL, OVERTIME, KICKOFF, PUNT, the breaks: nobody's - a whole picture
      await post([run1("zz_s9", "sign_" + s.kind)]);
      ids.push("zz_s9");
      await sleep(D.sign[s.kind] + (kicked ? 300 : 1300));
      team = kicked && s.who ? s.who.team : null;      // after a kick-off or a punt: who has the ball, and where
      rounds = 1;
      if (team && s.who.kick) {
        // The kick over the whole field: the ball flies from where it was kicked to where it comes down, is carried
        // back to where the next play starts, and waits there. One small element moved at a time: that is quick.
        const k = s.who.kick, px = (yd) => Math.max(1, Math.min(69, 4 + Math.round(yd * 63 / 100)));
        const dot = (id, x, y, w, h, colour, zi) => '{"id":"' + id + '","type":"rectangle","x":' + x + ',"y":' + y + ',"width":' + w +
          ',"height":' + h + ',"fill":"solid","fill_colors":["' + colour + '"],"border_width":0,"timeout":' + T + ',"z_index":' + (SIGN_Z + zi) + "}";
        const x0 = px(k.from), x1 = px(k.land), x2 = px(k.spot);
        await post(['{"id":"zz_k0","type":"image","path":"images/turf.png","x":0,"y":0,"align":"top_left","timeout":' + T +
          ',"z_index":' + (SIGN_Z + 4) + "}", dot("zz_k1", 0, 0, 4, 16, teamColour(gm.away), 5), dot("zz_k2", 68, 0, 4, 16, teamColour(gm.home), 5),
          dot("zz_k4", x0, 13, 2, 1, "#00000090", 6), dot("zz_k3", x0, 11, 2, 2, "#FFFFFFFF", 7)]);
        ids.push("zz_k0", "zz_k1", "zz_k2", "zz_k3", "zz_k4");
        await del(["zz_s9"]);
        await sleep(350);
        const hops = 14;                         // the flight: up to the top rows and down again
        for (let i = 1; i <= hops; i++) {
          const t = i / hops, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(11 - 9 * Math.sin(Math.PI * t));
          await post([dot("zz_k4", x, 13, 2, 1, "#00000090", 6), dot("zz_k3", x, y, 2, 2, "#FFFFFFFF", 7)]);
          await sleep(25);
        }
        await sleep(250);
        const carried = teamColour(team), steps = Math.max(1, Math.min(12, Math.abs(x2 - x1)));
        for (let i = 1; i <= steps; i++) {       // carried back, in the colour of the team that caught it
          const x = Math.round(x1 + (x2 - x1) * i / steps);
          await post([dot("zz_k4", x, 13, 2, 1, "#00000090", 6), dot("zz_k3", x, 11, 2, 2, carried, 7)]);
          await sleep(45);
        }
        for (let i = 0; i < 4; i++) {            // down: the ball blinks where the next play starts
          await post([dot("zz_k3", x2, 11, 2, 2, i % 2 ? carried : "#FFFFFFFF", 7), dot("zz_k5", x2, 1, 1, 14, i % 2 ? "#FFD21A60" : "#FFD21AE0", 6)]);
          if (i === 0) ids.push("zz_k5");
          await sleep(200);
        }
      }
    }
    if (team) {
      const right = team === gm.home;            // the team on the right: everything the other way round
      const flip = (name) => name + (right && FILM_HOME[name] ? "_h" : "");
      const shade = (D.shade[team] || "#101018") + "FF";
      const up = s.team ? 0 : 8;                 // (after a kick-off the card lies above the field)
      const plate = plateEls(team, up);
      let names = [], card = "";                 // the writing of the last "who it was", and its film
      await post(plate.map((el) => wire(el, OFF, 0)));
      for (let i = 0; i < plate.length; i++) ids.push(plate[i].id);
      for (let r = 0; r < rounds; r++) {
        let word = "";
        if (s.team) {                            // the word comes down
          const t0 = Date.now();
          word = "zz_s7" + r;
          await del(names);                      // (the writing lies above the films)
          await post([film(word, flip(s.kind))]);
          ids.push(word);
          if (r === 0) await post(plate.map((el) => wire(el)));
          if (card) await del([card]);
          await sleep(D.sign[s.kind] + 600 - (Date.now() - t0));        // the word has landed and holds
          for (let i = 0; i < 25 && !s.asked; i++) await sleep(100);     // ... a little longer while he is looked up
        }
        const who = s.who && s.who.name ? s.who : null;
        if (!who) {
          if (s.team) await sleep(700);
          break;
        }
        const words = whoWords(who, s.kind, right, shade, up, team);
        const t1 = Date.now();
        card = "zz_s8" + r;
        if (s.team) {
          await post([film(card, flip("who"))]); // its first frames are white: the change underneath is not seen
        } else {                                 // after the kick-off: above the field
          await post(['{"id":"' + card + '","type":"animation","path":"animations/sign_' + flip("who") + '.anim","x":0,"y":0,' +
            '"align":"top_left","loop":false,"section":"default","timeout":20,"z_index":' + (SIGN_Z + up + 3) + "}"].concat(plate.map((el) => wire(el))));
        }
        ids.push(card);
        if (word) await del([word]);
        await post(words.map((el) => wire(el)));
        names = words.map((el) => el.id);
        for (let i = 0; i < names.length; i++) ids.push(names[i]);
        await sleep(D.sign.who - 100 - (Date.now() - t1));
      }
    }
    await post([cardAnim("zz_c1", "roll_up_in", 0)]);
    await sleep(D.roll - 30);
    await del(ids.slice());
    await post([cardAnim("zz_c2", "roll_up_out", 0), cardAnim("zz_c1", "roll_up_in", OFF)]);
    await sleep(D.roll + 50);
    await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: ["zz_c1", "zz_c2"] }));
  } finally {
    busy = false;
  }
}

/** Shows the strip for `ms` (Infinity = for good). `p` starts the element ids; `enter(els)` puts the first strip on
 *  screen (plainly, or with the light of a page change).
 *  solo = the app itself (see the top of part 2). Otherwise one page among others: it cycles by itself, ends when
 *  the encoder is turned, stays while held, and Start shows the next game. */
async function scoresPage(ms, p, enter, solo) {
  let end = Date.now() + ms;
  let shown, flip = 0, first = true, z = 0, redo = false, dir = 1;
  let how = "roll";                              // the next change: "roll" up / down, "side" ways, "open" / "close" = a title card
  for (const rec of live.values()) {             // called again while its strip is still up (it is the only page):
    const id = rec.el.id;                        // carry on with the next game instead of entering anew
    if (rec.el._bk && rec.el.x === 0 && id[0] === p && (id[1] === "a" || id[1] === "b")) {
      flip = id[1] === "a" ? 0 : 1;
      z = rec.el.z_index;
      first = false;
      shown = games.get(onScreen) || undefined;
    }
  }
  // solo only: the carousel ({ list, k, why: "auto" nothing is on | "start" | "break" }), a game a control
  // asked for, and since when the game on show has been over
  let tour = null, jump = null, finalSince = 0, signAt = 0, kickId = null;
  let onLoad = false, loadSeen = [];             // the knob stands on LOADING; the games that were on when it got there
  let drawn = null;                              // the game as the strip on screen shows it (the look it was drawn from)
  const seen = { id: null, poss: null, period: 0, to: false };     // the game on show as it was a moment ago
  scoresUp = true;
  if (solo && !nameSince) nameSince = Date.now();
  try {
    while (!stopped && (solo || stay(end))) {
      // ---- which game now
      let game = null, until = Date.now() + PER_GAME, main = null;
      if (solo) {
        main = games.get(mainId) || null;
        if (main && main.state === "post" && !finalSince) finalSince = Date.now();
        if (!main || (!isOn(main) && !(main.state === "post" && Date.now() - finalSince < FINAL_STAY))) {
          main = firstOn();                      // at the start, and when the game on show is over
          mainId = main ? main.id : null;
          finalSince = 0;
        }
        if (!main && startReady() && (!tour || tour.why !== "auto")) tour = { list: carousel(null), k: 0, why: "auto" };
        if (main && tour && tour.why === "auto") tour = null;                   // a game has come on
        if (tour && tour.why === "break" && !inBreak(main)) tour = null;        // it is being played again
        if (onLoad && allSeen()) onLoad = false; // the whole week is in: the page is gone
        if (onLoad) {
          game = LOADPAGE;
          until = Infinity;
          jump = null;
        } else if (jump) {
          game = jump;
          jump = null;
        } else if (tour) {
          if (tour.k >= tour.list.length) {
            if (tour.why === "start") {          // one round by hand, and back to the game behind the closing card
              tour = null;
              how = main && isOn(main) ? "close" : "roll";
            } else {                             // round again, with what there is now
              tour.list = carousel(main);
              tour.k = 0;
            }
          }
          game = tour && tour.list.length ? tour.list[tour.k++] : null;
        }
        if (!game && main) {
          game = main;
          until = main.state === "post" ? finalSince + FINAL_STAY : Infinity;   // it stays; the controls decide
        }
      } else {
        const list = playlist();
        if (list.length) {
          gameIndex %= list.length;
          game = list[gameIndex];
          gameIndex++;
        }
      }
      const same = !first && !redo && sameGame(shown, game);
      redo = false;
      if (!same) {
        flip = 1 - flip;
        z = nextBand();
      }
      const pp = p + "ab"[flip];
      if (first) {
        await enter(lift(gameEls(game, pp), pp, z));
      } else if (!same) {
        const next = lift(gameEls(game, pp), pp, z);
        if (how === "open" || how === "close") await shutter(how, next);
        else if (how === "roll") await roll(next, dir);
        else if (how === "flip") await roll(next, 1, "flip");           // OK: only the two marks turn over
        else if (how === "mid") await roll(next, 1, "mid");             // a new quarter, a timeout: only the middle
        else if (how === "side" && !onLoad && game !== LOADPAGE) await roll(next, 1, dir >= 0 ? "side_l" : "side_r");   // 12/07: the light curtain, sideways
        else await slide(next, dir);
        z = bandOf(pp);                          // a roll puts the strip under the old one: its band is not the asked one
      }
      how = "roll";                              // by itself the strip moves on upwards
      dir = 1;
      first = false;
      shown = game;
      drawn = game;
      // A change of one part of the strip under the plate (see "a change that should be noticed"): the plate's film,
      // a moment, then the strip as it is now (the field as it is: the lights at their place, the ball where it
      // has slid to).
      const plate = async (part, to, change) => {
        await post([plateFilm(part, z)]);
        await sleep(PLATE_MS);
        if (change) change();
        await show(lift(to.state === "in" && !isHalf(to) ? gameEls(to, pp, Math.floor(Date.now() * 0.011), spots.has(to.id) ? spots.get(to.id) : to.spot)
          : gameEls(to, pp), pp, z));
        drawn = to;
      };
      onScreen = game ? game.id : null;
      if (!solo && !ctl.held && end - until < 3000) until = end;   // no new game for under 3 seconds: this one stays
      let full = 0, clockWas = "";
      // ---- stay on it
      while (!stopped) {
        const t0 = Date.now();
        if (game) game = shown = games.get(game.id) || game;
        const starting = solo && !game && !startReady();     // the start (the name, LOADING): no control but Back does anything
        if (starting) {
          ctl.ok = ctl.start = false;
          ctl.turn = 0;
        }
        if (solo && onLoad) {
          // The knob stands on LOADING: nothing moves the screen but a game that arrives - it comes in at once -
          // the last game of the week (the page is gone: back to the game the app stays on), or a turn (on round
          // the games that are in).
          hits.wait = hits.brk = null;
          ctl.ok = ctl.start = false;
          const on = allGames().filter(isOn).sort(byStart);
          let come = null;
          for (let i = 0; i < on.length && !come; i++) if (loadSeen.indexOf(on[i].id) === -1) come = on[i];
          if (come || allSeen() || ctl.turn) {
            if (come) mainId = come.id;
            else if (ctl.turn) {
              dir = ctl.turn > 0 ? 1 : -1;
              if (on.length) mainId = on[dir > 0 ? 0 : on.length - 1].id;
            }
            ctl.turn = 0;
            finalSince = 0;
            onLoad = false;
            how = "side";
            break;
          }
          await show(lift(gameEls(game, pp), pp, z));
          await nap(500);
          continue;
        }
        if (solo) {
          main = games.get(mainId) || null;
          if (game && soon(game)) {              // the game on show is counting down to its start ...
            kickId = game.id;
          } else {                               // ... and has started: a card comes down and says so
            const go = game && kickId === game.id && game.state === "in" && !tour;
            kickId = null;
            if (go) {
              await show(lift(gameEls(game, pp), pp, z));    // the game is there when the film has gone
              signAt = t0;
              await playSign({ kind: "kick", team: null, who: null, asked: true });
              ctl.turn = 0;
              ctl.ok = ctl.start = false;
              continue;
            }
          }
          // What changed in the game on show since the last look: the ball has changed hands - arrowheads of light
          // sweep over the strip the way the team that has it now plays (the away side to the right, the home side
          // to the left) (unless a sign is about to say so: an
          // interception, a fumble); a new quarter, or a timeout just called - the middle turns over.
          if (game && game.state === "in" && !tour) {
            const to = timeoutLeft(game) > 0, was = seen.id === game.id;
            const swapped = was && game.poss && seen.poss && game.poss !== seen.poss;
            const turned = was && (game.period !== seen.period || (to && !seen.to));
            seen.id = game.id;
            seen.poss = game.poss || seen.poss;
            seen.period = game.period;
            seen.to = to;
            if (turned && drawn && drawn.id === game.id) {       // (under the plate: the middle as it was, then as it is)
              await plate("m", game);
              continue;
            }
            if (swapped && !hits.wait && hits.on) {
              await show(lift(gameEls(game, pp), pp, z));
              await post(['{"id":"zz_w","type":"animation","path":"animations/swap_' + (game.poss === "away" ? "r" : "l") +
                '.anim","x":0,"y":0,"align":"top_left","loop":false,"section":"default","timeout":5,"z_index":' + (SIGN_Z + 2) + "}"]);
              await sleep(D.swap + 60);
              await call("DELETE", "display/draw", JSON.stringify({ application_name: APP, element_ids: ["zz_w"] }));
              continue;
            }
          } else {
            seen.id = null;
          }
          // A score has changed in the game on show (and no sign is about to cover it): the new number comes under
          // the plate, over that score only.
          if (game && game.state === "in" && drawn && drawn.id === game.id && !hits.wait && (game.as !== drawn.as || game.hs !== drawn.hs)) {
            await plate(game.as !== drawn.as && game.hs !== drawn.hs ? "b" : game.as !== drawn.as ? "a" : "h", game);
            continue;
          }
          if (hits.wait) {                       // a sign: only over the game the app stays on, and not too often
            const s = hits.wait;
            hits.wait = null;
            const due = s.rank >= RANK.two || t0 - signAt >= SIGN_GAP;
            if (due && game && s.id === game.id && (!tour || s.rank >= RANK.ot) && t0 - s.at < 30000) {
              signAt = t0;
              await show(lift(gameEls(game, pp), pp, z));    // the new score is there when the sign has gone
              drawn = game;
              await playSign(s);
              ctl.turn = 0;
              ctl.ok = ctl.start = false;
              continue;
            }
          }
          if (hits.brk) {                        // a break: whenever nothing else waits, while the game is in it
            const s = hits.brk;
            hits.brk = null;
            if (game && s.id === game.id && (inBreak(game) || t0 - s.at < 30000)) {
              signAt = t0;
              await show(lift(gameEls(game, pp), pp, z));
              drawn = game;
              await playSign(s);
              ctl.turn = 0;
              ctl.ok = ctl.start = false;
              continue;
            }
          }
          if (ctl.ok) {                          // OK: logos <-> letters, the two sides only, under the plate
            ctl.ok = false;
            if (game && !game.kind && !D.lettersOnly) {
              await plate("s", game, () => {
                teamsAsText = !teamsAsText;
              });
              continue;
            }
            teamsAsText = D.lettersOnly ? true : !teamsAsText;
          }
          // During the round of the league, Start again - or a turn of the knob - ends it at once: back to the game
          // the app stays on (or the one it would choose now, if that one has ended), behind the closing card ("BACK
          // TO LIVE") as at the end of a round. With no game on to go back to there is no card: the strip rolls back.
          if (tour && tour.why !== "auto" && (ctl.start || ctl.turn)) {
            ctl.start = false;
            ctl.turn = 0;
            tour = null;
            how = (main && isOn(main)) || firstOn() ? "close" : "roll";
            dir = -1;
            break;
          }
          if (ctl.start) {                       // Start: the carousel
            ctl.start = false;
            if (tour) break;                     // nothing is on, the carousel runs anyway: its next item now
            const list = carousel(main);
            if (list.length) {
              tour = { list: list, k: 0, why: "start" };
              how = "open";
              break;
            }
            if (allSeen()) await notice("alone");
            else {                               // nothing to go round yet: the LOADING page, where the games will come
              onLoad = true;
              loadSeen = allGames().filter(isOn).map((g) => g.id);
              how = "side";
              break;
            }
            ctl.turn = 0;
          }
          if (ctl.turn) {                        // encoder
            const turns = ctl.turn;
            ctl.turn = 0;
            dir = turns > 0 ? 1 : -1;
            const on = allGames().filter(isOn).sort(byStart), here = on.findIndex((g) => g.id === mainId);
            if (!allSeen() && (!on.length || (here !== -1 && (here + turns >= on.length || here + turns < 0)))) {
              // games are still coming in, and the turn goes past the last one that is in (or none is on yet): the
              // LOADING page, the place of the ones still to come
              onLoad = true;
              loadSeen = on.map((g) => g.id);
              how = "side";
              break;
            }
            if (!on.length) {                    // nothing is on: say so, the carousel carries on
              await notice("none");
              ctl.turn = 0;                      // turns made meanwhile do not queue more cards
              dir = 1;
            } else if (tour) {                   // while the carousel runs: through its items, up or down
              const k = mod(tour.k - 1 + turns, tour.list.length);
              jump = tour.list[k];
              tour.k = k + 1;
              break;
            } else {                             // the next / previous game that is on
              const at = Math.max(0, on.findIndex((g) => g.id === mainId));
              const next = on[mod(at + turns, on.length)];
              if (next.id !== mainId) {
                mainId = next.id;
                finalSince = 0;
                how = "side";                    // between the games that are on: sideways, the way the knob turned
                break;
              }
              await notice("only");
              ctl.turn = 0;
              dir = 1;
            }
          }
          if (BREAK_TOUR && main && !tour && sameGame(main, game) && inBreak(main) && t0 - main.breakSince >= BREAK_WAIT) {
            const list = carousel(main);
            if (list.length) {
              tour = { list: list, k: 0, why: "break" };
              break;
            }
          }
          if (tour && tour.why === "break" && main && !inBreak(main)) {
            dir = -1;
            break;
          }
          if (!starting && !tour && (!main || !sameGame(main, game) || (!isOn(main) && main.state !== "post"))) break;
          if (tour && tour.why === "auto" && firstOn()) break;                  // a game has come on
          // The game the app stays on has ended while it was on show: its final stays FINAL_STAY, then the app moves
          // on - to another game that is on, or to the carousel.
          if (!tour && main && main.state === "post" && sameGame(main, game)) {
            if (!finalSince) finalSince = t0;
            if (t0 - finalSince >= FINAL_STAY) break;
          }
          if (t0 >= until) break;
        } else {
          if (!stay(ctl.held ? Infinity : end)) break;       // (solo = false) time is up, or the encoder changes page
          if (ctl.start) {                       // (solo = false) Start = the next game now
            ctl.start = false;
            end = t0 + ms;
            break;
          }
          if (t0 >= until) break;
        }
        if (!game && games.size && (!solo || startReady())) break;       // the game to stay on is there: show it now
        if (!game && seasonItems()) break;       // the season's end is known now: its pages
        // ---- draw
        const wait = Math.min(until - t0, 500);
        if (!game || game.state !== "in" || isHalf(game)) {      // nothing runs along the field: a few times a second
          await show(lift(gameEls(game, pp), pp, z));
          drawn = game;
          await nap(wait);
          continue;
        }
        const real = game.spot;                  // the ball slides to where the new data puts it
        let at = spots.has(game.id) ? spots.get(game.id) : real;
        if (real === null || real === undefined || at === null || at === undefined) at = real;
        else if (Math.abs(real - at) > 0.4) at += (real - at) * 0.25;
        else at = real;
        spots.set(game.id, at);
        const phase = Math.floor(Date.now() * 0.011), clock = clockText(game);
        if (t0 - full >= 1000 || clock !== clockWas) {       // once a second everything - and right when the clock's next
          full = t0;                             // second is due: only its text is sent then; in between only what moves
          clockWas = clock;
          await show(lift(gameEls(game, pp, phase, at), pp, z));
          drawn = game;
        } else {
          const strip = [];
          field(strip, pp, game, phase, at);
          if (timeoutLeft(game) > 0) timeouts(strip, pp, game);
          for (let i = 0; i < strip.length; i++) strip[i].z_index += z + 1;
          await show(strip, true);
        }
        await nap(Math.max(10, Math.min(wait, 90 - (Date.now() - t0))));
      }
    }
  } finally {
    scoresUp = false;
  }
}

// ===== 3. The settings, and the start. =====
// Tailgate: college football's Division I on the BUSY Bar - the followed team's game and those of the AP Top 25,
// one at a time as a score strip; the followed team's game first, and alone while it is being played.
//
// Setup (Apps > Tailgate > Setup), read at start and again every 10 seconds:
//   group  "My conference"  - which of the ten "Team: ..." lines below holds my team (a line takes 32 choices at most)
//   team_<group> "Team: SEC · Big 12" ... - whose game the app starts on (any of the 265 FBS and FCS schools)
//   games  "Show"           - my team + the Top 25, or only my team's game (all of them when it has none this week)
//   teams  "Show teams as"  - helmets or letters, to start with (pressing the knob switches it while the app runs)
//   effects "Big play effects" - the signs for touchdowns, field goals, turnovers and sacks in the game the app stays on
//   down   "Down & distance" - takes turns with the clock, or stays on screen (clock and quarter take turns instead)
// The controls are described at the top of part 2.

TEAMS = ["USC"];                                 // (Setup's default, until the settings have been read: part 2 starts with an NFL team)

async function readSettings() {
  const values = await loadSettings();
  // My team: the bar's Setup takes at most 32 choices a line, so the 265 schools are in ten lines of two or three
  // conferences each, and "My conference" says which line counts
  const team = values["team_" + (values.group || "b1g")];
  if (typeof team === "string" && D.team[team] && TEAMS[0] !== team) {
    const was = TEAMS[0];
    TEAMS = [team];
    gameIndex = 0;                               // the new team's game comes up next
    if (was !== team && listLoaded) listDue = 0;      // (the week's list is made for the followed team)
  }
  onlyMine = values.games === "mine";
  hits.on = values.effects !== false;            // "Big play effects": the signs for touchdowns and the like
  downStays = values.down === "always";          // "Down & distance": it stays, clock and quarter take turns
  if (seenTeams !== values.teams) {              // the setting is the starting state; the knob overrides it until
    seenTeams = values.teams;                    // the app is closed or the setting is changed
    teamsAsText = values.teams === "text" || !!D.lettersOnly;
  }
}

let seenTeams;

let settingsDue = 0;
feeds.unshift(async (now) => {
  if (now >= settingsDue) {
    settingsDue = now + 10000;
    await readSettings();
  }
  return false;
});

/** The first strip is drawn over the last, black picture of the author's mark; then that film goes, unseen. */
async function firstStrip(els) {
  await firstShow(els);
  await splashOff();
}

async function main() {
  await splash(1);                               // the author's mark: while it plays the clock and the settings are
  await syncTime();                              // read and the first games asked for
  await readSettings();
  settingsDue = Date.now() + 10000;
  dataLoop();
  await splashEnd();
  while (!stopped) {
    try {
      await scoresPage(Infinity, "p", firstStrip, true);
    } catch (err) {
      report("scores", err);
      await sleep(500);
    }
  }
}

main();
