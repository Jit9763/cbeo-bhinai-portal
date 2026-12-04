/**
 * =========================================================================
 * कार्यालय मुख्य ब्लॉक शिक्षा अधिकारी (CBEO), भिनाय | जिला: अजमेर (AJMER)
 * राज्य स्तरीय समान परीक्षा (अर्द्धवार्षिक दिसंबर 2026) — उपस्थिति पत्रक सिस्टम
 * =========================================================================
 * मास्टर स्प्रेडशीट ID: 1djC6g2-HatNECtDz_xVfCB5KSWUrO89PR_tzQTIPrrc
 * लाइव गूगल फॉर्म ID: 18jEpMU6FdyrI4UQ_GVwqXvZpjktPvyi4EAauOU39DHc
 * लाइव फॉर्म View URL: https://docs.google.com/forms/d/e/1FAIpQLSdOm25lKDNTQJ2gv_2_o7z39arrdOS9JNeyfirtvDzLgEW-sA/viewform
 *
 * 🚨 आज (04-12-2026) की समस्या का 1-क्लिक समाधान:
 *   1. ऊपर ड्रॉपडाउन से 'fixAllDec04AndSyncNow' चुनें और 'Run ▶️' दबाएं!
 *      -> यह गुरुकुल केसरी (P16099) सहित सभी अंतिम ग्रुप वाले विद्यालयों पर 'Submit' बटन ठीक करेगा।
 *      -> अब तक आए सभी ~53 विद्यालयों का पूरा डेटा (कक्षा 9, 11, 12 सहित) '04-12-2026' शीट व
 *         'Compiled_Attendance' तथा 'Pending_Schools' में तुरंत भर देगा।
 *      -> आगे आने वाले सभी फॉर्म रिस्पॉन्स भी सही ढंग से 04-12-2026 शीट में स्वतः जाएंगे।
 * =========================================================================
 */

var MASTER_SPREADSHEET_ID = "1djC6g2-HatNECtDz_xVfCB5KSWUrO89PR_tzQTIPrrc";
var LIVE_FORM_ID = "18jEpMU6FdyrI4UQ_GVwqXvZpjktPvyi4EAauOU39DHc";
var BACKUP_EMAIL_RELAYS = [
  "https://script.google.com/macros/s/AKfycbzmauNuu8DUjgsK-TBdiv45efshvaf6x3Z6bJrhyC2LOmF-yg9ErGq3XWEKZ8Umw8Ao/exec"
];

var SLOTS_CONFIG = [
  {
    "meta": {
      "id": "04A",
      "slot_key": "04-12-2026 | पारी 1",
      "date": "04-12-2026",
      "date_label": "04.12.2026 (शुक्रवार)",
      "pari": "pari1",
      "pari_label": "प्रथम पारी (Morning)"
    },
    "groups": [
      {
        "signature": "9: गणित",
        "classes": [
          {
            "class": "9",
            "subjects": [
              "गणित"
            ]
          }
        ],
        "schools": [
          {
            "label": "महात्मा गांधी राजकीय विद्यालय, बांदनवाड़ा (221770)",
            "code": "221770",
            "name": "महात्मा गांधी राजकीय विद्यालय, बांदनवाड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO BANDANWARA",
            "email": "ggssbandanwara@gmail.com",
            "mobile": "9649149083"
          },
          {
            "label": "रा.उ.मा.वि. बांदनवाड़ा (221769)",
            "code": "221769",
            "name": "रा.उ.मा.वि. बांदनवाड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO BANDANWARA",
            "email": "gsssbandanwara3579@gmail.com",
            "mobile": "9587293842"
          },
          {
            "label": "महात्मा गांधी राजकीय विद्यालय, भिनाय (221778)",
            "code": "221778",
            "name": "महात्मा गांधी राजकीय विद्यालय, भिनाय",
            "stype": "राजकीय",
            "peeo": "PEEO BHINAY",
            "email": "ggirlshrsecbhinai@gmail.com",
            "mobile": "9468855086"
          },
          {
            "label": "रा.उ.मा.वि. भिनाय (221780)",
            "code": "221780",
            "name": "रा.उ.मा.वि. भिनाय",
            "stype": "राजकीय",
            "peeo": "PEEO BHINAY",
            "email": "principalbhinai123@gmail.com",
            "mobile": "9549240545"
          },
          {
            "label": "रा.उ.मा.वि. बूबकिया (221763)",
            "code": "221763",
            "name": "रा.उ.मा.वि. बूबकिया",
            "stype": "राजकीय",
            "peeo": "PEEO BOOBKIYA",
            "email": "gssboobkiya@gmail.com",
            "mobile": "9252068645"
          },
          {
            "label": "रा.उ.मा.वि. छछून्दरा (221787)",
            "code": "221787",
            "name": "रा.उ.मा.वि. छछून्दरा",
            "stype": "राजकीय",
            "peeo": "PEEO CHHACHHUNDRA",
            "email": "gsschhachhundrabhinai@gmail.com",
            "mobile": "9413781124"
          },
          {
            "label": "महात्मा गांधी राजकीय विद्यालय, देवलिया कलां (221753)",
            "code": "221753",
            "name": "महात्मा गांधी राजकीय विद्यालय, देवलिया कलां",
            "stype": "राजकीय",
            "peeo": "PEEO DEOLIYA KALAN",
            "email": "gssdevliyakala@gmail.com",
            "mobile": "9829835751"
          },
          {
            "label": "रा.उ.मा.वि. देवरिया (488941)",
            "code": "488941",
            "name": "रा.उ.मा.वि. देवरिया",
            "stype": "राजकीय",
            "peeo": "PEEO DEVPURA",
            "email": "gsssdevriya@gmail.com",
            "mobile": "9414550658"
          },
          {
            "label": "रा.उ.मा.वि. रूपपुरा (410704)",
            "code": "410704",
            "name": "रा.उ.मा.वि. रूपपुरा",
            "stype": "राजकीय",
            "peeo": "PEEO DEVPURA",
            "email": "basurmamta238@gmail.com",
            "mobile": "9413225666"
          },
          {
            "label": "रा.उ.मा.वि. एकलसिंघा (221786)",
            "code": "221786",
            "name": "रा.उ.मा.वि. एकलसिंघा",
            "stype": "राजकीय",
            "peeo": "PEEO EKALSEENGA",
            "email": "gsssekalsingha2014@gmail.com",
            "mobile": "7728052397"
          },
          {
            "label": "पीएम श्री रा.उ.मा.वि. बगराई (485030)",
            "code": "485030",
            "name": "पीएम श्री रा.उ.मा.वि. बगराई",
            "stype": "राजकीय",
            "peeo": "PEEO GURHA KHURD",
            "email": "pmshrigsssbagrai@gmail.com",
            "mobile": "9929527319"
          },
          {
            "label": "रा.उ.मा.वि. कनाई कलां (221765)",
            "code": "221765",
            "name": "रा.उ.मा.वि. कनाई कलां",
            "stype": "राजकीय",
            "peeo": "PEEO KANAI KALAN",
            "email": "kanaikalaschool@gmail.com",
            "mobile": "9166233899"
          },
          {
            "label": "रा.उ.मा.वि. निमेड़ा (401778)",
            "code": "401778",
            "name": "रा.उ.मा.वि. निमेड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO KANAI KALAN",
            "email": "dc276954@gmail.com",
            "mobile": "9461249418"
          },
          {
            "label": "रा.उ.मा.वि. करांटी (221773)",
            "code": "221773",
            "name": "रा.उ.मा.वि. करांटी",
            "stype": "राजकीय",
            "peeo": "PEEO KARATI",
            "email": "karantigsss@gmail.com",
            "mobile": "9950736300"
          },
          {
            "label": "रा.बा.उ.मा.वि. खेड़ी (488791)",
            "code": "488791",
            "name": "रा.बा.उ.मा.वि. खेड़ी",
            "stype": "राजकीय",
            "peeo": "PEEO KARATI",
            "email": "meetakshara.bhati@gmail.com",
            "mobile": "8094606900"
          },
          {
            "label": "रा.उ.मा.वि. कैरोट (जेतपुरा) (221767)",
            "code": "221767",
            "name": "रा.उ.मा.वि. कैरोट (जेतपुरा)",
            "stype": "राजकीय",
            "peeo": "PEEO KEROT",
            "email": "principalkairot@gmail.com",
            "mobile": "9929526324"
          },
          {
            "label": "रा.उ.मा.वि. जेतपुरा (221768)",
            "code": "221768",
            "name": "रा.उ.मा.वि. जेतपुरा",
            "stype": "राजकीय",
            "peeo": "PEEO KEROT",
            "email": "govt.sec.school.jetpura@gmail.com",
            "mobile": "9414942132"
          },
          {
            "label": "रा.उ.मा.वि. कुम्हारिया (221777)",
            "code": "221777",
            "name": "रा.उ.मा.वि. कुम्हारिया",
            "stype": "राजकीय",
            "peeo": "PEEO KUMHARIYA",
            "email": "Gssskumhariya108@gmail.com",
            "mobile": "9460690289"
          },
          {
            "label": "रा.उ.मा.वि. निमेड़ा (221761)",
            "code": "221761",
            "name": "रा.उ.मा.वि. निमेड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO LAMGARA",
            "email": "gssnimeda15815@gmail.com",
            "mobile": "9462905104"
          },
          {
            "label": "रा.उ.मा.वि. नांदसी (221756)",
            "code": "221756",
            "name": "रा.उ.मा.वि. नांदसी",
            "stype": "राजकीय",
            "peeo": "PEEO NANDSI",
            "email": "pgsssnandsi@gmail.com",
            "mobile": "9001637473"
          },
          {
            "label": "रा.बा.उ.मा.वि. नांदसी (410632)",
            "code": "410632",
            "name": "रा.बा.उ.मा.वि. नांदसी",
            "stype": "राजकीय",
            "peeo": "PEEO NANDSI",
            "email": "Sureshmaan649@gmail.com",
            "mobile": "7073800244"
          },
          {
            "label": "रा.उ.मा.वि. पाडंगा (221788)",
            "code": "221788",
            "name": "रा.उ.मा.वि. पाडंगा",
            "stype": "राजकीय",
            "peeo": "PEEO PADANGA",
            "email": "gssspadanga@gmail.com",
            "mobile": "7877090975"
          },
          {
            "label": "रा.उ.मा.वि. हीरापुरा (221784)",
            "code": "221784",
            "name": "रा.उ.मा.वि. हीरापुरा",
            "stype": "राजकीय",
            "peeo": "PEEO RAMMALIA",
            "email": "gssheerapura15695@gmail.com",
            "mobile": "9829219564"
          },
          {
            "label": "रा.उ.मा.वि. झीपिया (221776)",
            "code": "221776",
            "name": "रा.उ.मा.वि. झीपिया",
            "stype": "राजकीय",
            "peeo": "PEEO RATAKOT",
            "email": "gssjhipia@gmail.com",
            "mobile": "9468751626"
          },
          {
            "label": "रा.उ.मा.वि. सिंगावल (221781)",
            "code": "221781",
            "name": "रा.उ.मा.वि. सिंगावल",
            "stype": "राजकीय",
            "peeo": "PEEO SINGAWAL",
            "email": "singawalschool1234@gmail.com",
            "mobile": "8290911983"
          },
          {
            "label": "रा.उ.मा.वि. सोबड़ी (221782)",
            "code": "221782",
            "name": "रा.उ.मा.वि. सोबड़ी",
            "stype": "राजकीय",
            "peeo": "PEEO SOBRI",
            "email": "gsssobri@gmail.com",
            "mobile": "9829487158"
          },
          {
            "label": "टैगोर ग्लोबल स्कूल, एकलसिंघा (P55700)",
            "code": "P55700",
            "name": "टैगोर ग्लोबल स्कूल, एकलसिंघा",
            "stype": "निजी",
            "peeo": "PEEO EKALSEENGA",
            "email": "ravishankarshamra@gmail.com",
            "mobile": "9251300400"
          },
          {
            "label": "द्रोणाचार्य माध्यमिक विद्यालय, भिनाय (P16968)",
            "code": "P16968",
            "name": "द्रोणाचार्य माध्यमिक विद्यालय, भिनाय",
            "stype": "निजी",
            "peeo": "PEEO BHINAY",
            "email": "abmk654@gmail.com",
            "mobile": "9252971704"
          },
          {
            "label": "सन राइज कॉन्वेंट स्कूल, भिनाय (P19678)",
            "code": "P19678",
            "name": "सन राइज कॉन्वेंट स्कूल, भिनाय",
            "stype": "निजी",
            "peeo": "PEEO BHINAY",
            "email": "",
            "mobile": "9413202086"
          },
          {
            "label": "सम्राट इंटरनेशनल स्कूल, बांदनवाड़ा (P16964)",
            "code": "P16964",
            "name": "सम्राट इंटरनेशनल स्कूल, बांदनवाड़ा",
            "stype": "निजी",
            "peeo": "PEEO BANDANWARA",
            "email": "samratschool2010@gmail.com",
            "mobile": "9950000855"
          },
          {
            "label": "सिद्धार्थ इंटरनेशनल स्कूल, बांदनवाड़ा (P19054)",
            "code": "P19054",
            "name": "सिद्धार्थ इंटरनेशनल स्कूल, बांदनवाड़ा",
            "stype": "निजी",
            "peeo": "PEEO BANDANWARA",
            "email": "narendrasenuep@gmail.com",
            "mobile": "9784505003"
          }
        ]
      },
      {
        "signature": "9: गणित | 12: भूगोल",
        "classes": [
          {
            "class": "9",
            "subjects": [
              "गणित"
            ]
          },
          {
            "class": "12",
            "subjects": [
              "भूगोल"
            ]
          }
        ],
        "schools": [
          {
            "label": "रा.उ.मा.वि. रेलवे कॉलोनी, बांदनवाड़ा (221771)",
            "code": "221771",
            "name": "रा.उ.मा.वि. रेलवे कॉलोनी, बांदनवाड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO BANDANWARA",
            "email": "gssrcb@gmail.com",
            "mobile": "8949599466"
          },
          {
            "label": "रा.उ.मा.वि. बड़गांव (सूरखण्ड) (221764)",
            "code": "221764",
            "name": "रा.उ.मा.वि. बड़गांव (सूरखण्ड)",
            "stype": "राजकीय",
            "peeo": "PEEO BARGAON",
            "email": "gahssbadgaon2015@gmail.com",
            "mobile": "9001450275"
          },
          {
            "label": "रा.उ.मा.वि. बड़ली (221755)",
            "code": "221755",
            "name": "रा.उ.मा.वि. बड़ली",
            "stype": "राजकीय",
            "peeo": "PEEO BARLI",
            "email": "gsssbarliajm@gmail.com",
            "mobile": "9950985201"
          },
          {
            "label": "रा.बा.उ.मा.वि. बड़ली (506830)",
            "code": "506830",
            "name": "रा.बा.उ.मा.वि. बड़ली",
            "stype": "राजकीय",
            "peeo": "PEEO BARLI",
            "email": "pukhrajdev1977@gmail.com",
            "mobile": "9667157047"
          },
          {
            "label": "रा.उ.मा.वि. पीपलिया (485033)",
            "code": "485033",
            "name": "रा.उ.मा.वि. पीपलिया",
            "stype": "राजकीय",
            "peeo": "PEEO BOOBKIYA",
            "email": "balveerujjawal85@gmail.com",
            "mobile": "9784793783"
          },
          {
            "label": "रा.उ.मा.वि. चापानेरी (221758)",
            "code": "221758",
            "name": "रा.उ.मा.वि. चापानेरी",
            "stype": "राजकीय",
            "peeo": "PEEO CHAPANERI",
            "email": "gssschampaneri@gmail.com",
            "mobile": "9462507510"
          },
          {
            "label": "रा.बा.उ.मा.वि. चापानेरी (494626)",
            "code": "494626",
            "name": "रा.बा.उ.मा.वि. चापानेरी",
            "stype": "राजकीय",
            "peeo": "PEEO CHAPANERI",
            "email": "buntychopdar@gmail.com",
            "mobile": "9602676785"
          },
          {
            "label": "रा.उ.मा.वि. सेदरिया (488946)",
            "code": "488946",
            "name": "रा.उ.मा.वि. सेदरिया",
            "stype": "राजकीय",
            "peeo": "PEEO CHHACHHUNDRA",
            "email": "ritusharmaajm0145@gmail.com",
            "mobile": "9829790044"
          },
          {
            "label": "पीएम श्री रा.उ.मा.वि. देवलिया कलां (221754)",
            "code": "221754",
            "name": "पीएम श्री रा.उ.मा.वि. देवलिया कलां",
            "stype": "राजकीय",
            "peeo": "PEEO DEOLIYA KALAN",
            "email": "deoliakalan105@gmail.com",
            "mobile": "9414343109"
          },
          {
            "label": "रा.उ.मा.वि. धांतोल (221783)",
            "code": "221783",
            "name": "रा.उ.मा.वि. धांतोल",
            "stype": "राजकीय",
            "peeo": "PEEO DHANTOL",
            "email": "gssdhantol2013@gmail.com",
            "mobile": "9413695182"
          },
          {
            "label": "रा.उ.मा.वि. गुढ़ा खुर्द (221762)",
            "code": "221762",
            "name": "रा.उ.मा.वि. गुढ़ा खुर्द",
            "stype": "राजकीय",
            "peeo": "PEEO GURHA KHURD",
            "email": "govt.ss.gudhakhurd.bhinai@gmail.com",
            "mobile": "9414554344"
          },
          {
            "label": "रा.उ.मा.वि. खेड़ी (221774)",
            "code": "221774",
            "name": "रा.उ.मा.वि. खेड़ी",
            "stype": "राजकीय",
            "peeo": "PEEO KARATI",
            "email": "khedigss@gmail.com",
            "mobile": "8107098772"
          },
          {
            "label": "रा.उ.मा.वि. गनाहेड़ा (221760)",
            "code": "221760",
            "name": "रा.उ.मा.वि. गनाहेड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO LAMGARA",
            "email": "gssganaherabhinai@gmail.com",
            "mobile": "9461981723"
          },
          {
            "label": "रा.उ.मा.वि. लामगरा (221759)",
            "code": "221759",
            "name": "रा.उ.मा.वि. लामगरा",
            "stype": "राजकीय",
            "peeo": "PEEO LAMGARA",
            "email": "gsslamgara@gmail.com",
            "mobile": "9413134849"
          },
          {
            "label": "रा.उ.मा.वि. नागोला (221772)",
            "code": "221772",
            "name": "रा.उ.मा.वि. नागोला",
            "stype": "राजकीय",
            "peeo": "PEEO NAGOLA",
            "email": "gsssnagola79@gmail.com",
            "mobile": "8955306674"
          },
          {
            "label": "रा.उ.मा.वि. बडला (नागोला) (488781)",
            "code": "488781",
            "name": "रा.उ.मा.वि. बडला (नागोला)",
            "stype": "राजकीय",
            "peeo": "PEEO NAGOLA",
            "email": "oprenusen@gmail.com",
            "mobile": "9413682497"
          },
          {
            "label": "रा.उ.मा.वि. कुरथल (221757)",
            "code": "221757",
            "name": "रा.उ.मा.वि. कुरथल",
            "stype": "राजकीय",
            "peeo": "PEEO NANDSI",
            "email": "govtkurthalajm@gmail.com",
            "mobile": "9829157423"
          },
          {
            "label": "रा.उ.मा.वि. पाडलिया (221766)",
            "code": "221766",
            "name": "रा.उ.मा.वि. पाडलिया",
            "stype": "राजकीय",
            "peeo": "PEEO PADALIYA",
            "email": "gsspadliya@gmail.com",
            "mobile": "9549364023"
          },
          {
            "label": "रा.उ.मा.वि. राममालिया (221785)",
            "code": "221785",
            "name": "रा.उ.मा.वि. राममालिया",
            "stype": "राजकीय",
            "peeo": "PEEO RAMMALIA",
            "email": "ghss.rammaliya@gmail.com",
            "mobile": "9928328808"
          },
          {
            "label": "रा.उ.मा.वि. राताकोट (221775)",
            "code": "221775",
            "name": "रा.उ.मा.वि. राताकोट",
            "stype": "राजकीय",
            "peeo": "PEEO RATAKOT",
            "email": "gssratakot@gmail.com",
            "mobile": "9887753471"
          },
          {
            "label": "रा.उ.मा.वि. घणा (488897)",
            "code": "488897",
            "name": "रा.उ.मा.वि. घणा",
            "stype": "राजकीय",
            "peeo": "PEEO SOBRI",
            "email": "gsssghana401@gmail.com",
            "mobile": "9928994663"
          },
          {
            "label": "कुचामन शिक्षण संस्थान, बांदनवाड़ा (P48759)",
            "code": "P48759",
            "name": "कुचामन शिक्षण संस्थान, बांदनवाड़ा",
            "stype": "निजी",
            "peeo": "PEEO BANDANWARA",
            "email": "kuchamanshikshansansthan@gmail.com",
            "mobile": "7877235353"
          },
          {
            "label": "सुमेर उच्च माध्यमिक विद्यालय, भिनाय (P16865)",
            "code": "P16865",
            "name": "सुमेर उच्च माध्यमिक विद्यालय, भिनाय",
            "stype": "निजी",
            "peeo": "PEEO BHINAY",
            "email": "ssssbhinai@gmail.com",
            "mobile": "8078661911"
          }
        ]
      },
      {
        "signature": "9: गणित | 11: अंग्रेजी साहित्य | 12: भूगोल",
        "classes": [
          {
            "class": "9",
            "subjects": [
              "गणित"
            ]
          },
          {
            "class": "11",
            "subjects": [
              "अंग्रेजी साहित्य"
            ]
          },
          {
            "class": "12",
            "subjects": [
              "भूगोल"
            ]
          }
        ],
        "schools": [
          {
            "label": "गुरुकुल केसरी पब्लिक माध्यमिक विद्यालय, बांदनवाड़ा (P16099)",
            "code": "P16099",
            "name": "गुरुकुल केसरी पब्लिक माध्यमिक विद्यालय, बांदनवाड़ा",
            "stype": "निजी",
            "peeo": "PEEO BANDANWARA",
            "email": "",
            "mobile": "9829395917"
          }
        ]
      }
    ]
  },
  {
    "meta": {
      "id": "04B",
      "slot_key": "04-12-2026 | पारी 2",
      "date": "04-12-2026",
      "date_label": "04.12.2026 (शुक्रवार)",
      "pari": "pari2",
      "pari_label": "द्वितीय पारी (Afternoon)"
    },
    "groups": [
      {
        "signature": "10: गणित",
        "classes": [
          {
            "class": "10",
            "subjects": [
              "गणित"
            ]
          }
        ],
        "schools": [
          {
            "label": "महात्मा गांधी राजकीय विद्यालय, बांदनवाड़ा (221770)",
            "code": "221770",
            "name": "महात्मा गांधी राजकीय विद्यालय, बांदनवाड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO BANDANWARA",
            "email": "ggssbandanwara@gmail.com",
            "mobile": "9649149083"
          },
          {
            "label": "रा.उ.मा.वि. बांदनवाड़ा (221769)",
            "code": "221769",
            "name": "रा.उ.मा.वि. बांदनवाड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO BANDANWARA",
            "email": "gsssbandanwara3579@gmail.com",
            "mobile": "9587293842"
          },
          {
            "label": "महात्मा गांधी राजकीय विद्यालय, भिनाय (221778)",
            "code": "221778",
            "name": "महात्मा गांधी राजकीय विद्यालय, भिनाय",
            "stype": "राजकीय",
            "peeo": "PEEO BHINAY",
            "email": "ggirlshrsecbhinai@gmail.com",
            "mobile": "9468855086"
          },
          {
            "label": "रा.उ.मा.वि. भिनाय (221780)",
            "code": "221780",
            "name": "रा.उ.मा.वि. भिनाय",
            "stype": "राजकीय",
            "peeo": "PEEO BHINAY",
            "email": "principalbhinai123@gmail.com",
            "mobile": "9549240545"
          },
          {
            "label": "रा.उ.मा.वि. बूबकिया (221763)",
            "code": "221763",
            "name": "रा.उ.मा.वि. बूबकिया",
            "stype": "राजकीय",
            "peeo": "PEEO BOOBKIYA",
            "email": "gssboobkiya@gmail.com",
            "mobile": "9252068645"
          },
          {
            "label": "रा.उ.मा.वि. छछून्दरा (221787)",
            "code": "221787",
            "name": "रा.उ.मा.वि. छछून्दरा",
            "stype": "राजकीय",
            "peeo": "PEEO CHHACHHUNDRA",
            "email": "gsschhachhundrabhinai@gmail.com",
            "mobile": "9413781124"
          },
          {
            "label": "महात्मा गांधी राजकीय विद्यालय, देवलिया कलां (221753)",
            "code": "221753",
            "name": "महात्मा गांधी राजकीय विद्यालय, देवलिया कलां",
            "stype": "राजकीय",
            "peeo": "PEEO DEOLIYA KALAN",
            "email": "gssdevliyakala@gmail.com",
            "mobile": "9829835751"
          },
          {
            "label": "रा.उ.मा.वि. देवरिया (488941)",
            "code": "488941",
            "name": "रा.उ.मा.वि. देवरिया",
            "stype": "राजकीय",
            "peeo": "PEEO DEVPURA",
            "email": "gsssdevriya@gmail.com",
            "mobile": "9414550658"
          },
          {
            "label": "रा.उ.मा.वि. रूपपुरा (410704)",
            "code": "410704",
            "name": "रा.उ.मा.वि. रूपपुरा",
            "stype": "राजकीय",
            "peeo": "PEEO DEVPURA",
            "email": "basurmamta238@gmail.com",
            "mobile": "9413225666"
          },
          {
            "label": "रा.उ.मा.वि. एकलसिंघा (221786)",
            "code": "221786",
            "name": "रा.उ.मा.वि. एकलसिंघा",
            "stype": "राजकीय",
            "peeo": "PEEO EKALSEENGA",
            "email": "gsssekalsingha2014@gmail.com",
            "mobile": "7728052397"
          },
          {
            "label": "रा.उ.मा.वि. कनाई कलां (221765)",
            "code": "221765",
            "name": "रा.उ.मा.वि. कनाई कलां",
            "stype": "राजकीय",
            "peeo": "PEEO KANAI KALAN",
            "email": "kanaikalaschool@gmail.com",
            "mobile": "9166233899"
          },
          {
            "label": "रा.उ.मा.वि. निमेड़ा (401778)",
            "code": "401778",
            "name": "रा.उ.मा.वि. निमेड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO KANAI KALAN",
            "email": "dc276954@gmail.com",
            "mobile": "9461249418"
          },
          {
            "label": "रा.उ.मा.वि. करांटी (221773)",
            "code": "221773",
            "name": "रा.उ.मा.वि. करांटी",
            "stype": "राजकीय",
            "peeo": "PEEO KARATI",
            "email": "karantigsss@gmail.com",
            "mobile": "9950736300"
          },
          {
            "label": "रा.बा.उ.मा.वि. खेड़ी (488791)",
            "code": "488791",
            "name": "रा.बा.उ.मा.वि. खेड़ी",
            "stype": "राजकीय",
            "peeo": "PEEO KARATI",
            "email": "meetakshara.bhati@gmail.com",
            "mobile": "8094606900"
          },
          {
            "label": "रा.उ.मा.वि. कैरोट (जेतपुरा) (221767)",
            "code": "221767",
            "name": "रा.उ.मा.वि. कैरोट (जेतपुरा)",
            "stype": "राजकीय",
            "peeo": "PEEO KEROT",
            "email": "principalkairot@gmail.com",
            "mobile": "9929526324"
          },
          {
            "label": "रा.उ.मा.वि. जेतपुरा (221768)",
            "code": "221768",
            "name": "रा.उ.मा.वि. जेतपुरा",
            "stype": "राजकीय",
            "peeo": "PEEO KEROT",
            "email": "govt.sec.school.jetpura@gmail.com",
            "mobile": "9414942132"
          },
          {
            "label": "रा.उ.मा.वि. कुम्हारिया (221777)",
            "code": "221777",
            "name": "रा.उ.मा.वि. कुम्हारिया",
            "stype": "राजकीय",
            "peeo": "PEEO KUMHARIYA",
            "email": "Gssskumhariya108@gmail.com",
            "mobile": "9460690289"
          },
          {
            "label": "रा.उ.मा.वि. निमेड़ा (221761)",
            "code": "221761",
            "name": "रा.उ.मा.वि. निमेड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO LAMGARA",
            "email": "gssnimeda15815@gmail.com",
            "mobile": "9462905104"
          },
          {
            "label": "रा.उ.मा.वि. नांदसी (221756)",
            "code": "221756",
            "name": "रा.उ.मा.वि. नांदसी",
            "stype": "राजकीय",
            "peeo": "PEEO NANDSI",
            "email": "pgsssnandsi@gmail.com",
            "mobile": "9001637473"
          },
          {
            "label": "रा.उ.मा.वि. पाडंगा (221788)",
            "code": "221788",
            "name": "रा.उ.मा.वि. पाडंगा",
            "stype": "राजकीय",
            "peeo": "PEEO PADANGA",
            "email": "gssspadanga@gmail.com",
            "mobile": "7877090975"
          },
          {
            "label": "रा.उ.मा.वि. हीरापुरा (221784)",
            "code": "221784",
            "name": "रा.उ.मा.वि. हीरापुरा",
            "stype": "राजकीय",
            "peeo": "PEEO RAMMALIA",
            "email": "gssheerapura15695@gmail.com",
            "mobile": "9829219564"
          },
          {
            "label": "रा.उ.मा.वि. सिंगावल (221781)",
            "code": "221781",
            "name": "रा.उ.मा.वि. सिंगावल",
            "stype": "राजकीय",
            "peeo": "PEEO SINGAWAL",
            "email": "singawalschool1234@gmail.com",
            "mobile": "8290911983"
          },
          {
            "label": "रा.उ.मा.वि. सोबड़ी (221782)",
            "code": "221782",
            "name": "रा.उ.मा.वि. सोबड़ी",
            "stype": "राजकीय",
            "peeo": "PEEO SOBRI",
            "email": "gsssobri@gmail.com",
            "mobile": "9829487158"
          },
          {
            "label": "टैगोर ग्लोबल स्कूल, एकलसिंघा (P55700)",
            "code": "P55700",
            "name": "टैगोर ग्लोबल स्कूल, एकलसिंघा",
            "stype": "निजी",
            "peeo": "PEEO EKALSEENGA",
            "email": "ravishankarshamra@gmail.com",
            "mobile": "9251300400"
          },
          {
            "label": "द्रोणाचार्य माध्यमिक विद्यालय, भिनाय (P16968)",
            "code": "P16968",
            "name": "द्रोणाचार्य माध्यमिक विद्यालय, भिनाय",
            "stype": "निजी",
            "peeo": "PEEO BHINAY",
            "email": "abmk654@gmail.com",
            "mobile": "9252971704"
          },
          {
            "label": "सन राइज कॉन्वेंट स्कूल, भिनाय (P19678)",
            "code": "P19678",
            "name": "सन राइज कॉन्वेंट स्कूल, भिनाय",
            "stype": "निजी",
            "peeo": "PEEO BHINAY",
            "email": "",
            "mobile": "9413202086"
          },
          {
            "label": "सम्राट इंटरनेशनल स्कूल, बांदनवाड़ा (P16964)",
            "code": "P16964",
            "name": "सम्राट इंटरनेशनल स्कूल, बांदनवाड़ा",
            "stype": "निजी",
            "peeo": "PEEO BANDANWARA",
            "email": "samratschool2010@gmail.com",
            "mobile": "9950000855"
          },
          {
            "label": "सिद्धार्थ इंटरनेशनल स्कूल, बांदनवाड़ा (P19054)",
            "code": "P19054",
            "name": "सिद्धार्थ इंटरनेशनल स्कूल, बांदनवाड़ा",
            "stype": "निजी",
            "peeo": "PEEO BANDANWARA",
            "email": "narendrasenuep@gmail.com",
            "mobile": "9784505003"
          }
        ]
      },
      {
        "signature": "10: गणित | 11: भूगोल",
        "classes": [
          {
            "class": "10",
            "subjects": [
              "गणित"
            ]
          },
          {
            "class": "11",
            "subjects": [
              "भूगोल"
            ]
          }
        ],
        "schools": [
          {
            "label": "रा.उ.मा.वि. रेलवे कॉलोनी, बांदनवाड़ा (221771)",
            "code": "221771",
            "name": "रा.उ.मा.वि. रेलवे कॉलोनी, बांदनवाड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO BANDANWARA",
            "email": "gssrcb@gmail.com",
            "mobile": "8949599466"
          },
          {
            "label": "रा.उ.मा.वि. बड़गांव (सूरखण्ड) (221764)",
            "code": "221764",
            "name": "रा.उ.मा.वि. बड़गांव (सूरखण्ड)",
            "stype": "राजकीय",
            "peeo": "PEEO BARGAON",
            "email": "gahssbadgaon2015@gmail.com",
            "mobile": "9001450275"
          },
          {
            "label": "रा.उ.मा.वि. बड़ली (221755)",
            "code": "221755",
            "name": "रा.उ.मा.वि. बड़ली",
            "stype": "राजकीय",
            "peeo": "PEEO BARLI",
            "email": "gsssbarliajm@gmail.com",
            "mobile": "9950985201"
          },
          {
            "label": "रा.बा.उ.मा.वि. बड़ली (506830)",
            "code": "506830",
            "name": "रा.बा.उ.मा.वि. बड़ली",
            "stype": "राजकीय",
            "peeo": "PEEO BARLI",
            "email": "pukhrajdev1977@gmail.com",
            "mobile": "9667157047"
          },
          {
            "label": "रा.उ.मा.वि. पीपलिया (485033)",
            "code": "485033",
            "name": "रा.उ.मा.वि. पीपलिया",
            "stype": "राजकीय",
            "peeo": "PEEO BOOBKIYA",
            "email": "balveerujjawal85@gmail.com",
            "mobile": "9784793783"
          },
          {
            "label": "रा.उ.मा.वि. चापानेरी (221758)",
            "code": "221758",
            "name": "रा.उ.मा.वि. चापानेरी",
            "stype": "राजकीय",
            "peeo": "PEEO CHAPANERI",
            "email": "gssschampaneri@gmail.com",
            "mobile": "9462507510"
          },
          {
            "label": "रा.बा.उ.मा.वि. चापानेरी (494626)",
            "code": "494626",
            "name": "रा.बा.उ.मा.वि. चापानेरी",
            "stype": "राजकीय",
            "peeo": "PEEO CHAPANERI",
            "email": "buntychopdar@gmail.com",
            "mobile": "9602676785"
          },
          {
            "label": "रा.उ.मा.वि. सेदरिया (488946)",
            "code": "488946",
            "name": "रा.उ.मा.वि. सेदरिया",
            "stype": "राजकीय",
            "peeo": "PEEO CHHACHHUNDRA",
            "email": "ritusharmaajm0145@gmail.com",
            "mobile": "9829790044"
          },
          {
            "label": "पीएम श्री रा.उ.मा.वि. देवलिया कलां (221754)",
            "code": "221754",
            "name": "पीएम श्री रा.उ.मा.वि. देवलिया कलां",
            "stype": "राजकीय",
            "peeo": "PEEO DEOLIYA KALAN",
            "email": "deoliakalan105@gmail.com",
            "mobile": "9414343109"
          },
          {
            "label": "रा.उ.मा.वि. धांतोल (221783)",
            "code": "221783",
            "name": "रा.उ.मा.वि. धांतोल",
            "stype": "राजकीय",
            "peeo": "PEEO DHANTOL",
            "email": "gssdhantol2013@gmail.com",
            "mobile": "9413695182"
          },
          {
            "label": "पीएम श्री रा.उ.मा.वि. बगराई (485030)",
            "code": "485030",
            "name": "पीएम श्री रा.उ.मा.वि. बगराई",
            "stype": "राजकीय",
            "peeo": "PEEO GURHA KHURD",
            "email": "pmshrigsssbagrai@gmail.com",
            "mobile": "9929527319"
          },
          {
            "label": "रा.उ.मा.वि. गुढ़ा खुर्द (221762)",
            "code": "221762",
            "name": "रा.उ.मा.वि. गुढ़ा खुर्द",
            "stype": "राजकीय",
            "peeo": "PEEO GURHA KHURD",
            "email": "govt.ss.gudhakhurd.bhinai@gmail.com",
            "mobile": "9414554344"
          },
          {
            "label": "रा.उ.मा.वि. खेड़ी (221774)",
            "code": "221774",
            "name": "रा.उ.मा.वि. खेड़ी",
            "stype": "राजकीय",
            "peeo": "PEEO KARATI",
            "email": "khedigss@gmail.com",
            "mobile": "8107098772"
          },
          {
            "label": "रा.उ.मा.वि. गनाहेड़ा (221760)",
            "code": "221760",
            "name": "रा.उ.मा.वि. गनाहेड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO LAMGARA",
            "email": "gssganaherabhinai@gmail.com",
            "mobile": "9461981723"
          },
          {
            "label": "रा.उ.मा.वि. लामगरा (221759)",
            "code": "221759",
            "name": "रा.उ.मा.वि. लामगरा",
            "stype": "राजकीय",
            "peeo": "PEEO LAMGARA",
            "email": "gsslamgara@gmail.com",
            "mobile": "9413134849"
          },
          {
            "label": "रा.उ.मा.वि. नागोला (221772)",
            "code": "221772",
            "name": "रा.उ.मा.वि. नागोला",
            "stype": "राजकीय",
            "peeo": "PEEO NAGOLA",
            "email": "gsssnagola79@gmail.com",
            "mobile": "8955306674"
          },
          {
            "label": "रा.उ.मा.वि. बडला (नागोला) (488781)",
            "code": "488781",
            "name": "रा.उ.मा.वि. बडला (नागोला)",
            "stype": "राजकीय",
            "peeo": "PEEO NAGOLA",
            "email": "oprenusen@gmail.com",
            "mobile": "9413682497"
          },
          {
            "label": "रा.उ.मा.वि. कुरथल (221757)",
            "code": "221757",
            "name": "रा.उ.मा.वि. कुरथल",
            "stype": "राजकीय",
            "peeo": "PEEO NANDSI",
            "email": "govtkurthalajm@gmail.com",
            "mobile": "9829157423"
          },
          {
            "label": "रा.बा.उ.मा.वि. नांदसी (410632)",
            "code": "410632",
            "name": "रा.बा.उ.मा.वि. नांदसी",
            "stype": "राजकीय",
            "peeo": "PEEO NANDSI",
            "email": "Sureshmaan649@gmail.com",
            "mobile": "7073800244"
          },
          {
            "label": "रा.उ.मा.वि. पाडलिया (221766)",
            "code": "221766",
            "name": "रा.उ.मा.वि. पाडलिया",
            "stype": "राजकीय",
            "peeo": "PEEO PADALIYA",
            "email": "gsspadliya@gmail.com",
            "mobile": "9549364023"
          },
          {
            "label": "रा.उ.मा.वि. राममालिया (221785)",
            "code": "221785",
            "name": "रा.उ.मा.वि. राममालिया",
            "stype": "राजकीय",
            "peeo": "PEEO RAMMALIA",
            "email": "ghss.rammaliya@gmail.com",
            "mobile": "9928328808"
          },
          {
            "label": "रा.उ.मा.वि. राताकोट (221775)",
            "code": "221775",
            "name": "रा.उ.मा.वि. राताकोट",
            "stype": "राजकीय",
            "peeo": "PEEO RATAKOT",
            "email": "gssratakot@gmail.com",
            "mobile": "9887753471"
          },
          {
            "label": "रा.उ.मा.वि. घणा (488897)",
            "code": "488897",
            "name": "रा.उ.मा.वि. घणा",
            "stype": "राजकीय",
            "peeo": "PEEO SOBRI",
            "email": "gsssghana401@gmail.com",
            "mobile": "9928994663"
          },
          {
            "label": "कुचामन शिक्षण संस्थान, बांदनवाड़ा (P48759)",
            "code": "P48759",
            "name": "कुचामन शिक्षण संस्थान, बांदनवाड़ा",
            "stype": "निजी",
            "peeo": "PEEO BANDANWARA",
            "email": "kuchamanshikshansansthan@gmail.com",
            "mobile": "7877235353"
          },
          {
            "label": "सुमेर उच्च माध्यमिक विद्यालय, भिनाय (P16865)",
            "code": "P16865",
            "name": "सुमेर उच्च माध्यमिक विद्यालय, भिनाय",
            "stype": "निजी",
            "peeo": "PEEO BHINAY",
            "email": "ssssbhinai@gmail.com",
            "mobile": "8078661911"
          }
        ]
      },
      {
        "signature": "10: गणित | 11: भूगोल | 12: अंग्रेजी साहित्य",
        "classes": [
          {
            "class": "10",
            "subjects": [
              "गणित"
            ]
          },
          {
            "class": "11",
            "subjects": [
              "भूगोल"
            ]
          },
          {
            "class": "12",
            "subjects": [
              "अंग्रेजी साहित्य"
            ]
          }
        ],
        "schools": [
          {
            "label": "गुरुकुल केसरी पब्लिक माध्यमिक विद्यालय, बांदनवाड़ा (P16099)",
            "code": "P16099",
            "name": "गुरुकुल केसरी पब्लिक माध्यमिक विद्यालय, बांदनवाड़ा",
            "stype": "निजी",
            "peeo": "PEEO BANDANWARA",
            "email": "",
            "mobile": "9829395917"
          }
        ]
      }
    ]
  },
  {
    "meta": {
      "id": "05A",
      "slot_key": "05-12-2026 | पारी 1",
      "date": "05-12-2026",
      "date_label": "05.12.2026 (शनिवार)",
      "pari": "pari1",
      "pari_label": "प्रथम पारी (Morning)"
    },
    "groups": [
      {
        "signature": "9: सूचना प्रौद्योगिकी की अवधारणा | 10: शारीरिक एवं स्वास्थ्य शिक्षा",
        "classes": [
          {
            "class": "9",
            "subjects": [
              "सूचना प्रौद्योगिकी की अवधारणा"
            ]
          },
          {
            "class": "10",
            "subjects": [
              "शारीरिक एवं स्वास्थ्य शिक्षा"
            ]
          }
        ],
        "schools": [
          {
            "label": "महात्मा गांधी राजकीय विद्यालय, बांदनवाड़ा (221770)",
            "code": "221770",
            "name": "महात्मा गांधी राजकीय विद्यालय, बांदनवाड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO BANDANWARA",
            "email": "ggssbandanwara@gmail.com",
            "mobile": "9649149083"
          },
          {
            "label": "रा.उ.मा.वि. बड़गांव (सूरखण्ड) (221764)",
            "code": "221764",
            "name": "रा.उ.मा.वि. बड़गांव (सूरखण्ड)",
            "stype": "राजकीय",
            "peeo": "PEEO BARGAON",
            "email": "gahssbadgaon2015@gmail.com",
            "mobile": "9001450275"
          },
          {
            "label": "रा.उ.मा.वि. बड़ली (221755)",
            "code": "221755",
            "name": "रा.उ.मा.वि. बड़ली",
            "stype": "राजकीय",
            "peeo": "PEEO BARLI",
            "email": "gsssbarliajm@gmail.com",
            "mobile": "9950985201"
          },
          {
            "label": "रा.उ.मा.वि. चापानेरी (221758)",
            "code": "221758",
            "name": "रा.उ.मा.वि. चापानेरी",
            "stype": "राजकीय",
            "peeo": "PEEO CHAPANERI",
            "email": "gssschampaneri@gmail.com",
            "mobile": "9462507510"
          },
          {
            "label": "रा.उ.मा.वि. रूपपुरा (410704)",
            "code": "410704",
            "name": "रा.उ.मा.वि. रूपपुरा",
            "stype": "राजकीय",
            "peeo": "PEEO DEVPURA",
            "email": "basurmamta238@gmail.com",
            "mobile": "9413225666"
          },
          {
            "label": "पीएम श्री रा.उ.मा.वि. बगराई (485030)",
            "code": "485030",
            "name": "पीएम श्री रा.उ.मा.वि. बगराई",
            "stype": "राजकीय",
            "peeo": "PEEO GURHA KHURD",
            "email": "pmshrigsssbagrai@gmail.com",
            "mobile": "9929527319"
          },
          {
            "label": "रा.उ.मा.वि. खेड़ी (221774)",
            "code": "221774",
            "name": "रा.उ.मा.वि. खेड़ी",
            "stype": "राजकीय",
            "peeo": "PEEO KARATI",
            "email": "khedigss@gmail.com",
            "mobile": "8107098772"
          },
          {
            "label": "रा.उ.मा.वि. लामगरा (221759)",
            "code": "221759",
            "name": "रा.उ.मा.वि. लामगरा",
            "stype": "राजकीय",
            "peeo": "PEEO LAMGARA",
            "email": "gsslamgara@gmail.com",
            "mobile": "9413134849"
          },
          {
            "label": "रा.उ.मा.वि. पाडलिया (221766)",
            "code": "221766",
            "name": "रा.उ.मा.वि. पाडलिया",
            "stype": "राजकीय",
            "peeo": "PEEO PADALIYA",
            "email": "gsspadliya@gmail.com",
            "mobile": "9549364023"
          },
          {
            "label": "टैगोर ग्लोबल स्कूल, एकलसिंघा (P55700)",
            "code": "P55700",
            "name": "टैगोर ग्लोबल स्कूल, एकलसिंघा",
            "stype": "निजी",
            "peeo": "PEEO EKALSEENGA",
            "email": "ravishankarshamra@gmail.com",
            "mobile": "9251300400"
          },
          {
            "label": "द्रोणाचार्य माध्यमिक विद्यालय, भिनाय (P16968)",
            "code": "P16968",
            "name": "द्रोणाचार्य माध्यमिक विद्यालय, भिनाय",
            "stype": "निजी",
            "peeo": "PEEO BHINAY",
            "email": "abmk654@gmail.com",
            "mobile": "9252971704"
          },
          {
            "label": "सन राइज कॉन्वेंट स्कूल, भिनाय (P19678)",
            "code": "P19678",
            "name": "सन राइज कॉन्वेंट स्कूल, भिनाय",
            "stype": "निजी",
            "peeo": "PEEO BHINAY",
            "email": "",
            "mobile": "9413202086"
          },
          {
            "label": "सम्राट इंटरनेशनल स्कूल, बांदनवाड़ा (P16964)",
            "code": "P16964",
            "name": "सम्राट इंटरनेशनल स्कूल, बांदनवाड़ा",
            "stype": "निजी",
            "peeo": "PEEO BANDANWARA",
            "email": "samratschool2010@gmail.com",
            "mobile": "9950000855"
          },
          {
            "label": "सिद्धार्थ इंटरनेशनल स्कूल, बांदनवाड़ा (P19054)",
            "code": "P19054",
            "name": "सिद्धार्थ इंटरनेशनल स्कूल, बांदनवाड़ा",
            "stype": "निजी",
            "peeo": "PEEO BANDANWARA",
            "email": "narendrasenuep@gmail.com",
            "mobile": "9784505003"
          }
        ]
      },
      {
        "signature": "9: सूचना प्रौद्योगिकी की अवधारणा | 10: शारीरिक एवं स्वास्थ्य शिक्षा | 11: हिन्दी साहित्य, भौतिक विज्ञान | 12: कृषि विज्ञान",
        "classes": [
          {
            "class": "9",
            "subjects": [
              "सूचना प्रौद्योगिकी की अवधारणा"
            ]
          },
          {
            "class": "10",
            "subjects": [
              "शारीरिक एवं स्वास्थ्य शिक्षा"
            ]
          },
          {
            "class": "11",
            "subjects": [
              "हिन्दी साहित्य",
              "भौतिक विज्ञान"
            ]
          },
          {
            "class": "12",
            "subjects": [
              "कृषि विज्ञान"
            ]
          }
        ],
        "schools": [
          {
            "label": "रा.उ.मा.वि. बांदनवाड़ा (221769)",
            "code": "221769",
            "name": "रा.उ.मा.वि. बांदनवाड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO BANDANWARA",
            "email": "gsssbandanwara3579@gmail.com",
            "mobile": "9587293842"
          },
          {
            "label": "गुरुकुल केसरी पब्लिक माध्यमिक विद्यालय, बांदनवाड़ा (P16099)",
            "code": "P16099",
            "name": "गुरुकुल केसरी पब्लिक माध्यमिक विद्यालय, बांदनवाड़ा",
            "stype": "निजी",
            "peeo": "PEEO BANDANWARA",
            "email": "",
            "mobile": "9829395917"
          }
        ]
      },
      {
        "signature": "9: सूचना प्रौद्योगिकी की अवधारणा | 10: शारीरिक एवं स्वास्थ्य शिक्षा | 11: हिन्दी साहित्य",
        "classes": [
          {
            "class": "9",
            "subjects": [
              "सूचना प्रौद्योगिकी की अवधारणा"
            ]
          },
          {
            "class": "10",
            "subjects": [
              "शारीरिक एवं स्वास्थ्य शिक्षा"
            ]
          },
          {
            "class": "11",
            "subjects": [
              "हिन्दी साहित्य"
            ]
          }
        ],
        "schools": [
          {
            "label": "रा.उ.मा.वि. रेलवे कॉलोनी, बांदनवाड़ा (221771)",
            "code": "221771",
            "name": "रा.उ.मा.वि. रेलवे कॉलोनी, बांदनवाड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO BANDANWARA",
            "email": "gssrcb@gmail.com",
            "mobile": "8949599466"
          },
          {
            "label": "रा.बा.उ.मा.वि. बड़ली (506830)",
            "code": "506830",
            "name": "रा.बा.उ.मा.वि. बड़ली",
            "stype": "राजकीय",
            "peeo": "PEEO BARLI",
            "email": "pukhrajdev1977@gmail.com",
            "mobile": "9667157047"
          },
          {
            "label": "रा.उ.मा.वि. पीपलिया (485033)",
            "code": "485033",
            "name": "रा.उ.मा.वि. पीपलिया",
            "stype": "राजकीय",
            "peeo": "PEEO BOOBKIYA",
            "email": "balveerujjawal85@gmail.com",
            "mobile": "9784793783"
          },
          {
            "label": "रा.उ.मा.वि. बूबकिया (221763)",
            "code": "221763",
            "name": "रा.उ.मा.वि. बूबकिया",
            "stype": "राजकीय",
            "peeo": "PEEO BOOBKIYA",
            "email": "gssboobkiya@gmail.com",
            "mobile": "9252068645"
          },
          {
            "label": "रा.बा.उ.मा.वि. चापानेरी (494626)",
            "code": "494626",
            "name": "रा.बा.उ.मा.वि. चापानेरी",
            "stype": "राजकीय",
            "peeo": "PEEO CHAPANERI",
            "email": "buntychopdar@gmail.com",
            "mobile": "9602676785"
          },
          {
            "label": "रा.उ.मा.वि. छछून्दरा (221787)",
            "code": "221787",
            "name": "रा.उ.मा.वि. छछून्दरा",
            "stype": "राजकीय",
            "peeo": "PEEO CHHACHHUNDRA",
            "email": "gsschhachhundrabhinai@gmail.com",
            "mobile": "9413781124"
          },
          {
            "label": "रा.उ.मा.वि. देवरिया (488941)",
            "code": "488941",
            "name": "रा.उ.मा.वि. देवरिया",
            "stype": "राजकीय",
            "peeo": "PEEO DEVPURA",
            "email": "gsssdevriya@gmail.com",
            "mobile": "9414550658"
          },
          {
            "label": "रा.उ.मा.वि. धांतोल (221783)",
            "code": "221783",
            "name": "रा.उ.मा.वि. धांतोल",
            "stype": "राजकीय",
            "peeo": "PEEO DHANTOL",
            "email": "gssdhantol2013@gmail.com",
            "mobile": "9413695182"
          },
          {
            "label": "रा.उ.मा.वि. एकलसिंघा (221786)",
            "code": "221786",
            "name": "रा.उ.मा.वि. एकलसिंघा",
            "stype": "राजकीय",
            "peeo": "PEEO EKALSEENGA",
            "email": "gsssekalsingha2014@gmail.com",
            "mobile": "7728052397"
          },
          {
            "label": "रा.उ.मा.वि. गुढ़ा खुर्द (221762)",
            "code": "221762",
            "name": "रा.उ.मा.वि. गुढ़ा खुर्द",
            "stype": "राजकीय",
            "peeo": "PEEO GURHA KHURD",
            "email": "govt.ss.gudhakhurd.bhinai@gmail.com",
            "mobile": "9414554344"
          },
          {
            "label": "रा.उ.मा.वि. कनाई कलां (221765)",
            "code": "221765",
            "name": "रा.उ.मा.वि. कनाई कलां",
            "stype": "राजकीय",
            "peeo": "PEEO KANAI KALAN",
            "email": "kanaikalaschool@gmail.com",
            "mobile": "9166233899"
          },
          {
            "label": "रा.उ.मा.वि. निमेड़ा (401778)",
            "code": "401778",
            "name": "रा.उ.मा.वि. निमेड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO KANAI KALAN",
            "email": "dc276954@gmail.com",
            "mobile": "9461249418"
          },
          {
            "label": "रा.उ.मा.वि. करांटी (221773)",
            "code": "221773",
            "name": "रा.उ.मा.वि. करांटी",
            "stype": "राजकीय",
            "peeo": "PEEO KARATI",
            "email": "karantigsss@gmail.com",
            "mobile": "9950736300"
          },
          {
            "label": "रा.बा.उ.मा.वि. खेड़ी (488791)",
            "code": "488791",
            "name": "रा.बा.उ.मा.वि. खेड़ी",
            "stype": "राजकीय",
            "peeo": "PEEO KARATI",
            "email": "meetakshara.bhati@gmail.com",
            "mobile": "8094606900"
          },
          {
            "label": "रा.उ.मा.वि. कैरोट (जेतपुरा) (221767)",
            "code": "221767",
            "name": "रा.उ.मा.वि. कैरोट (जेतपुरा)",
            "stype": "राजकीय",
            "peeo": "PEEO KEROT",
            "email": "principalkairot@gmail.com",
            "mobile": "9929526324"
          },
          {
            "label": "रा.उ.मा.वि. जेतपुरा (221768)",
            "code": "221768",
            "name": "रा.उ.मा.वि. जेतपुरा",
            "stype": "राजकीय",
            "peeo": "PEEO KEROT",
            "email": "govt.sec.school.jetpura@gmail.com",
            "mobile": "9414942132"
          },
          {
            "label": "रा.उ.मा.वि. कुम्हारिया (221777)",
            "code": "221777",
            "name": "रा.उ.मा.वि. कुम्हारिया",
            "stype": "राजकीय",
            "peeo": "PEEO KUMHARIYA",
            "email": "Gssskumhariya108@gmail.com",
            "mobile": "9460690289"
          },
          {
            "label": "रा.उ.मा.वि. गनाहेड़ा (221760)",
            "code": "221760",
            "name": "रा.उ.मा.वि. गनाहेड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO LAMGARA",
            "email": "gssganaherabhinai@gmail.com",
            "mobile": "9461981723"
          },
          {
            "label": "रा.उ.मा.वि. निमेड़ा (221761)",
            "code": "221761",
            "name": "रा.उ.मा.वि. निमेड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO LAMGARA",
            "email": "gssnimeda15815@gmail.com",
            "mobile": "9462905104"
          },
          {
            "label": "रा.उ.मा.वि. बडला (नागोला) (488781)",
            "code": "488781",
            "name": "रा.उ.मा.वि. बडला (नागोला)",
            "stype": "राजकीय",
            "peeo": "PEEO NAGOLA",
            "email": "oprenusen@gmail.com",
            "mobile": "9413682497"
          },
          {
            "label": "रा.उ.मा.वि. कुरथल (221757)",
            "code": "221757",
            "name": "रा.उ.मा.वि. कुरथल",
            "stype": "राजकीय",
            "peeo": "PEEO NANDSI",
            "email": "govtkurthalajm@gmail.com",
            "mobile": "9829157423"
          },
          {
            "label": "रा.उ.मा.वि. नांदसी (221756)",
            "code": "221756",
            "name": "रा.उ.मा.वि. नांदसी",
            "stype": "राजकीय",
            "peeo": "PEEO NANDSI",
            "email": "pgsssnandsi@gmail.com",
            "mobile": "9001637473"
          },
          {
            "label": "रा.बा.उ.मा.वि. नांदसी (410632)",
            "code": "410632",
            "name": "रा.बा.उ.मा.वि. नांदसी",
            "stype": "राजकीय",
            "peeo": "PEEO NANDSI",
            "email": "Sureshmaan649@gmail.com",
            "mobile": "7073800244"
          },
          {
            "label": "रा.उ.मा.वि. पाडंगा (221788)",
            "code": "221788",
            "name": "रा.उ.मा.वि. पाडंगा",
            "stype": "राजकीय",
            "peeo": "PEEO PADANGA",
            "email": "gssspadanga@gmail.com",
            "mobile": "7877090975"
          },
          {
            "label": "रा.उ.मा.वि. राममालिया (221785)",
            "code": "221785",
            "name": "रा.उ.मा.वि. राममालिया",
            "stype": "राजकीय",
            "peeo": "PEEO RAMMALIA",
            "email": "ghss.rammaliya@gmail.com",
            "mobile": "9928328808"
          },
          {
            "label": "रा.उ.मा.वि. हीरापुरा (221784)",
            "code": "221784",
            "name": "रा.उ.मा.वि. हीरापुरा",
            "stype": "राजकीय",
            "peeo": "PEEO RAMMALIA",
            "email": "gssheerapura15695@gmail.com",
            "mobile": "9829219564"
          },
          {
            "label": "रा.उ.मा.वि. राताकोट (221775)",
            "code": "221775",
            "name": "रा.उ.मा.वि. राताकोट",
            "stype": "राजकीय",
            "peeo": "PEEO RATAKOT",
            "email": "gssratakot@gmail.com",
            "mobile": "9887753471"
          },
          {
            "label": "रा.उ.मा.वि. सिंगावल (221781)",
            "code": "221781",
            "name": "रा.उ.मा.वि. सिंगावल",
            "stype": "राजकीय",
            "peeo": "PEEO SINGAWAL",
            "email": "singawalschool1234@gmail.com",
            "mobile": "8290911983"
          },
          {
            "label": "रा.उ.मा.वि. घणा (488897)",
            "code": "488897",
            "name": "रा.उ.मा.वि. घणा",
            "stype": "राजकीय",
            "peeo": "PEEO SOBRI",
            "email": "gsssghana401@gmail.com",
            "mobile": "9928994663"
          },
          {
            "label": "रा.उ.मा.वि. सोबड़ी (221782)",
            "code": "221782",
            "name": "रा.उ.मा.वि. सोबड़ी",
            "stype": "राजकीय",
            "peeo": "PEEO SOBRI",
            "email": "gsssobri@gmail.com",
            "mobile": "9829487158"
          },
          {
            "label": "सुमेर उच्च माध्यमिक विद्यालय, भिनाय (P16865)",
            "code": "P16865",
            "name": "सुमेर उच्च माध्यमिक विद्यालय, भिनाय",
            "stype": "निजी",
            "peeo": "PEEO BHINAY",
            "email": "ssssbhinai@gmail.com",
            "mobile": "8078661911"
          }
        ]
      },
      {
        "signature": "9: सूचना प्रौद्योगिकी की अवधारणा | 10: शारीरिक एवं स्वास्थ्य शिक्षा | 11: हिन्दी साहित्य, भौतिक विज्ञान",
        "classes": [
          {
            "class": "9",
            "subjects": [
              "सूचना प्रौद्योगिकी की अवधारणा"
            ]
          },
          {
            "class": "10",
            "subjects": [
              "शारीरिक एवं स्वास्थ्य शिक्षा"
            ]
          },
          {
            "class": "11",
            "subjects": [
              "हिन्दी साहित्य",
              "भौतिक विज्ञान"
            ]
          }
        ],
        "schools": [
          {
            "label": "महात्मा गांधी राजकीय विद्यालय, भिनाय (221778)",
            "code": "221778",
            "name": "महात्मा गांधी राजकीय विद्यालय, भिनाय",
            "stype": "राजकीय",
            "peeo": "PEEO BHINAY",
            "email": "ggirlshrsecbhinai@gmail.com",
            "mobile": "9468855086"
          },
          {
            "label": "कुचामन शिक्षण संस्थान, बांदनवाड़ा (P48759)",
            "code": "P48759",
            "name": "कुचामन शिक्षण संस्थान, बांदनवाड़ा",
            "stype": "निजी",
            "peeo": "PEEO BANDANWARA",
            "email": "kuchamanshikshansansthan@gmail.com",
            "mobile": "7877235353"
          }
        ]
      },
      {
        "signature": "9: सूचना प्रौद्योगिकी की अवधारणा | 10: शारीरिक एवं स्वास्थ्य शिक्षा | 11: हिन्दी साहित्य, उर्दू साहित्य, लेखाशास्त्र, भौतिक विज्ञान | 12: संस्कृत साहित्य, कृषि विज्ञान",
        "classes": [
          {
            "class": "9",
            "subjects": [
              "सूचना प्रौद्योगिकी की अवधारणा"
            ]
          },
          {
            "class": "10",
            "subjects": [
              "शारीरिक एवं स्वास्थ्य शिक्षा"
            ]
          },
          {
            "class": "11",
            "subjects": [
              "हिन्दी साहित्य",
              "उर्दू साहित्य",
              "लेखाशास्त्र",
              "भौतिक विज्ञान"
            ]
          },
          {
            "class": "12",
            "subjects": [
              "संस्कृत साहित्य",
              "कृषि विज्ञान"
            ]
          }
        ],
        "schools": [
          {
            "label": "रा.उ.मा.वि. भिनाय (221780)",
            "code": "221780",
            "name": "रा.उ.मा.वि. भिनाय",
            "stype": "राजकीय",
            "peeo": "PEEO BHINAY",
            "email": "principalbhinai123@gmail.com",
            "mobile": "9549240545"
          }
        ]
      },
      {
        "signature": "9: सूचना प्रौद्योगिकी की अवधारणा | 10: शारीरिक एवं स्वास्थ्य शिक्षा | 12: संस्कृत साहित्य",
        "classes": [
          {
            "class": "9",
            "subjects": [
              "सूचना प्रौद्योगिकी की अवधारणा"
            ]
          },
          {
            "class": "10",
            "subjects": [
              "शारीरिक एवं स्वास्थ्य शिक्षा"
            ]
          },
          {
            "class": "12",
            "subjects": [
              "संस्कृत साहित्य"
            ]
          }
        ],
        "schools": [
          {
            "label": "रा.उ.मा.वि. सेदरिया (488946)",
            "code": "488946",
            "name": "रा.उ.मा.वि. सेदरिया",
            "stype": "राजकीय",
            "peeo": "PEEO CHHACHHUNDRA",
            "email": "ritusharmaajm0145@gmail.com",
            "mobile": "9829790044"
          }
        ]
      },
      {
        "signature": "9: सूचना प्रौद्योगिकी की अवधारणा | 10: शारीरिक एवं स्वास्थ्य शिक्षा | 11: भौतिक विज्ञान",
        "classes": [
          {
            "class": "9",
            "subjects": [
              "सूचना प्रौद्योगिकी की अवधारणा"
            ]
          },
          {
            "class": "10",
            "subjects": [
              "शारीरिक एवं स्वास्थ्य शिक्षा"
            ]
          },
          {
            "class": "11",
            "subjects": [
              "भौतिक विज्ञान"
            ]
          }
        ],
        "schools": [
          {
            "label": "पीएम श्री रा.उ.मा.वि. देवलिया कलां (221754)",
            "code": "221754",
            "name": "पीएम श्री रा.उ.मा.वि. देवलिया कलां",
            "stype": "राजकीय",
            "peeo": "PEEO DEOLIYA KALAN",
            "email": "deoliakalan105@gmail.com",
            "mobile": "9414343109"
          },
          {
            "label": "महात्मा गांधी राजकीय विद्यालय, देवलिया कलां (221753)",
            "code": "221753",
            "name": "महात्मा गांधी राजकीय विद्यालय, देवलिया कलां",
            "stype": "राजकीय",
            "peeo": "PEEO DEOLIYA KALAN",
            "email": "gssdevliyakala@gmail.com",
            "mobile": "9829835751"
          },
          {
            "label": "रा.उ.मा.वि. नागोला (221772)",
            "code": "221772",
            "name": "रा.उ.मा.वि. नागोला",
            "stype": "राजकीय",
            "peeo": "PEEO NAGOLA",
            "email": "gsssnagola79@gmail.com",
            "mobile": "8955306674"
          }
        ]
      },
      {
        "signature": "9: सूचना प्रौद्योगिकी की अवधारणा",
        "classes": [
          {
            "class": "9",
            "subjects": [
              "सूचना प्रौद्योगिकी की अवधारणा"
            ]
          }
        ],
        "schools": [
          {
            "label": "रा.उ.मा.वि. झीपिया (221776)",
            "code": "221776",
            "name": "रा.उ.मा.वि. झीपिया",
            "stype": "राजकीय",
            "peeo": "PEEO RATAKOT",
            "email": "gssjhipia@gmail.com",
            "mobile": "9468751626"
          }
        ]
      }
    ]
  },
  {
    "meta": {
      "id": "05B",
      "slot_key": "05-12-2026 | पारी 2",
      "date": "05-12-2026",
      "date_label": "05.12.2026 (शनिवार)",
      "pari": "pari2",
      "pari_label": "द्वितीय पारी (Afternoon)"
    },
    "groups": [
      {
        "signature": "9: शारीरिक एवं स्वास्थ्य शिक्षा | 10: सूचना प्रौद्योगिकी की अवधारणा",
        "classes": [
          {
            "class": "9",
            "subjects": [
              "शारीरिक एवं स्वास्थ्य शिक्षा"
            ]
          },
          {
            "class": "10",
            "subjects": [
              "सूचना प्रौद्योगिकी की अवधारणा"
            ]
          }
        ],
        "schools": [
          {
            "label": "महात्मा गांधी राजकीय विद्यालय, बांदनवाड़ा (221770)",
            "code": "221770",
            "name": "महात्मा गांधी राजकीय विद्यालय, बांदनवाड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO BANDANWARA",
            "email": "ggssbandanwara@gmail.com",
            "mobile": "9649149083"
          },
          {
            "label": "रा.उ.मा.वि. बड़गांव (सूरखण्ड) (221764)",
            "code": "221764",
            "name": "रा.उ.मा.वि. बड़गांव (सूरखण्ड)",
            "stype": "राजकीय",
            "peeo": "PEEO BARGAON",
            "email": "gahssbadgaon2015@gmail.com",
            "mobile": "9001450275"
          },
          {
            "label": "रा.उ.मा.वि. बड़ली (221755)",
            "code": "221755",
            "name": "रा.उ.मा.वि. बड़ली",
            "stype": "राजकीय",
            "peeo": "PEEO BARLI",
            "email": "gsssbarliajm@gmail.com",
            "mobile": "9950985201"
          },
          {
            "label": "रा.उ.मा.वि. चापानेरी (221758)",
            "code": "221758",
            "name": "रा.उ.मा.वि. चापानेरी",
            "stype": "राजकीय",
            "peeo": "PEEO CHAPANERI",
            "email": "gssschampaneri@gmail.com",
            "mobile": "9462507510"
          },
          {
            "label": "रा.उ.मा.वि. रूपपुरा (410704)",
            "code": "410704",
            "name": "रा.उ.मा.वि. रूपपुरा",
            "stype": "राजकीय",
            "peeo": "PEEO DEVPURA",
            "email": "basurmamta238@gmail.com",
            "mobile": "9413225666"
          },
          {
            "label": "पीएम श्री रा.उ.मा.वि. बगराई (485030)",
            "code": "485030",
            "name": "पीएम श्री रा.उ.मा.वि. बगराई",
            "stype": "राजकीय",
            "peeo": "PEEO GURHA KHURD",
            "email": "pmshrigsssbagrai@gmail.com",
            "mobile": "9929527319"
          },
          {
            "label": "रा.उ.मा.वि. खेड़ी (221774)",
            "code": "221774",
            "name": "रा.उ.मा.वि. खेड़ी",
            "stype": "राजकीय",
            "peeo": "PEEO KARATI",
            "email": "khedigss@gmail.com",
            "mobile": "8107098772"
          },
          {
            "label": "रा.बा.उ.मा.वि. खेड़ी (488791)",
            "code": "488791",
            "name": "रा.बा.उ.मा.वि. खेड़ी",
            "stype": "राजकीय",
            "peeo": "PEEO KARATI",
            "email": "meetakshara.bhati@gmail.com",
            "mobile": "8094606900"
          },
          {
            "label": "रा.उ.मा.वि. लामगरा (221759)",
            "code": "221759",
            "name": "रा.उ.मा.वि. लामगरा",
            "stype": "राजकीय",
            "peeo": "PEEO LAMGARA",
            "email": "gsslamgara@gmail.com",
            "mobile": "9413134849"
          },
          {
            "label": "रा.बा.उ.मा.वि. नांदसी (410632)",
            "code": "410632",
            "name": "रा.बा.उ.मा.वि. नांदसी",
            "stype": "राजकीय",
            "peeo": "PEEO NANDSI",
            "email": "Sureshmaan649@gmail.com",
            "mobile": "7073800244"
          },
          {
            "label": "रा.उ.मा.वि. पाडलिया (221766)",
            "code": "221766",
            "name": "रा.उ.मा.वि. पाडलिया",
            "stype": "राजकीय",
            "peeo": "PEEO PADALIYA",
            "email": "gsspadliya@gmail.com",
            "mobile": "9549364023"
          },
          {
            "label": "टैगोर ग्लोबल स्कूल, एकलसिंघा (P55700)",
            "code": "P55700",
            "name": "टैगोर ग्लोबल स्कूल, एकलसिंघा",
            "stype": "निजी",
            "peeo": "PEEO EKALSEENGA",
            "email": "ravishankarshamra@gmail.com",
            "mobile": "9251300400"
          },
          {
            "label": "द्रोणाचार्य माध्यमिक विद्यालय, भिनाय (P16968)",
            "code": "P16968",
            "name": "द्रोणाचार्य माध्यमिक विद्यालय, भिनाय",
            "stype": "निजी",
            "peeo": "PEEO BHINAY",
            "email": "abmk654@gmail.com",
            "mobile": "9252971704"
          },
          {
            "label": "सन राइज कॉन्वेंट स्कूल, भिनाय (P19678)",
            "code": "P19678",
            "name": "सन राइज कॉन्वेंट स्कूल, भिनाय",
            "stype": "निजी",
            "peeo": "PEEO BHINAY",
            "email": "",
            "mobile": "9413202086"
          },
          {
            "label": "सम्राट इंटरनेशनल स्कूल, बांदनवाड़ा (P16964)",
            "code": "P16964",
            "name": "सम्राट इंटरनेशनल स्कूल, बांदनवाड़ा",
            "stype": "निजी",
            "peeo": "PEEO BANDANWARA",
            "email": "samratschool2010@gmail.com",
            "mobile": "9950000855"
          },
          {
            "label": "सिद्धार्थ इंटरनेशनल स्कूल, बांदनवाड़ा (P19054)",
            "code": "P19054",
            "name": "सिद्धार्थ इंटरनेशनल स्कूल, बांदनवाड़ा",
            "stype": "निजी",
            "peeo": "PEEO BANDANWARA",
            "email": "narendrasenuep@gmail.com",
            "mobile": "9784505003"
          }
        ]
      },
      {
        "signature": "9: शारीरिक एवं स्वास्थ्य शिक्षा | 10: सूचना प्रौद्योगिकी की अवधारणा | 11: कृषि विज्ञान | 12: हिन्दी साहित्य, भौतिक विज्ञान",
        "classes": [
          {
            "class": "9",
            "subjects": [
              "शारीरिक एवं स्वास्थ्य शिक्षा"
            ]
          },
          {
            "class": "10",
            "subjects": [
              "सूचना प्रौद्योगिकी की अवधारणा"
            ]
          },
          {
            "class": "11",
            "subjects": [
              "कृषि विज्ञान"
            ]
          },
          {
            "class": "12",
            "subjects": [
              "हिन्दी साहित्य",
              "भौतिक विज्ञान"
            ]
          }
        ],
        "schools": [
          {
            "label": "रा.उ.मा.वि. बांदनवाड़ा (221769)",
            "code": "221769",
            "name": "रा.उ.मा.वि. बांदनवाड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO BANDANWARA",
            "email": "gsssbandanwara3579@gmail.com",
            "mobile": "9587293842"
          },
          {
            "label": "गुरुकुल केसरी पब्लिक माध्यमिक विद्यालय, बांदनवाड़ा (P16099)",
            "code": "P16099",
            "name": "गुरुकुल केसरी पब्लिक माध्यमिक विद्यालय, बांदनवाड़ा",
            "stype": "निजी",
            "peeo": "PEEO BANDANWARA",
            "email": "",
            "mobile": "9829395917"
          }
        ]
      },
      {
        "signature": "9: शारीरिक एवं स्वास्थ्य शिक्षा | 10: सूचना प्रौद्योगिकी की अवधारणा | 12: हिन्दी साहित्य",
        "classes": [
          {
            "class": "9",
            "subjects": [
              "शारीरिक एवं स्वास्थ्य शिक्षा"
            ]
          },
          {
            "class": "10",
            "subjects": [
              "सूचना प्रौद्योगिकी की अवधारणा"
            ]
          },
          {
            "class": "12",
            "subjects": [
              "हिन्दी साहित्य"
            ]
          }
        ],
        "schools": [
          {
            "label": "रा.उ.मा.वि. रेलवे कॉलोनी, बांदनवाड़ा (221771)",
            "code": "221771",
            "name": "रा.उ.मा.वि. रेलवे कॉलोनी, बांदनवाड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO BANDANWARA",
            "email": "gssrcb@gmail.com",
            "mobile": "8949599466"
          },
          {
            "label": "रा.बा.उ.मा.वि. बड़ली (506830)",
            "code": "506830",
            "name": "रा.बा.उ.मा.वि. बड़ली",
            "stype": "राजकीय",
            "peeo": "PEEO BARLI",
            "email": "pukhrajdev1977@gmail.com",
            "mobile": "9667157047"
          },
          {
            "label": "रा.उ.मा.वि. पीपलिया (485033)",
            "code": "485033",
            "name": "रा.उ.मा.वि. पीपलिया",
            "stype": "राजकीय",
            "peeo": "PEEO BOOBKIYA",
            "email": "balveerujjawal85@gmail.com",
            "mobile": "9784793783"
          },
          {
            "label": "रा.उ.मा.वि. बूबकिया (221763)",
            "code": "221763",
            "name": "रा.उ.मा.वि. बूबकिया",
            "stype": "राजकीय",
            "peeo": "PEEO BOOBKIYA",
            "email": "gssboobkiya@gmail.com",
            "mobile": "9252068645"
          },
          {
            "label": "रा.बा.उ.मा.वि. चापानेरी (494626)",
            "code": "494626",
            "name": "रा.बा.उ.मा.वि. चापानेरी",
            "stype": "राजकीय",
            "peeo": "PEEO CHAPANERI",
            "email": "buntychopdar@gmail.com",
            "mobile": "9602676785"
          },
          {
            "label": "रा.उ.मा.वि. छछून्दरा (221787)",
            "code": "221787",
            "name": "रा.उ.मा.वि. छछून्दरा",
            "stype": "राजकीय",
            "peeo": "PEEO CHHACHHUNDRA",
            "email": "gsschhachhundrabhinai@gmail.com",
            "mobile": "9413781124"
          },
          {
            "label": "रा.उ.मा.वि. देवरिया (488941)",
            "code": "488941",
            "name": "रा.उ.मा.वि. देवरिया",
            "stype": "राजकीय",
            "peeo": "PEEO DEVPURA",
            "email": "gsssdevriya@gmail.com",
            "mobile": "9414550658"
          },
          {
            "label": "रा.उ.मा.वि. धांतोल (221783)",
            "code": "221783",
            "name": "रा.उ.मा.वि. धांतोल",
            "stype": "राजकीय",
            "peeo": "PEEO DHANTOL",
            "email": "gssdhantol2013@gmail.com",
            "mobile": "9413695182"
          },
          {
            "label": "रा.उ.मा.वि. एकलसिंघा (221786)",
            "code": "221786",
            "name": "रा.उ.मा.वि. एकलसिंघा",
            "stype": "राजकीय",
            "peeo": "PEEO EKALSEENGA",
            "email": "gsssekalsingha2014@gmail.com",
            "mobile": "7728052397"
          },
          {
            "label": "रा.उ.मा.वि. गुढ़ा खुर्द (221762)",
            "code": "221762",
            "name": "रा.उ.मा.वि. गुढ़ा खुर्द",
            "stype": "राजकीय",
            "peeo": "PEEO GURHA KHURD",
            "email": "govt.ss.gudhakhurd.bhinai@gmail.com",
            "mobile": "9414554344"
          },
          {
            "label": "रा.उ.मा.वि. कनाई कलां (221765)",
            "code": "221765",
            "name": "रा.उ.मा.वि. कनाई कलां",
            "stype": "राजकीय",
            "peeo": "PEEO KANAI KALAN",
            "email": "kanaikalaschool@gmail.com",
            "mobile": "9166233899"
          },
          {
            "label": "रा.उ.मा.वि. निमेड़ा (401778)",
            "code": "401778",
            "name": "रा.उ.मा.वि. निमेड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO KANAI KALAN",
            "email": "dc276954@gmail.com",
            "mobile": "9461249418"
          },
          {
            "label": "रा.उ.मा.वि. करांटी (221773)",
            "code": "221773",
            "name": "रा.उ.मा.वि. करांटी",
            "stype": "राजकीय",
            "peeo": "PEEO KARATI",
            "email": "karantigsss@gmail.com",
            "mobile": "9950736300"
          },
          {
            "label": "रा.उ.मा.वि. कैरोट (जेतपुरा) (221767)",
            "code": "221767",
            "name": "रा.उ.मा.वि. कैरोट (जेतपुरा)",
            "stype": "राजकीय",
            "peeo": "PEEO KEROT",
            "email": "principalkairot@gmail.com",
            "mobile": "9929526324"
          },
          {
            "label": "रा.उ.मा.वि. जेतपुरा (221768)",
            "code": "221768",
            "name": "रा.उ.मा.वि. जेतपुरा",
            "stype": "राजकीय",
            "peeo": "PEEO KEROT",
            "email": "govt.sec.school.jetpura@gmail.com",
            "mobile": "9414942132"
          },
          {
            "label": "रा.उ.मा.वि. कुम्हारिया (221777)",
            "code": "221777",
            "name": "रा.उ.मा.वि. कुम्हारिया",
            "stype": "राजकीय",
            "peeo": "PEEO KUMHARIYA",
            "email": "Gssskumhariya108@gmail.com",
            "mobile": "9460690289"
          },
          {
            "label": "रा.उ.मा.वि. गनाहेड़ा (221760)",
            "code": "221760",
            "name": "रा.उ.मा.वि. गनाहेड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO LAMGARA",
            "email": "gssganaherabhinai@gmail.com",
            "mobile": "9461981723"
          },
          {
            "label": "रा.उ.मा.वि. निमेड़ा (221761)",
            "code": "221761",
            "name": "रा.उ.मा.वि. निमेड़ा",
            "stype": "राजकीय",
            "peeo": "PEEO LAMGARA",
            "email": "gssnimeda15815@gmail.com",
            "mobile": "9462905104"
          },
          {
            "label": "रा.उ.मा.वि. बडला (नागोला) (488781)",
            "code": "488781",
            "name": "रा.उ.मा.वि. बडला (नागोला)",
            "stype": "राजकीय",
            "peeo": "PEEO NAGOLA",
            "email": "oprenusen@gmail.com",
            "mobile": "9413682497"
          },
          {
            "label": "रा.उ.मा.वि. कुरथल (221757)",
            "code": "221757",
            "name": "रा.उ.मा.वि. कुरथल",
            "stype": "राजकीय",
            "peeo": "PEEO NANDSI",
            "email": "govtkurthalajm@gmail.com",
            "mobile": "9829157423"
          },
          {
            "label": "रा.उ.मा.वि. नांदसी (221756)",
            "code": "221756",
            "name": "रा.उ.मा.वि. नांदसी",
            "stype": "राजकीय",
            "peeo": "PEEO NANDSI",
            "email": "pgsssnandsi@gmail.com",
            "mobile": "9001637473"
          },
          {
            "label": "रा.उ.मा.वि. पाडंगा (221788)",
            "code": "221788",
            "name": "रा.उ.मा.वि. पाडंगा",
            "stype": "राजकीय",
            "peeo": "PEEO PADANGA",
            "email": "gssspadanga@gmail.com",
            "mobile": "7877090975"
          },
          {
            "label": "रा.उ.मा.वि. राममालिया (221785)",
            "code": "221785",
            "name": "रा.उ.मा.वि. राममालिया",
            "stype": "राजकीय",
            "peeo": "PEEO RAMMALIA",
            "email": "ghss.rammaliya@gmail.com",
            "mobile": "9928328808"
          },
          {
            "label": "रा.उ.मा.वि. हीरापुरा (221784)",
            "code": "221784",
            "name": "रा.उ.मा.वि. हीरापुरा",
            "stype": "राजकीय",
            "peeo": "PEEO RAMMALIA",
            "email": "gssheerapura15695@gmail.com",
            "mobile": "9829219564"
          },
          {
            "label": "रा.उ.मा.वि. राताकोट (221775)",
            "code": "221775",
            "name": "रा.उ.मा.वि. राताकोट",
            "stype": "राजकीय",
            "peeo": "PEEO RATAKOT",
            "email": "gssratakot@gmail.com",
            "mobile": "9887753471"
          },
          {
            "label": "रा.उ.मा.वि. सिंगावल (221781)",
            "code": "221781",
            "name": "रा.उ.मा.वि. सिंगावल",
            "stype": "राजकीय",
            "peeo": "PEEO SINGAWAL",
            "email": "singawalschool1234@gmail.com",
            "mobile": "8290911983"
          },
          {
            "label": "रा.उ.मा.वि. घणा (488897)",
            "code": "488897",
            "name": "रा.उ.मा.वि. घणा",
            "stype": "राजकीय",
            "peeo": "PEEO SOBRI",
            "email": "gsssghana401@gmail.com",
            "mobile": "9928994663"
          },
          {
            "label": "रा.उ.मा.वि. सोबड़ी (221782)",
            "code": "221782",
            "name": "रा.उ.मा.वि. सोबड़ी",
            "stype": "राजकीय",
            "peeo": "PEEO SOBRI",
            "email": "gsssobri@gmail.com",
            "mobile": "9829487158"
          }
        ]
      },
      {
        "signature": "9: शारीरिक एवं स्वास्थ्य शिक्षा | 10: सूचना प्रौद्योगिकी की अवधारणा | 12: हिन्दी साहित्य, भौतिक विज्ञान",
        "classes": [
          {
            "class": "9",
            "subjects": [
              "शारीरिक एवं स्वास्थ्य शिक्षा"
            ]
          },
          {
            "class": "10",
            "subjects": [
              "सूचना प्रौद्योगिकी की अवधारणा"
            ]
          },
          {
            "class": "12",
            "subjects": [
              "हिन्दी साहित्य",
              "भौतिक विज्ञान"
            ]
          }
        ],
        "schools": [
          {
            "label": "महात्मा गांधी राजकीय विद्यालय, भिनाय (221778)",
            "code": "221778",
            "name": "महात्मा गांधी राजकीय विद्यालय, भिनाय",
            "stype": "राजकीय",
            "peeo": "PEEO BHINAY",
            "email": "ggirlshrsecbhinai@gmail.com",
            "mobile": "9468855086"
          },
          {
            "label": "कुचामन शिक्षण संस्थान, बांदनवाड़ा (P48759)",
            "code": "P48759",
            "name": "कुचामन शिक्षण संस्थान, बांदनवाड़ा",
            "stype": "निजी",
            "peeo": "PEEO BANDANWARA",
            "email": "kuchamanshikshansansthan@gmail.com",
            "mobile": "7877235353"
          }
        ]
      },
      {
        "signature": "9: शारीरिक एवं स्वास्थ्य शिक्षा | 10: सूचना प्रौद्योगिकी की अवधारणा | 11: संस्कृत साहित्य, कृषि विज्ञान | 12: हिन्दी साहित्य, उर्दू साहित्य, लेखाशास्त्र, भौतिक विज्ञान",
        "classes": [
          {
            "class": "9",
            "subjects": [
              "शारीरिक एवं स्वास्थ्य शिक्षा"
            ]
          },
          {
            "class": "10",
            "subjects": [
              "सूचना प्रौद्योगिकी की अवधारणा"
            ]
          },
          {
            "class": "11",
            "subjects": [
              "संस्कृत साहित्य",
              "कृषि विज्ञान"
            ]
          },
          {
            "class": "12",
            "subjects": [
              "हिन्दी साहित्य",
              "उर्दू साहित्य",
              "लेखाशास्त्र",
              "भौतिक विज्ञान"
            ]
          }
        ],
        "schools": [
          {
            "label": "रा.उ.मा.वि. भिनाय (221780)",
            "code": "221780",
            "name": "रा.उ.मा.वि. भिनाय",
            "stype": "राजकीय",
            "peeo": "PEEO BHINAY",
            "email": "principalbhinai123@gmail.com",
            "mobile": "9549240545"
          }
        ]
      },
      {
        "signature": "9: शारीरिक एवं स्वास्थ्य शिक्षा | 10: सूचना प्रौद्योगिकी की अवधारणा | 11: संस्कृत साहित्य",
        "classes": [
          {
            "class": "9",
            "subjects": [
              "शारीरिक एवं स्वास्थ्य शिक्षा"
            ]
          },
          {
            "class": "10",
            "subjects": [
              "सूचना प्रौद्योगिकी की अवधारणा"
            ]
          },
          {
            "class": "11",
            "subjects": [
              "संस्कृत साहित्य"
            ]
          }
        ],
        "schools": [
          {
            "label": "रा.उ.मा.वि. सेदरिया (488946)",
            "code": "488946",
            "name": "रा.उ.मा.वि. सेदरिया",
            "stype": "राजकीय",
            "peeo": "PEEO CHHACHHUNDRA",
            "email": "ritusharmaajm0145@gmail.com",
            "mobile": "9829790044"
          }
        ]
      },
      {
        "signature": "9: शारीरिक एवं स्वास्थ्य शिक्षा | 10: सूचना प्रौद्योगिकी की अवधारणा | 12: भौतिक विज्ञान",
        "classes": [
          {
            "class": "9",
            "subjects": [
              "शारीरिक एवं स्वास्थ्य शिक्षा"
            ]
          },
          {
            "class": "10",
            "subjects": [
              "सूचना प्रौद्योगिकी की अवधारणा"
            ]
          },
          {
            "class": "12",
            "subjects": [
              "भौतिक विज्ञान"
            ]
          }
        ],
        "schools": [
          {
            "label": "पीएम श्री रा.उ.मा.वि. देवलिया कलां (221754)",
            "code": "221754",
            "name": "पीएम श्री रा.उ.मा.वि. देवलिया कलां",
            "stype": "राजकीय",
            "peeo": "PEEO DEOLIYA KALAN",
            "email": "deoliakalan105@gmail.com",
            "mobile": "9414343109"
          },
          {
            "label": "महात्मा गांधी राजकीय विद्यालय, देवलिया कलां (221753)",
            "code": "221753",
            "name": "महात्मा गांधी राजकीय विद्यालय, देवलिया कलां",
            "stype": "राजकीय",
            "peeo": "PEEO DEOLIYA KALAN",
            "email": "gssdevliyakala@gmail.com",
            "mobile": "9829835751"
          },
          {
            "label": "रा.उ.मा.वि. नागोला (221772)",
            "code": "221772",
            "name": "रा.उ.मा.वि. नागोला",
            "stype": "राजकीय",
            "peeo": "PEEO NAGOLA",
            "email": "gsssnagola79@gmail.com",
            "mobile": "8955306674"
          }
        ]
      },
      {
        "signature": "9: शारीरिक एवं स्वास्थ्य शिक्षा",
        "classes": [
          {
            "class": "9",
            "subjects": [
              "शारीरिक एवं स्वास्थ्य शिक्षा"
            ]
          }
        ],
        "schools": [
          {
            "label": "रा.उ.मा.वि. झीपिया (221776)",
            "code": "221776",
            "name": "रा.उ.मा.वि. झीपिया",
            "stype": "राजकीय",
            "peeo": "PEEO RATAKOT",
            "email": "gssjhipia@gmail.com",
            "mobile": "9468751626"
          }
        ]
      },
      {
        "signature": "9: शारीरिक एवं स्वास्थ्य शिक्षा | 10: सूचना प्रौद्योगिकी की अवधारणा | 12: हिन्दी साहित्य, उर्दू साहित्य",
        "classes": [
          {
            "class": "9",
            "subjects": [
              "शारीरिक एवं स्वास्थ्य शिक्षा"
            ]
          },
          {
            "class": "10",
            "subjects": [
              "सूचना प्रौद्योगिकी की अवधारणा"
            ]
          },
          {
            "class": "12",
            "subjects": [
              "हिन्दी साहित्य",
              "उर्दू साहित्य"
            ]
          }
        ],
        "schools": [
          {
            "label": "सुमेर उच्च माध्यमिक विद्यालय, भिनाय (P16865)",
            "code": "P16865",
            "name": "सुमेर उच्च माध्यमिक विद्यालय, भिनाय",
            "stype": "निजी",
            "peeo": "PEEO BHINAY",
            "email": "ssssbhinai@gmail.com",
            "mobile": "8078661911"
          }
        ]
      }
    ]
  },
  {
    "meta": {
      "id": "07A",
      "slot_key": "07-12-2026 | पारी 1",
      "date": "07-12-2026",
      "date_label": "07.12.2026 (सोमवार)",
      "pari": "pari1",
      "pari_label": "प्रथम पारी (Morning)"
    },
    "groups": []
  },
  {
    "meta": {
      "id": "07B",
      "slot_key": "07-12-2026 | पारी 2",
      "date": "07-12-2026",
      "date_label": "07.12.2026 (सोमवार)",
      "pari": "pari2",
      "pari_label": "द्वितीय पारी (Afternoon)"
    },
    "groups": []
  },
  {
    "meta": {
      "id": "12A",
      "slot_key": "12-12-2026 | पारी 1",
      "date": "12-12-2026",
      "date_label": "12.12.2026 (शनिवार - संशोधित)",
      "pari": "pari1",
      "pari_label": "प्रथम पारी (Morning)"
    },
    "groups": [
      {
        "signature": "11: अर्थशास्त्र | 12: अर्थशास्त्र",
        "classes": [
          {
            "class": "11",
            "subjects": [
              "अर्थशास्त्र"
            ]
          },
          {
            "class": "12",
            "subjects": [
              "अर्थशास्त्र"
            ]
          }
        ],
        "schools": [
          {
            "label": "रा.उ.मा.वि. बड़ली (221755)",
            "code": "221755",
            "name": "रा.उ.मा.वि. बड़ली",
            "stype": "राजकीय",
            "peeo": "PEEO BARLI",
            "email": "gsssbarliajm@gmail.com",
            "mobile": "9950985201"
          },
          {
            "label": "पीएम श्री रा.उ.मा.वि. देवलिया कलां (221754)",
            "code": "221754",
            "name": "पीएम श्री रा.उ.मा.वि. देवलिया कलां",
            "stype": "राजकीय",
            "peeo": "PEEO DEOLIYA KALAN",
            "email": "deoliakalan105@gmail.com",
            "mobile": "9414343109"
          }
        ]
      },
      {
        "signature": "12: अर्थशास्त्र",
        "classes": [
          {
            "class": "12",
            "subjects": [
              "अर्थशास्त्र"
            ]
          }
        ],
        "schools": [
          {
            "label": "रा.उ.मा.वि. भिनाय (221780)",
            "code": "221780",
            "name": "रा.उ.मा.वि. भिनाय",
            "stype": "राजकीय",
            "peeo": "PEEO BHINAY",
            "email": "principalbhinai123@gmail.com",
            "mobile": "9549240545"
          }
        ]
      }
    ]
  }
];
var SCHOOLS_DATA = [
  {
    "label": "महात्मा गांधी राजकीय विद्यालय, बांदनवाड़ा (221770)",
    "code": "221770",
    "name": "महात्मा गांधी राजकीय विद्यालय, बांदनवाड़ा",
    "stype": "राजकीय",
    "peeo": "PEEO BANDANWARA",
    "email": "ggssbandanwara@gmail.com",
    "mobile": "9649149083",
    "peeoEmail": "gsssbandanwara3579@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. बांदनवाड़ा (221769)",
    "code": "221769",
    "name": "रा.उ.मा.वि. बांदनवाड़ा",
    "stype": "राजकीय",
    "peeo": "PEEO BANDANWARA",
    "email": "gsssbandanwara3579@gmail.com",
    "mobile": "9587293842",
    "peeoEmail": "gsssbandanwara3579@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. रेलवे कॉलोनी, बांदनवाड़ा (221771)",
    "code": "221771",
    "name": "रा.उ.मा.वि. रेलवे कॉलोनी, बांदनवाड़ा",
    "stype": "राजकीय",
    "peeo": "PEEO BANDANWARA",
    "email": "gssrcb@gmail.com",
    "mobile": "8949599466",
    "peeoEmail": "gsssbandanwara3579@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. बड़गांव (सूरखण्ड) (221764)",
    "code": "221764",
    "name": "रा.उ.मा.वि. बड़गांव (सूरखण्ड)",
    "stype": "राजकीय",
    "peeo": "PEEO BARGAON",
    "email": "gahssbadgaon2015@gmail.com",
    "mobile": "9001450275",
    "peeoEmail": "gahssbadgaon2015@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. बड़ली (221755)",
    "code": "221755",
    "name": "रा.उ.मा.वि. बड़ली",
    "stype": "राजकीय",
    "peeo": "PEEO BARLI",
    "email": "gsssbarliajm@gmail.com",
    "mobile": "9950985201",
    "peeoEmail": "gsssbarliajm@gmail.com"
  },
  {
    "label": "रा.बा.उ.मा.वि. बड़ली (506830)",
    "code": "506830",
    "name": "रा.बा.उ.मा.वि. बड़ली",
    "stype": "राजकीय",
    "peeo": "PEEO BARLI",
    "email": "pukhrajdev1977@gmail.com",
    "mobile": "9667157047",
    "peeoEmail": "gsssbarliajm@gmail.com"
  },
  {
    "label": "महात्मा गांधी राजकीय विद्यालय, भिनाय (221778)",
    "code": "221778",
    "name": "महात्मा गांधी राजकीय विद्यालय, भिनाय",
    "stype": "राजकीय",
    "peeo": "PEEO BHINAY",
    "email": "ggirlshrsecbhinai@gmail.com",
    "mobile": "9468855086",
    "peeoEmail": "principalbhinai123@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. भिनाय (221780)",
    "code": "221780",
    "name": "रा.उ.मा.वि. भिनाय",
    "stype": "राजकीय",
    "peeo": "PEEO BHINAY",
    "email": "principalbhinai123@gmail.com",
    "mobile": "9549240545",
    "peeoEmail": "principalbhinai123@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. पीपलिया (485033)",
    "code": "485033",
    "name": "रा.उ.मा.वि. पीपलिया",
    "stype": "राजकीय",
    "peeo": "PEEO BOOBKIYA",
    "email": "balveerujjawal85@gmail.com",
    "mobile": "9784793783",
    "peeoEmail": "gssboobkiya@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. बूबकिया (221763)",
    "code": "221763",
    "name": "रा.उ.मा.वि. बूबकिया",
    "stype": "राजकीय",
    "peeo": "PEEO BOOBKIYA",
    "email": "gssboobkiya@gmail.com",
    "mobile": "9252068645",
    "peeoEmail": "gssboobkiya@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. चापानेरी (221758)",
    "code": "221758",
    "name": "रा.उ.मा.वि. चापानेरी",
    "stype": "राजकीय",
    "peeo": "PEEO CHAPANERI",
    "email": "gssschampaneri@gmail.com",
    "mobile": "9462507510",
    "peeoEmail": "gssschampaneri@gmail.com"
  },
  {
    "label": "रा.बा.उ.मा.वि. चापानेरी (494626)",
    "code": "494626",
    "name": "रा.बा.उ.मा.वि. चापानेरी",
    "stype": "राजकीय",
    "peeo": "PEEO CHAPANERI",
    "email": "buntychopdar@gmail.com",
    "mobile": "9602676785",
    "peeoEmail": "buntychopdar@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. छछून्दरा (221787)",
    "code": "221787",
    "name": "रा.उ.मा.वि. छछून्दरा",
    "stype": "राजकीय",
    "peeo": "PEEO CHHACHHUNDRA",
    "email": "gsschhachhundrabhinai@gmail.com",
    "mobile": "9413781124",
    "peeoEmail": "gsschhachhundrabhinai@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. सेदरिया (488946)",
    "code": "488946",
    "name": "रा.उ.मा.वि. सेदरिया",
    "stype": "राजकीय",
    "peeo": "PEEO CHHACHHUNDRA",
    "email": "ritusharmaajm0145@gmail.com",
    "mobile": "9829790044",
    "peeoEmail": "gsschhachhundrabhinai@gmail.com"
  },
  {
    "label": "पीएम श्री रा.उ.मा.वि. देवलिया कलां (221754)",
    "code": "221754",
    "name": "पीएम श्री रा.उ.मा.वि. देवलिया कलां",
    "stype": "राजकीय",
    "peeo": "PEEO DEOLIYA KALAN",
    "email": "deoliakalan105@gmail.com",
    "mobile": "9414343109",
    "peeoEmail": "deoliakalan105@gmail.com"
  },
  {
    "label": "महात्मा गांधी राजकीय विद्यालय, देवलिया कलां (221753)",
    "code": "221753",
    "name": "महात्मा गांधी राजकीय विद्यालय, देवलिया कलां",
    "stype": "राजकीय",
    "peeo": "PEEO DEOLIYA KALAN",
    "email": "gssdevliyakala@gmail.com",
    "mobile": "9829835751",
    "peeoEmail": "deoliakalan105@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. देवरिया (488941)",
    "code": "488941",
    "name": "रा.उ.मा.वि. देवरिया",
    "stype": "राजकीय",
    "peeo": "PEEO DEVPURA",
    "email": "gsssdevriya@gmail.com",
    "mobile": "9414550658",
    "peeoEmail": "gsssdevriya@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. रूपपुरा (410704)",
    "code": "410704",
    "name": "रा.उ.मा.वि. रूपपुरा",
    "stype": "राजकीय",
    "peeo": "PEEO DEVPURA",
    "email": "basurmamta238@gmail.com",
    "mobile": "9413225666",
    "peeoEmail": "basurmamta238@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. धांतोल (221783)",
    "code": "221783",
    "name": "रा.उ.मा.वि. धांतोल",
    "stype": "राजकीय",
    "peeo": "PEEO DHANTOL",
    "email": "gssdhantol2013@gmail.com",
    "mobile": "9413695182",
    "peeoEmail": "gssdhantol2013@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. एकलसिंघा (221786)",
    "code": "221786",
    "name": "रा.उ.मा.वि. एकलसिंघा",
    "stype": "राजकीय",
    "peeo": "PEEO EKALSEENGA",
    "email": "gsssekalsingha2014@gmail.com",
    "mobile": "7728052397",
    "peeoEmail": "gsssekalsingha2014@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. हियालिया (488947)",
    "code": "488947",
    "name": "रा.उ.मा.वि. हियालिया",
    "stype": "राजकीय",
    "peeo": "PEEO EKALSEENGA",
    "email": "sureshchandra9699@gmail.com",
    "mobile": "9636233704",
    "peeoEmail": "sureshchandra9699@gmail.com"
  },
  {
    "label": "पीएम श्री रा.उ.मा.वि. बगराई (485030)",
    "code": "485030",
    "name": "पीएम श्री रा.उ.मा.वि. बगराई",
    "stype": "राजकीय",
    "peeo": "PEEO GURHA KHURD",
    "email": "pmshrigsssbagrai@gmail.com",
    "mobile": "9929527319",
    "peeoEmail": "pmshrigsssbagrai@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. गुढ़ा खुर्द (221762)",
    "code": "221762",
    "name": "रा.उ.मा.वि. गुढ़ा खुर्द",
    "stype": "राजकीय",
    "peeo": "PEEO GURHA KHURD",
    "email": "govt.ss.gudhakhurd.bhinai@gmail.com",
    "mobile": "9414554344",
    "peeoEmail": "govt.ss.gudhakhurd.bhinai@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. कनाई कलां (221765)",
    "code": "221765",
    "name": "रा.उ.मा.वि. कनाई कलां",
    "stype": "राजकीय",
    "peeo": "PEEO KANAI KALAN",
    "email": "kanaikalaschool@gmail.com",
    "mobile": "9166233899",
    "peeoEmail": "kanaikalaschool@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. निमेड़ा (401778)",
    "code": "401778",
    "name": "रा.उ.मा.वि. निमेड़ा",
    "stype": "राजकीय",
    "peeo": "PEEO KANAI KALAN",
    "email": "dc276954@gmail.com",
    "mobile": "9461249418",
    "peeoEmail": "dc276954@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. करांटी (221773)",
    "code": "221773",
    "name": "रा.उ.मा.वि. करांटी",
    "stype": "राजकीय",
    "peeo": "PEEO KARATI",
    "email": "karantigsss@gmail.com",
    "mobile": "9950736300",
    "peeoEmail": "karantigsss@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. खेड़ी (221774)",
    "code": "221774",
    "name": "रा.उ.मा.वि. खेड़ी",
    "stype": "राजकीय",
    "peeo": "PEEO KARATI",
    "email": "khedigss@gmail.com",
    "mobile": "8107098772",
    "peeoEmail": "khedigss@gmail.com"
  },
  {
    "label": "रा.बा.उ.मा.वि. खेड़ी (488791)",
    "code": "488791",
    "name": "रा.बा.उ.मा.वि. खेड़ी",
    "stype": "राजकीय",
    "peeo": "PEEO KARATI",
    "email": "meetakshara.bhati@gmail.com",
    "mobile": "8094606900",
    "peeoEmail": "meetakshara.bhati@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. कैरोट (जेतपुरा) (221767)",
    "code": "221767",
    "name": "रा.उ.मा.वि. कैरोट (जेतपुरा)",
    "stype": "राजकीय",
    "peeo": "PEEO KEROT",
    "email": "principalkairot@gmail.com",
    "mobile": "9929526324",
    "peeoEmail": "principalkairot@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. जेतपुरा (221768)",
    "code": "221768",
    "name": "रा.उ.मा.वि. जेतपुरा",
    "stype": "राजकीय",
    "peeo": "PEEO KEROT",
    "email": "govt.sec.school.jetpura@gmail.com",
    "mobile": "9414942132",
    "peeoEmail": "govt.sec.school.jetpura@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. कुम्हारिया (221777)",
    "code": "221777",
    "name": "रा.उ.मा.वि. कुम्हारिया",
    "stype": "राजकीय",
    "peeo": "PEEO KUMHARIYA",
    "email": "Gssskumhariya108@gmail.com",
    "mobile": "9460690289",
    "peeoEmail": "Gssskumhariya108@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. गनाहेड़ा (221760)",
    "code": "221760",
    "name": "रा.उ.मा.वि. गनाहेड़ा",
    "stype": "राजकीय",
    "peeo": "PEEO LAMGARA",
    "email": "gssganaherabhinai@gmail.com",
    "mobile": "9461981723",
    "peeoEmail": "gsslamgara@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. निमेड़ा (221761)",
    "code": "221761",
    "name": "रा.उ.मा.वि. निमेड़ा",
    "stype": "राजकीय",
    "peeo": "PEEO LAMGARA",
    "email": "gssnimeda15815@gmail.com",
    "mobile": "9462905104",
    "peeoEmail": "gsslamgara@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. लामगरा (221759)",
    "code": "221759",
    "name": "रा.उ.मा.वि. लामगरा",
    "stype": "राजकीय",
    "peeo": "PEEO LAMGARA",
    "email": "gsslamgara@gmail.com",
    "mobile": "9413134849",
    "peeoEmail": "gsslamgara@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. नागोला (221772)",
    "code": "221772",
    "name": "रा.उ.मा.वि. नागोला",
    "stype": "राजकीय",
    "peeo": "PEEO NAGOLA",
    "email": "gsssnagola79@gmail.com",
    "mobile": "8955306674",
    "peeoEmail": "gsssnagola79@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. बडला (नागोला) (488781)",
    "code": "488781",
    "name": "रा.उ.मा.वि. बडला (नागोला)",
    "stype": "राजकीय",
    "peeo": "PEEO NAGOLA",
    "email": "oprenusen@gmail.com",
    "mobile": "9413682497",
    "peeoEmail": "gsssnagola79@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. कुरथल (221757)",
    "code": "221757",
    "name": "रा.उ.मा.वि. कुरथल",
    "stype": "राजकीय",
    "peeo": "PEEO NANDSI",
    "email": "govtkurthalajm@gmail.com",
    "mobile": "9829157423",
    "peeoEmail": "pgsssnandsi@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. नांदसी (221756)",
    "code": "221756",
    "name": "रा.उ.मा.वि. नांदसी",
    "stype": "राजकीय",
    "peeo": "PEEO NANDSI",
    "email": "pgsssnandsi@gmail.com",
    "mobile": "9001637473",
    "peeoEmail": "pgsssnandsi@gmail.com"
  },
  {
    "label": "रा.बा.उ.मा.वि. नांदसी (410632)",
    "code": "410632",
    "name": "रा.बा.उ.मा.वि. नांदसी",
    "stype": "राजकीय",
    "peeo": "PEEO NANDSI",
    "email": "Sureshmaan649@gmail.com",
    "mobile": "7073800244",
    "peeoEmail": "pgsssnandsi@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. पाडलिया (221766)",
    "code": "221766",
    "name": "रा.उ.मा.वि. पाडलिया",
    "stype": "राजकीय",
    "peeo": "PEEO PADALIYA",
    "email": "gsspadliya@gmail.com",
    "mobile": "9549364023",
    "peeoEmail": "gsspadliya@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. पाडंगा (221788)",
    "code": "221788",
    "name": "रा.उ.मा.वि. पाडंगा",
    "stype": "राजकीय",
    "peeo": "PEEO PADANGA",
    "email": "gssspadanga@gmail.com",
    "mobile": "7877090975",
    "peeoEmail": "gssspadanga@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. रघुनाथगढ़ (410677)",
    "code": "410677",
    "name": "रा.उ.मा.वि. रघुनाथगढ़",
    "stype": "राजकीय",
    "peeo": "PEEO RAMMALIA",
    "email": "lalitkumarsharma0923@gmail.com",
    "mobile": "8104466893",
    "peeoEmail": "lalitkumarsharma0923@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. राममालिया (221785)",
    "code": "221785",
    "name": "रा.उ.मा.वि. राममालिया",
    "stype": "राजकीय",
    "peeo": "PEEO RAMMALIA",
    "email": "ghss.rammaliya@gmail.com",
    "mobile": "9928328808",
    "peeoEmail": "ghss.rammaliya@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. हीरापुरा (221784)",
    "code": "221784",
    "name": "रा.उ.मा.वि. हीरापुरा",
    "stype": "राजकीय",
    "peeo": "PEEO RAMMALIA",
    "email": "gssheerapura15695@gmail.com",
    "mobile": "9829219564",
    "peeoEmail": "gssheerapura15695@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. झीपिया (221776)",
    "code": "221776",
    "name": "रा.उ.मा.वि. झीपिया",
    "stype": "राजकीय",
    "peeo": "PEEO RATAKOT",
    "email": "gssjhipia@gmail.com",
    "mobile": "9468751626",
    "peeoEmail": "gssratakot@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. राताकोट (221775)",
    "code": "221775",
    "name": "रा.उ.मा.वि. राताकोट",
    "stype": "राजकीय",
    "peeo": "PEEO RATAKOT",
    "email": "gssratakot@gmail.com",
    "mobile": "9887753471",
    "peeoEmail": "gssratakot@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. सिंगावल (221781)",
    "code": "221781",
    "name": "रा.उ.मा.वि. सिंगावल",
    "stype": "राजकीय",
    "peeo": "PEEO SINGAWAL",
    "email": "singawalschool1234@gmail.com",
    "mobile": "8290911983",
    "peeoEmail": "singawalschool1234@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. घणा (488897)",
    "code": "488897",
    "name": "रा.उ.मा.वि. घणा",
    "stype": "राजकीय",
    "peeo": "PEEO SOBRI",
    "email": "gsssghana401@gmail.com",
    "mobile": "9928994663",
    "peeoEmail": "gsssobri@gmail.com"
  },
  {
    "label": "रा.उ.मा.वि. सोबड़ी (221782)",
    "code": "221782",
    "name": "रा.उ.मा.वि. सोबड़ी",
    "stype": "राजकीय",
    "peeo": "PEEO SOBRI",
    "email": "gsssobri@gmail.com",
    "mobile": "9829487158",
    "peeoEmail": "gsssobri@gmail.com"
  },
  {
    "label": "कुचामन शिक्षण संस्थान, बांदनवाड़ा (P48759)",
    "code": "P48759",
    "name": "कुचामन शिक्षण संस्थान, बांदनवाड़ा",
    "stype": "निजी",
    "peeo": "PEEO BANDANWARA",
    "email": "kuchamanshikshansansthan@gmail.com",
    "mobile": "7877235353",
    "peeoEmail": "gsssbandanwara3579@gmail.com"
  },
  {
    "label": "गुरुकुल केसरी पब्लिक माध्यमिक विद्यालय, बांदनवाड़ा (P16099)",
    "code": "P16099",
    "name": "गुरुकुल केसरी पब्लिक माध्यमिक विद्यालय, बांदनवाड़ा",
    "stype": "निजी",
    "peeo": "PEEO BANDANWARA",
    "email": "",
    "mobile": "9829395917",
    "peeoEmail": "gsssbandanwara3579@gmail.com"
  },
  {
    "label": "टैगोर ग्लोबल स्कूल, एकलसिंघा (P55700)",
    "code": "P55700",
    "name": "टैगोर ग्लोबल स्कूल, एकलसिंघा",
    "stype": "निजी",
    "peeo": "PEEO EKALSEENGA",
    "email": "ravishankarshamra@gmail.com",
    "mobile": "9251300400",
    "peeoEmail": "ravishankarshamra@gmail.com"
  },
  {
    "label": "द्रोणाचार्य माध्यमिक विद्यालय, भिनाय (P16968)",
    "code": "P16968",
    "name": "द्रोणाचार्य माध्यमिक विद्यालय, भिनाय",
    "stype": "निजी",
    "peeo": "PEEO BHINAY",
    "email": "abmk654@gmail.com",
    "mobile": "9252971704",
    "peeoEmail": "principalbhinai123@gmail.com"
  },
  {
    "label": "सन राइज कॉन्वेंट स्कूल, भिनाय (P19678)",
    "code": "P19678",
    "name": "सन राइज कॉन्वेंट स्कूल, भिनाय",
    "stype": "निजी",
    "peeo": "PEEO BHINAY",
    "email": "",
    "mobile": "9413202086",
    "peeoEmail": "principalbhinai123@gmail.com"
  },
  {
    "label": "सम्राट इंटरनेशनल स्कूल, बांदनवाड़ा (P16964)",
    "code": "P16964",
    "name": "सम्राट इंटरनेशनल स्कूल, बांदनवाड़ा",
    "stype": "निजी",
    "peeo": "PEEO BANDANWARA",
    "email": "samratschool2010@gmail.com",
    "mobile": "9950000855",
    "peeoEmail": "gsssbandanwara3579@gmail.com"
  },
  {
    "label": "सिद्धार्थ इंटरनेशनल स्कूल, बांदनवाड़ा (P19054)",
    "code": "P19054",
    "name": "सिद्धार्थ इंटरनेशनल स्कूल, बांदनवाड़ा",
    "stype": "निजी",
    "peeo": "PEEO BANDANWARA",
    "email": "narendrasenuep@gmail.com",
    "mobile": "9784505003",
    "peeoEmail": "gsssbandanwara3579@gmail.com"
  },
  {
    "label": "सुमेर उच्च माध्यमिक विद्यालय, भिनाय (P16865)",
    "code": "P16865",
    "name": "सुमेर उच्च माध्यमिक विद्यालय, भिनाय",
    "stype": "निजी",
    "peeo": "PEEO BHINAY",
    "email": "ssssbhinai@gmail.com",
    "mobile": "8078661911",
    "peeoEmail": "principalbhinai123@gmail.com"
  }
];

/**
 * -------------------------------------------------------------------------
 * 🚀 1-क्लिक मास्टर फिक्स (Submit बटन फिक्स + आज के सभी रिस्पॉन्स 04-12-2026 में भरना)
 * -------------------------------------------------------------------------
 */
function fixAllDec04AndSyncNow() {
  var form = FormApp.openById(LIVE_FORM_ID);
  var ss = SpreadsheetApp.openById(MASTER_SPREADSHEET_ID);
  var props = PropertiesService.getScriptProperties();

  // 1. Ensure Submit buttons appear cleanly after EVERY school's subject section (fixes Gurukul Kesari P16099 & all last groups)
  var fixedCount = fixLiveFormSubmitButtons(form);

  // 2. Keep active date clean as text "04-12-2026" & update Confirmation Message with Date, Pari & PDF Drive Link
  props.setProperty("ACTIVE_EXAM_DATE", "04-12-2026");
  props.setProperty("ACTIVE_DATE_LABEL", "04.12.2026 (शुक्रवार)");
  form.setConfirmationMessage(buildConfirmationMsg("04.12.2026 (शुक्रवार)"));

  var pendSheet = ss.getSheetByName("Pending_Schools");
  if (pendSheet) {
    pendSheet.getRange("B1").setNumberFormat("@").setValue("04-12-2026");
  }

  // 2b. Update missing School_Email values in School_Master directly from SCHOOLS_DATA
  var smSheet = ss.getSheetByName("School_Master");
  if (smSheet && smSheet.getLastRow() > 1) {
    var smRows = smSheet.getDataRange().getValues();
    for (var sr = 1; sr < smRows.length; sr++) {
      var lbl = String(smRows[sr][0] || "").trim();
      var curEm = String(smRows[sr][5] || "").trim();
      if (!curEm || curEm.indexOf("@") === -1) {
        var meta = findSchoolMeta(lbl);
        if (meta && meta.email && meta.email.indexOf("@") !== -1) {
          smSheet.getRange(sr + 1, 6).setValue(meta.email);
        }
      }
    }
  }

  // 3. Reinstall OnFormSubmit trigger, 6:00 AM Daily Auto Date Switcher, and 30-Min Auto Email Retry Cloud trigger
  setupDecemberSubmitTrigger(ss);
  setupDailyAutoTrigger();
  setupAutoEmailRetryTrigger();

  // 4. Backfill all today's (04-12-2026) submissions from Form responses sheet into 04-12-2026 & Compiled_Attendance (+ PDF Links)
  var syncedCount = backfillDec04FromFormResponses(ss);
  var cloudSynced = syncCloudSmtpLogToSheet(ss);

  var quotaLeft = 0;
  try { quotaLeft = MailApp.getRemainingDailyQuota(); } catch (e) {}

  var msg = "✅ पूर्ण सुधार सफल!\n- " + fixedCount + " सेक्शन पर 'Submit' बटन ठीक किए गए।\n- आज के " + syncedCount + " विद्यालयों का डेटा व PDF लिंक 'Compiled_Attendance' (Col P) और '04-12-2026' में अपडेट हो गए (Cloud SMTP सिंक: " + cloudSynced + ")।\n- शेष Apps Script कोटा: " + quotaLeft + " | हर 30 मिनट का क्लाउड रीट्राई व 24x7 GitHub SMTP ऑटो सक्रिय है।";
  Logger.log(msg);
  try { ss.toast(msg, "04 दिसंबर पूर्ण सुधार सफल!", 15); } catch (e) {}
}

/**
 * -------------------------------------------------------------------------
 * 📧 04-12-2026 के सभी लंबित विद्यालयों को PDF ईमेल भेजना (जो पहले Synced थे)
 * -------------------------------------------------------------------------
 */
function sendPendingDec04Emails() {
  var ss = SpreadsheetApp.openById(MASTER_SPREADSHEET_ID);
  var compSheet = ss.getSheetByName("Compiled_Attendance");
  if (!compSheet) return;

  var quota = 0;
  try { quota = MailApp.getRemainingDailyQuota(); } catch (e) {}
  Logger.log("📧 वर्तमान प्राइमरी ईमेल कोटा: " + quota + " (कोटा समाप्त होने पर बैकअप रिले/SMTP स्वतः उपयोग होगा)");

  var respSheet = getFormResponsesSheet(ss);
  var recMap = respSheet ? parseDec04FormResponsesMap(respSheet).latestBySchoolShift : {};

  var data = compSheet.getDataRange().getValues();
  var sentCount = 0;
  var skipCount = 0;
  var failCount = 0;

  for (var r = 1; r < data.length; r++) {
    var dateCell = String(data[r][6] || "").trim();
    var statusCell = String(data[r][14] || "").trim();
    if (dateCell !== "04-12-2026" || statusCell.indexOf("Emailed") === 0 || statusCell.indexOf("Sent") === 0) continue;

    var schoolLabel = String(data[r][3] || "").trim();
    var pariName = String(data[r][7] || "").trim();
    var k = schoolLabel + "||" + pariName;
    var rec = recMap[k];
    if (!rec) { skipCount++; continue; }

    var sObj = findSchoolMeta(schoolLabel);
    var peeoName = sObj ? sObj.peeo : String(data[r][2] || "");
    var schoolEmail = sObj ? sObj.email : "";
    var peeoEmail = sObj ? (sObj.peeoEmail || "") : "";
    var regTot = rec.regB + rec.regG;
    var absTot = rec.absB + rec.absG;
    var presTot = Math.max(0, regTot - absTot);
    var presPct = regTot > 0 ? ((presTot / regTot) * 100).toFixed(1) + "%" : "0%";

    var noticeRes = generateAndEmailDecemberNotice("04-12-2026", pariName, schoolLabel, peeoName, schoolEmail, peeoEmail, regTot, presTot, absTot, presPct, rec.subjectsDetail, rec.timestamp, false);
    compSheet.getRange(r + 1, 14, 1, 3).setValues([[noticeRes.sentTo, noticeRes.status, noticeRes.pdfUrl]]);
    if (noticeRes.status.indexOf("Emailed") === 0) sentCount++;
    else failCount++;
  }

  var msg = "📧 ईमेल रिपोर्ट: भेजे गए=" + sentCount + ", Pending SMTP/अन्य=" + failCount + ", स्किप=" + skipCount + " | प्राइमरी बचा कोटा=" + MailApp.getRemainingDailyQuota();
  Logger.log(msg);
  try { ss.toast(msg, "ईमेल प्रेषण पूर्ण", 12); } catch (e) {}
}

function sendEmailViaBackupRelay(toEmail, subject, plainBody, pdfUrl, pdfBlob, pdfName) {
  var htmlBody =
    '<div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111;">' +
    '<pre style="font-family: inherit; white-space: pre-wrap; margin: 0 0 12px 0;">' + plainBody + '</pre>' +
    '<p><a href="' + pdfUrl + '" style="display:inline-block;padding:10px 16px;background:#1d4ed8;color:#fff;text-decoration:none;border-radius:6px;font-weight:bold;">📄 1-पेज PDF रसीद डाउनलोड करें</a></p>' +
    '</div>';

  var payload = {
    action: "send_email",
    to: toEmail,
    subject: subject,
    body: plainBody,
    html_body: htmlBody
  };

  if (pdfBlob) {
    try {
      payload.attachment_b64 = Utilities.base64Encode(pdfBlob.getBytes());
      payload.attachment_name = pdfName || "Receipt.pdf";
    } catch (e) {}
  }

  for (var i = 0; i < BACKUP_EMAIL_RELAYS.length; i++) {
    var relayUrl = BACKUP_EMAIL_RELAYS[i];
    if (!relayUrl) continue;
    try {
      var res = UrlFetchApp.fetch(relayUrl, {
        method: "post",
        contentType: "application/json",
        payload: JSON.stringify(payload),
        muteHttpExceptions: true
      });
      if (res.getResponseCode() === 200) {
        var json = JSON.parse(res.getContentText() || "{}");
        if (json && json.success) {
          return true;
        }
      }
    } catch (err) {
      Logger.log("Relay attempt note (" + relayUrl + "): " + err.message);
    }
  }
  return false;
}

function getOrCreatePdfFolder() {
  var folders = DriveApp.getFoldersByName("CBEO_Bhinai_December_PDF_Receipts");
  var folder = folders.hasNext() ? folders.next() : DriveApp.createFolder("CBEO_Bhinai_December_PDF_Receipts");
  try { folder.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}
  return folder;
}

function getOrCreatePdfFolderUrl() {
  return getOrCreatePdfFolder().getUrl();
}

function buildConfirmationMsg(dateLabel) {
  var pdfFolderUrl = getOrCreatePdfFolderUrl();
  var sheetUrl = "https://docs.google.com/spreadsheets/d/" + MASTER_SPREADSHEET_ID + "/edit";
  return (
    "✅ धन्यवाद! आपकी परीक्षा उपस्थिति प्रविष्टि [दिनांक: " + dateLabel + "] (चयनित पारी: प्रथम / द्वितीय पारी अनुसार) CBEO भिनाय पोर्टल पर सफलतापूर्वक दर्ज कर ली गई है।\n\n" +
    "📩 दिनांक [" + dateLabel + "] एवं संबंधित पारी की आधिकारिक 1-पेज PDF रसीद आपके पंजीकृत स्कूल ईमेल पर तुरंत प्रेषित कर दी गई है।\n\n" +
    "📁 अपनी एवं ब्लॉक की सभी PDF रसीदें देखने व डाउनलोड करने हेतु Google Drive लिंक:\n" +
    pdfFolderUrl + "\n\n" +
    "📊 लाइव उपस्थिति व लंबित स्थिति शीट लिंक:\n" +
    sheetUrl + "\n\n" +
    "⚠️ कृपया अपने ईमेल या ऊपर दिए PDF फ़ोल्डर लिंक में आज की दिनांक व पारी की रसीद अवश्य जांच लें।\n" +
    "— कार्यालय मुख्य ब्लॉक शिक्षा अधिकारी (CBEO), भिनाय | जिला: अजमेर (AJMER)"
  );
}

/**
 * -------------------------------------------------------------------------
 * 🔧 लाइव फॉर्म में सभी विषय सेक्शन के अंत में 'Submit' बटन लगाना
 * (Google FormApp में PB[k+1].setGoToPage(SUBMIT) से PB[k] के नीचे Submit बटन आता है)
 * -------------------------------------------------------------------------
 */
function fixLiveFormSubmitButtons(form) {
  var pbs = form.getItems(FormApp.ItemType.PAGE_BREAK);
  var fixedCount = 0;
  for (var i = 0; i < pbs.length - 1; i++) {
    var curPB = pbs[i].asPageBreakItem();
    var nextPB = pbs[i + 1].asPageBreakItem();
    var h = curPB.getHelpText() || "";
    // Any page that displays subjects ("संचालित विषय:") MUST submit immediately at the bottom of that page
    if (h.indexOf("संचालित विषय") !== -1) {
      nextPB.setGoToPage(FormApp.PageNavigationType.SUBMIT);
      fixedCount++;
    }
  }
  Logger.log("✓ Fixed Submit navigation after " + fixedCount + " subject sections.");
  return fixedCount;
}

/**
 * -------------------------------------------------------------------------
 * 📥 आज (04-12-2026) के सभी फॉर्म रिस्पॉन्स से '04-12-2026' व 'Compiled_Attendance' अपडेट करना
 * -------------------------------------------------------------------------
 */
function getFormResponsesSheet(ss) {
  var respSheet = ss.getSheetByName("Form responses 26") || ss.getSheetByName("Form responses 25") || ss.getSheetByName("Form responses 1");
  if (!respSheet) {
    var allSheets = ss.getSheets();
    for (var s = 0; s < allSheets.length; s++) {
      if (allSheets[s].getName().indexOf("Form responses") === 0) {
        respSheet = allSheets[s];
        break;
      }
    }
  }
  return respSheet;
}

function parseDec04FormResponsesMap(respSheet) {
  var data = respSheet.getDataRange().getValues();
  var latestBySchoolShift = {}; // key: schoolLabel + "||" + pariName
  var orderedKeys = [];
  if (data.length < 2) return { latestBySchoolShift: latestBySchoolShift, orderedKeys: orderedKeys };

  var hdr = data[0];
  for (var r = 1; r < data.length; r++) {
    var row = data[r];
    var ts = row[0];
    if (!ts) continue;

    // Filter strictly for Dec 04, 2026
    var isDec04 = false;
    if (ts instanceof Date) {
      if (ts.getFullYear() === 2026 && ts.getMonth() === 11 && ts.getDate() === 4) {
        isDec04 = true;
      }
    } else {
      var tsStr = String(ts);
      if (tsStr.indexOf("04/12/2026") !== -1 || tsStr.indexOf("04-12-2026") !== -1 || tsStr.indexOf("Dec 04 2026") !== -1) {
        isDec04 = true;
      }
    }
    if (!isDec04) continue;

    var pariVal = "";
    var schoolLabel = "";
    var regB = 0, regG = 0, absB = 0, absG = 0;
    var subjectsDetail = [];

    for (var c = 1; c < hdr.length; c++) {
      var key = String(hdr[c] || "").trim();
      var rawVal = row[c];
      if (rawVal === "" || rawVal === null || rawVal === undefined) continue;
      var val = String(rawVal).trim();
      if (!val) continue;

      if (key.indexOf("परीक्षा पारी") !== -1) {
        pariVal = val;
      } else if (key.indexOf("विद्यालय का नाम चुनें") !== -1) {
        var rawSch = val;
        if (rawSch.indexOf(" | ") !== -1) rawSch = rawSch.split(" | ")[1].trim();
        schoolLabel = rawSch;
      } else if (key.indexOf(" : पंजीकृत बालक संख्या") !== -1) {
        var n = parseInt(val, 10) || 0;
        regB += n;
        var subName = key.split(" : पंजीकृत बालक संख्या")[0].trim();
        updateSubDetail(subjectsDetail, subName, "regB", n);
      } else if (key.indexOf(" : पंजीकृत बालिका संख्या") !== -1) {
        var n = parseInt(val, 10) || 0;
        regG += n;
        var subName = key.split(" : पंजीकृत बालिका संख्या")[0].trim();
        updateSubDetail(subjectsDetail, subName, "regG", n);
      } else if (key.indexOf(" : अनुपस्थित बालक संख्या") !== -1) {
        var n = parseInt(val, 10) || 0;
        absB += n;
        var subName = key.split(" : अनुपस्थित बालक संख्या")[0].trim();
        updateSubDetail(subjectsDetail, subName, "absB", n);
      } else if (key.indexOf(" : अनुपस्थित बालिका संख्या") !== -1) {
        var n = parseInt(val, 10) || 0;
        absG += n;
        var subName = key.split(" : अनुपस्थित बालिका संख्या")[0].trim();
        updateSubDetail(subjectsDetail, subName, "absG", n);
      }
    }

    if (!schoolLabel || subjectsDetail.length === 0) continue;

    var isPari1 = (pariVal.indexOf("प्रथम") !== -1 || pariVal.indexOf("Morning") !== -1);
    var pariName = isPari1 ? "प्रथम पारी (Morning)" : "द्वितीय पारी (Afternoon)";
    var k = schoolLabel + "||" + pariName;
    if (!latestBySchoolShift[k]) orderedKeys.push(k);

    latestBySchoolShift[k] = {
      timestamp: ts,
      dateStr: "04-12-2026",
      isPari1: isPari1,
      pariName: pariName,
      schoolLabel: schoolLabel,
      regB: regB,
      regG: regG,
      absB: absB,
      absG: absG,
      subjectsDetail: subjectsDetail
    };
  }
  return { latestBySchoolShift: latestBySchoolShift, orderedKeys: orderedKeys };
}

function backfillDec04FromFormResponses(ss) {
  var respSheet = getFormResponsesSheet(ss);
  if (!respSheet) {
    Logger.log("⚠️ Form responses sheet not found.");
    return 0;
  }

  var parsed = parseDec04FormResponsesMap(respSheet);
  var latestBySchoolShift = parsed.latestBySchoolShift;
  var orderedKeys = parsed.orderedKeys;
  if (orderedKeys.length === 0) return 0;

  // Write each unique (school, shift) to 04-12-2026 Sheet and rebuild Compiled_Attendance cleanly (16 cols incl. PDF_Receipt_Link)
  var compSheet = ss.getSheetByName("Compiled_Attendance");
  var COMP_HEADER = [
    "Timestamp", "Respondent_Email", "PEEO", "School_Label", "School_Code",
    "School_Type", "Exam_Date", "Shift", "Total_Reg", "Total_Pres",
    "Total_Abs", "Subjects_JSON", "Incharge", "Email_Sent_To", "Email_Status", "PDF_Receipt_Link"
  ];
  var keptCompRows = [COMP_HEADER];
  var existingMetaByKey = {};

  if (compSheet) {
    var existingComp = compSheet.getDataRange().getValues();
    for (var i = 1; i < existingComp.length; i++) {
      var rowTs = existingComp[i][0];
      var isTodayBroken = false;
      if (rowTs instanceof Date && rowTs.getFullYear() === 2026 && rowTs.getMonth() === 11 && rowTs.getDate() === 4) {
        isTodayBroken = true;
      } else if (String(rowTs).indexOf("04/12/2026") !== -1 || String(existingComp[i][1]).indexOf("Dec 04 2026") !== -1 || String(existingComp[i][6]) === "04-12-2026") {
        isTodayBroken = true;
      }
      if (isTodayBroken) {
        var exKey = String(existingComp[i][3] || "").trim() + "||" + String(existingComp[i][7] || "").trim();
        var exPdf = (existingComp[i].length > 15 && existingComp[i][15]) ? String(existingComp[i][15]).trim() : "";
        if (!exPdf && String(existingComp[i][11] || "").indexOf("https://") !== -1) {
          var mUrl = String(existingComp[i][11]).match(/https:\/\/\S+/);
          if (mUrl) exPdf = mUrl[0];
        }
        if (exKey !== "||") {
          existingMetaByKey[exKey] = {
            sentTo: String(existingComp[i][13] || "").trim(),
            status: String(existingComp[i][14] || "").trim(),
            pdfUrl: exPdf
          };
        }
      } else if (String(rowTs || "").trim() !== "") {
        var r16 = [];
        for (var k = 0; k < 16; k++) {
          r16.push(k < existingComp[i].length ? existingComp[i][k] : "");
        }
        keptCompRows.push(r16);
      }
    }
  }

  var pdfFolder = getOrCreatePdfFolder();
  var dateSheet = ss.getSheetByName("04-12-2026");
  var dData = dateSheet ? dateSheet.getDataRange().getValues() : null;

  var count = 0;
  for (var idx = 0; idx < orderedKeys.length; idx++) {
    var mapKey = orderedKeys[idx];
    var rec = latestBySchoolShift[mapKey];
    var sObj = findSchoolMeta(rec.schoolLabel);
    var peeoName = sObj ? sObj.peeo : "";
    var sdCode = sObj ? sObj.code : extractSchoolCode(rec.schoolLabel);
    var sType = sObj ? sObj.stype : "";
    var schoolEmail = sObj ? sObj.email : "";
    var peeoEmail = sObj ? (sObj.peeoEmail || "") : "";
    var incharge = (sObj && sObj.mobile) ? "संस्था प्रधान (मो. " + sObj.mobile + ")" : "संस्था प्रधान";

    var regTot = rec.regB + rec.regG;
    var absTot = rec.absB + rec.absG;
    var presTot = Math.max(0, regTot - absTot);
    var presPct = regTot > 0 ? ((presTot / regTot) * 100).toFixed(1) + "%" : "0%";

    var subSummaryParts = [];
    for (var j = 0; j < rec.subjectsDetail.length; j++) {
      var sd = rec.subjectsDetail[j];
      var sr = (sd.regB || 0) + (sd.regG || 0);
      var sa = (sd.absB || 0) + (sd.absG || 0);
      subSummaryParts.push(sd.name + ": पंजीकृत=" + sr + ", उपस्थित=" + Math.max(0, sr - sa) + ", अनुपस्थित=" + sa);
    }

    var prev = existingMetaByKey[mapKey] || {};
    var pdfUrl = prev.pdfUrl || "";
    var sentTo = prev.sentTo || (schoolEmail || peeoEmail);
    var rowStatus = prev.status || "PDF Ready";

    if (!pdfUrl) {
      var resPdf = generateAndEmailDecemberNotice("04-12-2026", rec.pariName, rec.schoolLabel, peeoName, schoolEmail, peeoEmail, regTot, presTot, absTot, presPct, rec.subjectsDetail, rec.timestamp, true, pdfFolder);
      pdfUrl = resPdf.pdfUrl;
      if (rowStatus === "Synced to 04-12-2026" || !rowStatus) rowStatus = "PDF Ready (Email Pending)";
    }

    keptCompRows.push([
      rec.timestamp,
      "",
      peeoName,
      rec.schoolLabel,
      sdCode,
      sType,
      "04-12-2026",
      rec.pariName,
      regTot,
      presTot,
      absTot,
      subSummaryParts.join(" | "),
      incharge,
      sentTo,
      rowStatus,
      pdfUrl
    ]);

    if (dateSheet && dData) {
      writeSubjectsToDateSheet(dateSheet, dData, rec.isPari1, rec.schoolLabel, rec.subjectsDetail);
    }
    count++;
  }

  if (compSheet && keptCompRows.length > 0) {
    compSheet.clearContents();
    compSheet.getRange(1, 1, keptCompRows.length, 16).setValues(keptCompRows);
    if (keptCompRows.length > 1) {
      compSheet.getRange(2, 5, keptCompRows.length - 1, 1).setNumberFormat("@");
      compSheet.getRange(2, 7, keptCompRows.length - 1, 1).setNumberFormat("@");
    }
  }

  Logger.log("✓ Backfilled " + count + " Dec 04 school submissions into 04-12-2026 and Compiled_Attendance (16 cols with PDF links).");
  return count;
}

function findSchoolMeta(schoolLabel) {
  for (var i = 0; i < SCHOOLS_DATA.length; i++) {
    if (SCHOOLS_DATA[i].label === schoolLabel) return SCHOOLS_DATA[i];
  }
  return null;
}

function extractSchoolCode(schoolLabel) {
  var m = String(schoolLabel || "").match(/(\d{6}|P\d+)/);
  return m ? m[1] : "";
}

function writeSubjectsToDateSheet(dateSheet, dData, isPari1, schoolLabel, subjectsDetail) {
  var shiftNeedle = isPari1 ? "प्रथम पारी" : "द्वितीय पारी";
  var shiftHeaderRow = -1;
  for (var r = 0; r < dData.length; r++) {
    var aVal = String(dData[r][0] || "");
    if (aVal.indexOf(shiftNeedle) !== -1) {
      shiftHeaderRow = r;
      break;
    }
  }

  var subHdrRowIdx = (shiftHeaderRow !== -1) ? (shiftHeaderRow + 1) : (isPari1 ? 4 : 79);
  var searchStart = (shiftHeaderRow !== -1) ? (shiftHeaderRow + 4) : (isPari1 ? 7 : 82);
  var searchEnd = dData.length;
  if (isPari1) {
    for (var r = searchStart; r < dData.length; r++) {
      var aVal = String(dData[r][0] || "");
      if (aVal.indexOf("द्वितीय पारी") !== -1 || aVal.indexOf("कार्यालय मुख्य ब्लॉक") !== -1) {
        searchEnd = r;
        break;
      }
    }
  }

  for (var r = searchStart; r < Math.min(dData.length, searchEnd); r++) {
    var rowSch = String(dData[r][1] || "").trim();
    if (rowSch === schoolLabel) {
      var rowNum = r + 1;
      for (var sIdx = 0; sIdx < subjectsDetail.length; sIdx++) {
        var sd = subjectsDetail[sIdx];
        var sRegB = sd.regB || 0;
        var sRegG = sd.regG || 0;
        var sRegT = sRegB + sRegG;
        var sAbsB = sd.absB || 0;
        var sAbsG = sd.absG || 0;
        var sAbsT = sAbsB + sAbsG;
        var sPresB = Math.max(0, sRegB - sAbsB);
        var sPresG = Math.max(0, sRegG - sAbsG);
        var sPresT = sPresB + sPresG;

        var startCol = 0;
        for (var c = 2; c < dData[subHdrRowIdx].length; c += 9) {
          var colHdr = String(dData[subHdrRowIdx][c] || "").trim();
          if (!colHdr || colHdr === "—") continue;

          var clsMatch = false;
          if (sd.name.indexOf("कक्षा 9") !== -1 && colHdr.indexOf("9") !== -1) clsMatch = true;
          else if (sd.name.indexOf("कक्षा 10") !== -1 && colHdr.indexOf("10") !== -1) clsMatch = true;
          else if (sd.name.indexOf("कक्षा 11") !== -1 && colHdr.indexOf("11") !== -1) clsMatch = true;
          else if (sd.name.indexOf("कक्षा 12") !== -1 && colHdr.indexOf("12") !== -1) clsMatch = true;

          var subClean = sd.name.replace(/कक्षा\s*\d+\s*—\s*/, "").trim();
          if (subClean.indexOf("सूचना प्रौद्योगिकी") !== -1) {
            subClean = "सूचना प्रौद्योगिकी";
          }
          var subMatch = (colHdr.indexOf(subClean) !== -1);

          if (clsMatch && subMatch) {
            startCol = c + 1;
            break;
          }
        }

        if (startCol > 0) {
          dateSheet.getRange(rowNum, startCol, 1, 9).setValues([[
            sRegB, sRegG, sRegT, sPresB, sPresG, sPresT, sAbsB, sAbsG, sAbsT
          ]]);
        }
      }
      break;
    }
  }
}

/**
 * -------------------------------------------------------------------------
 * 🎯 मुख्य सेटअप फंक्शन: अभी स्टैंडबाय मोड लगाएगा और डेली ऑटो-ट्रिगर इंस्टॉल करेगा
 * -------------------------------------------------------------------------
 */
function setupStandbyAndAutoActivate() {
  setupDailyAutoTrigger();
  dailyAutoExamScheduler();
}

/**
 * -------------------------------------------------------------------------
 * 🔄 दैनिक स्वचालित शेड्यूलर (Daily Auto Scheduler)
 * -------------------------------------------------------------------------
 */
function dailyAutoExamScheduler() {
  var istStr = Utilities.formatDate(new Date(), "GMT+5:30", "dd-MM-yyyy");
  var parts = istStr.split("-");
  var d = parseInt(parts[0], 10);
  var m = parseInt(parts[1], 10);
  var y = parseInt(parts[2], 10);

  Logger.log("🗓️ दैनिक शेड्यूलर जांच दिनांक (IST): " + istStr);

  if (m === 12 && y === 2026) {
    if (d === 4) {
      setLiveDate_04Dec();
      return;
    } else if (d === 5) {
      setLiveDate_05Dec();
      return;
    } else if (d === 6) {
      setStandbyMode("07.12.2026 (सोमवार)", "आज रविवार (परीक्षा अवकाश) है।");
      return;
    } else if (d === 7) {
      setLiveDate_07Dec();
      return;
    } else if (d > 7 && d < 12) {
      setStandbyMode("12.12.2026 (शनिवार - संशोधित)", "आज दिनांक को ब्लॉक में कोई परीक्षा नहीं है।");
      return;
    } else if (d === 12) {
      setLiveDate_12Dec();
      return;
    } else if (d > 12) {
      setStandbyMode(null, "राज्य स्तरीय समान परीक्षा सत्र 2026-27 पूर्ण हो चुकी है।");
      return;
    } else {
      setStandbyMode("04.12.2026 (शुक्रवार)");
      return;
    }
  } else if (m === 11 && y === 2026) {
    setStandbyMode("04.12.2026 (शुक्रवार)");
    return;
  }

  setStandbyMode("04.12.2026 (शुक्रवार)");
}

/**
 * -------------------------------------------------------------------------
 * ⏰ डेली ऑटो ट्रिगर सेटअप (प्रतिदिन प्रातः 06:00 बजे स्वतः चलेगा)
 * -------------------------------------------------------------------------
 */
function setupDailyAutoTrigger() {
  var triggers = ScriptApp.getProjectTriggers();
  for (var i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === "dailyAutoExamScheduler") {
      ScriptApp.deleteTrigger(triggers[i]);
    }
  }
  ScriptApp.newTrigger("dailyAutoExamScheduler")
    .timeBased()
    .everyDays(1)
    .atHour(6)
    .create();
  Logger.log("✓ दैनिक ऑटो शेड्यूलर ट्रिगर (प्रातः 6:00 बजे) सफलतापूर्वक स्थापित हो गया!");
}

/**
 * -------------------------------------------------------------------------
 * 🔄 क्लाउड ऑटो-ईमेल रीट्राई (हर 30 मिनट में बिना PC के Pending ईमेल जांचकर भेजेगा)
 * -------------------------------------------------------------------------
 */
function setupAutoEmailRetryTrigger() {
  var triggers = ScriptApp.getProjectTriggers();
  for (var i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === "autoRetryPendingEmailsCloud") {
      ScriptApp.deleteTrigger(triggers[i]);
    }
  }
  ScriptApp.newTrigger("autoRetryPendingEmailsCloud")
    .timeBased()
    .everyMinutes(30)
    .create();
  Logger.log("✓ क्लाउड ऑटो-ईमेल रीट्राई ट्रिगर (हर 30 मिनट) सफलतापूर्वक स्थापित हो गया!");
}

function syncCloudSmtpLogToSheet(ss) {
  var compSheet = ss.getSheetByName("Compiled_Attendance");
  if (!compSheet || compSheet.getLastRow() < 2) return 0;

  var logMap = {};
  try {
    var url = "https://raw.githubusercontent.com/Jit9763/cbeo-bhinai-portal/main/data/smtp_sent_log.json?t=" + Date.now();
    var res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
    if (res.getResponseCode() === 200) {
      logMap = JSON.parse(res.getContentText() || "{}");
    }
  } catch (e) {
    return 0;
  }

  var data = compSheet.getDataRange().getValues();
  var updated = 0;
  for (var r = 1; r < data.length; r++) {
    var st = String(data[r][14] || "").trim();
    if (st.indexOf("Emailed") === 0 || st.indexOf("Sent") === 0) continue;

    var schoolLabel = String(data[r][3] || "").trim();
    var dCell = data[r][6];
    var dateStr = (dCell instanceof Date)
      ? Utilities.formatDate(dCell, "GMT+5:30", "dd-MM-yyyy")
      : String(dCell || "").trim();
    var pariName = String(data[r][7] || "").trim();
    var key = schoolLabel + "||" + dateStr + "||" + pariName;

    if (logMap[key]) {
      compSheet.getRange(r + 1, 15).setValue(logMap[key]);
      updated++;
    }
  }
  if (updated > 0) Logger.log("✓ Synced " + updated + " Cloud SMTP sent statuses back into Compiled_Attendance.");
  return updated;
}

function autoRetryPendingEmailsCloud() {
  var ss = SpreadsheetApp.openById(MASTER_SPREADSHEET_ID);
  syncCloudSmtpLogToSheet(ss);
  var compSheet = ss.getSheetByName("Compiled_Attendance");
  if (!compSheet || compSheet.getLastRow() < 2) return;

  var data = compSheet.getDataRange().getValues();
  var sentCount = 0;

  for (var r = 1; r < data.length; r++) {
    var statusCell = String(data[r][14] || "").trim();
    if (!statusCell || statusCell.indexOf("Emailed") === 0 || statusCell.indexOf("Sent") === 0) continue;

    var schoolLabel = String(data[r][3] || "").trim();
    var dateStr = String(data[r][6] || "").trim();
    var pariName = String(data[r][7] || "").trim();
    var regTot = data[r][8] || 0;
    var presTot = data[r][9] || 0;
    var absTot = data[r][10] || 0;
    var presPct = regTot > 0 ? ((presTot / regTot) * 100).toFixed(1) + "%" : "0%";
    var pdfUrl = (data[r].length > 15 && data[r][15]) ? String(data[r][15]).trim() : "";

    var sObj = findSchoolMeta(schoolLabel);
    var schoolEmail = sObj ? sObj.email : "";
    var peeoEmail = sObj ? (sObj.peeoEmail || "") : "";
    var targetEmail = (schoolEmail && schoolEmail.indexOf("@") !== -1) ? schoolEmail : ((peeoEmail && peeoEmail.indexOf("@") !== -1) ? peeoEmail : "");
    var sentToLabel = (schoolEmail && schoolEmail.indexOf("@") !== -1) ? schoolEmail : (targetEmail ? targetEmail + " (PEEO)" : "");

    if (!targetEmail || !pdfUrl) continue;

    var mId = pdfUrl.match(/\/d\/([a-zA-Z0-9_-]+)/);
    var pdfBlob = null;
    var pdfName = "Receipt_" + extractSchoolCode(schoolLabel) + "_" + dateStr + ".pdf";
    if (mId) {
      try {
        pdfBlob = DriveApp.getFileById(mId[1]).getBlob();
        pdfName = pdfBlob.getName() || pdfName;
      } catch (e) {}
    }

    var cleanSchoolName = schoolLabel.split("(")[0].trim();
    var pariShort = (pariName.indexOf("प्रथम") !== -1 || pariName.indexOf("Morning") !== -1) ? "प्रथम पारी" : "द्वितीय पारी";
    var mailSubject = "समान परीक्षा उपस्थिति पावती (PDF) | दिनांक: " + dateStr + " | " + pariShort + " | " + cleanSchoolName;
    var mailBody =
      "कार्यालय मुख्य ब्लॉक शिक्षा अधिकारी (CBEO), भिनाय | जिला: अजमेर (AJMER)\n\n" +
      "महोदय / महोदया,\n" +
      "आपके विद्यालय की समान परीक्षा उपस्थिति सफलतापूर्वक दर्ज कर ली गई है:\n\n" +
      "🏫 विद्यालय: " + schoolLabel + "\n" +
      "📅 परीक्षा दिनांक: " + dateStr + "\n" +
      "🕒 परीक्षा पारी: " + pariName + "\n" +
      "📊 कुल पंजीकृत: " + regTot + " | उपस्थित: " + presTot + " (" + presPct + ") | अनुपस्थित: " + absTot + "\n\n" +
      "📄 आपकी आधिकारिक 1-पेज PDF रसीद लिंक:\n" + pdfUrl + "\n\n" +
      "कार्यालय मुख्य ब्लॉक शिक्षा अधिकारी (CBEO), भिनाय | जिला: अजमेर";

    var delivered = false;
    var newStatus = statusCell;
    try {
      if (MailApp.getRemainingDailyQuota() > 0) {
        var opts = { to: targetEmail, subject: mailSubject, body: mailBody };
        if (pdfBlob) opts.attachments = [pdfBlob];
        MailApp.sendEmail(opts);
        newStatus = "Emailed & Saved";
        delivered = true;
      }
    } catch (e) {}

    if (!delivered && sendEmailViaBackupRelay(targetEmail, mailSubject, mailBody, pdfUrl, pdfBlob, pdfName)) {
      newStatus = "Emailed via Backup Relay";
      delivered = true;
    }

    if (delivered) {
      compSheet.getRange(r + 1, 14, 1, 2).setValues([[sentToLabel, newStatus]]);
      sentCount++;
    } else {
      break; // Both Apps Script quotas exhausted right now; GitHub Cloud 500/day SMTP handles Pending SMTP
    }
  }
  Logger.log("🔄 क्लाउड रीट्राई पूर्ण: भेजे गए = " + sentCount);
}

/**
 * -------------------------------------------------------------------------
 * 🛑 स्टैंडबाय मोड (जब कोई परीक्षा नहीं हो: नीचे कोई बटन नहीं आएगा, सिर्फ सूचना दिखेगी)
 * -------------------------------------------------------------------------
 */
function setStandbyMode(nextDateLabel, customMsg) {
  var form = FormApp.openById(LIVE_FORM_ID);
  var props = PropertiesService.getScriptProperties();

  var todayStr = Utilities.formatDate(new Date(), "GMT+5:30", "dd.MM.yyyy");
  props.setProperty("ACTIVE_EXAM_DATE", "STANDBY");

  var nextMsg = nextDateLabel ? "📌 आगामी परीक्षा दिनांक: " + nextDateLabel + " को प्रातः 09:00 बजे से आयोजित होगी।" : "";
  var fullNotice = customMsg ? customMsg : "आज दिनांक को ब्लॉक भिनाय में समान परीक्षा का कोई प्रश्न पत्र आयोजित नहीं है।";

  var closedMessage =
    "कार्यालय मुख्य ब्लॉक शिक्षा अधिकारी (CBEO), भिनाय | जिला: अजमेर (AJMER)\n" +
    "राज्य स्तरीय समान परीक्षा (अर्द्धवार्षिक दिसंबर 2026)\n\n" +
    "📅 आज दिनांक: " + todayStr + "\n\n" +
    "📢 " + fullNotice + "\n\n" +
    (nextMsg ? nextMsg + "\n\n" : "") +
    "⏳ परीक्षा दिवस को यह उपस्थिति पत्रक स्वतः सक्रिय (Activate) हो जाएगा।";

  form.setCustomClosedFormMessage(closedMessage);
  form.setAcceptingResponses(false);

  var items = form.getItems();
  var firstPBIndex = 999999;
  for (var i = 0; i < items.length; i++) {
    if (items[i].getType() === FormApp.ItemType.PAGE_BREAK) {
      firstPBIndex = i;
      break;
    }
  }
  for (var i = firstPBIndex - 1; i >= 0; i--) {
    try { form.deleteItem(items[i]); } catch (e) { }
  }

  var refreshItems = form.getItems();
  for (var i = refreshItems.length - 1; i >= 0; i--) {
    var it = refreshItems[i];
    if (it.getType() === FormApp.ItemType.PAGE_BREAK) {
      var t = it.getTitle();
      if (t.indexOf("परीक्षा दिनांक:") !== -1) {
        try { form.deleteItem(it); } catch (e) { }
      }
    } else if (it.getType() === FormApp.ItemType.LIST) {
      var t = it.getTitle();
      if (t.indexOf("परीक्षा पारी चुनें") !== -1 && t.indexOf("[") !== -1) {
        try { form.deleteItem(it); } catch (e) { }
      }
    }
  }

  try {
    var ss = SpreadsheetApp.openById(MASTER_SPREADSHEET_ID);
    setupDecemberSubmitTrigger(ss);
  } catch (e) {}

  Logger.log("✓ स्टैंडबाय मोड सक्रिय: " + fullNotice);
}

/**
 * -------------------------------------------------------------------------
 * 🗓️ दिनांक स्विचिंग टूल्स
 * -------------------------------------------------------------------------
 */
function setLiveDate_04Dec() {
  applyDirectPariRadioToForm("04.12.2026 (शुक्रवार)", "04-12-2026", "04A", "04B");
}

function setLiveDate_05Dec() {
  applyDirectPariRadioToForm("05.12.2026 (शनिवार)", "05-12-2026", "05A", "05B");
}

function setLiveDate_07Dec() {
  applyDirectPariRadioToForm("07.12.2026 (सोमवार)", "07-12-2026", "07A", "07B");
}

function setLiveDate_12Dec() {
  applyDirectPariRadioToForm("12.12.2026 (शनिवार - संशोधित)", "12-12-2026", "12A", null);
}

/**
 * -------------------------------------------------------------------------
 * ⚙️ पेज 1 कोर कॉन्फ़िगरेटर (फॉर्म खोलता है, सीधा रेडियो बटन व Submit बटन सुनिश्चित करता है)
 * -------------------------------------------------------------------------
 */
function applyDirectPariRadioToForm(dateLabel, dateKey, slotP1, slotP2) {
  var form = FormApp.openById(LIVE_FORM_ID);
  var props = PropertiesService.getScriptProperties();

  props.setProperty("ACTIVE_EXAM_DATE", dateKey);
  props.setProperty("ACTIVE_DATE_LABEL", dateLabel);

  form.setAcceptingResponses(true);
  form.setConfirmationMessage(buildConfirmationMsg(dateLabel));

  form.setTitle("राज्य स्तरीय समान परीक्षा (अर्द्धवार्षिक दिसंबर 2026) — उपस्थिति पत्रक | ब्लॉक भिनाय (अजमेर)");
  form.setDescription(
    "कार्यालय मुख्य ब्लॉक शिक्षा अधिकारी (CBEO), भिनाय | जिला: अजमेर (AJMER)\n" +
    "राज्य स्तरीय समान परीक्षा (अर्द्धवार्षिक परीक्षा सत्र 2026-27 — दिसंबर चरण)\n" +
    "दैनिक परीक्षा उपस्थिति पत्रक — ब्लॉक भिनाय\n\n" +
    "📅 आज की परीक्षा दिनांक: " + dateLabel + "\n\n" +
    "📌 निर्देश:\n" +
    "1. अपनी परीक्षा पारी (प्रथम या द्वितीय पारी) का चयन कर 'आगे बढ़ें' पर क्लिक करें।\n" +
    "2. अपनी संस्था का चयन करें। आपके विद्यालय में संचालित ऐच्छिक विषय ही प्रदर्शित होंगे।\n" +
    "3. पंजीकृत, उपस्थित व अनुपस्थित विद्यार्थियों की सही संख्या दर्ज कर सबमिट करें।"
  );

  // Ensure every subject section ends with SUBMIT button
  fixLiveFormSubmitButtons(form);

  var p1Page = null;
  var p2Page = null;

  var allPB = form.getItems(FormApp.ItemType.PAGE_BREAK);
  for (var i = 0; i < allPB.length; i++) {
    var pb = allPB[i].asPageBreakItem();
    var t = pb.getTitle();
    var h = pb.getHelpText();

    if (slotP1 && t.indexOf(dateLabel.split(" ")[0]) !== -1 && (t.indexOf("प्रथम पारी") !== -1 || t.indexOf("Morning") !== -1) && (h.indexOf("कृपया अपनी संस्था") !== -1 || h.indexOf("ब्लॉक भिनाय") !== -1)) {
      p1Page = pb;
    }
    if (slotP2 && t.indexOf(dateLabel.split(" ")[0]) !== -1 && (t.indexOf("द्वितीय पारी") !== -1 || t.indexOf("Afternoon") !== -1) && (h.indexOf("कृपया अपनी संस्था") !== -1 || h.indexOf("ब्लॉक भिनाय") !== -1)) {
      p2Page = pb;
    }
  }

  if (!p1Page && slotP1) {
    var id1 = props.getProperty("DEC_SCH_PAGE_" + slotP1);
    if (id1) p1Page = getPageById(form, parseInt(id1, 10));
  }
  if (!p2Page && slotP2) {
    var id2 = props.getProperty("DEC_SCH_PAGE_" + slotP2);
    if (id2) p2Page = getPageById(form, parseInt(id2, 10));
  }

  var items = form.getItems();
  var firstPBIndex = 999999;
  for (var i = 0; i < items.length; i++) {
    if (items[i].getType() === FormApp.ItemType.PAGE_BREAK) {
      firstPBIndex = i;
      break;
    }
  }

  for (var i = firstPBIndex - 1; i >= 0; i--) {
    try { form.deleteItem(items[i]); } catch (e) { }
  }

  var radioPari = form.addMultipleChoiceItem();
  radioPari.setTitle("परीक्षा पारी का चयन करें");
  radioPari.setHelpText("📅 आज की परीक्षा दिनांक: " + dateLabel);
  radioPari.setRequired(true);

  var rChoices = [];
  if (p1Page) {
    rChoices.push(radioPari.createChoice("🔘 प्रथम पारी (Morning)", p1Page));
  } else {
    rChoices.push(radioPari.createChoice("🔘 प्रथम पारी (Morning)"));
  }

  if (p2Page) {
    rChoices.push(radioPari.createChoice("🔘 द्वितीय पारी (Afternoon)", p2Page));
  } else if (slotP2) {
    rChoices.push(radioPari.createChoice("🔘 द्वितीय पारी (Afternoon)"));
  }

  radioPari.setChoices(rChoices);
  form.moveItem(radioPari.getIndex(), 0);

  try {
    var ss = SpreadsheetApp.openById(MASTER_SPREADSHEET_ID);
    var pSheet = ss.getSheetByName("Pending_Schools");
    if (pSheet) pSheet.getRange("B1").setNumberFormat("@").setValue(dateKey);
    setupDecemberSubmitTrigger(ss);
  } catch (e) {
    Logger.log("Sheet B1 update note: " + e.message);
  }

  Logger.log("🎉 लाइव फॉर्म सफलतापूर्वक [" + dateLabel + "] पर सक्रिय हो गया!");
}

function getPageById(form, pageId) {
  var items = form.getItems(FormApp.ItemType.PAGE_BREAK);
  for (var i = 0; i < items.length; i++) {
    if (items[i].getId() === pageId) return items[i].asPageBreakItem();
  }
  return null;
}

function setupDecemberSubmitTrigger(ss) {
  var triggers = ScriptApp.getUserTriggers(ss);
  for (var i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === "onDecemberFormSubmit") {
      ScriptApp.deleteTrigger(triggers[i]);
    }
  }
  ScriptApp.newTrigger("onDecemberFormSubmit").forSpreadsheet(ss).onFormSubmit().create();
  Logger.log("✓ onDecemberFormSubmit Trigger installed successfully!");
}

/**
 * -------------------------------------------------------------
 * 📄 OFFICIAL 1-PAGE B&W PDF RECEIPT & EMAIL (DECEMBER 2026)
 * Strict CBEO Bhinai Official Standards (District: AJMER only)
 * -------------------------------------------------------------
 */
function generateAndEmailDecemberNotice(dateStr, pariName, schoolLabel, peeoName, schoolEmail, peeoEmail, regTot, presTot, absTot, presPct, subjectsDetail, timestamp, skipEmail, pdfFolderCache) {
  var cleanSchoolName = schoolLabel.split("(")[0].trim();
  var sdCode = extractSchoolCode(schoolLabel);
  var pariShort = (pariName.indexOf("प्रथम") !== -1 || pariName.indexOf("Morning") !== -1) ? "प्रथम पारी" : "द्वितीय पारी";
  var pdfName = "Receipt_" + sdCode + "_" + dateStr + "_" + (pariShort === "प्रथम पारी" ? "P1" : "P2") + ".pdf";
  var pdfFolder = pdfFolderCache || getOrCreatePdfFolder();

  var targetEmail = "";
  var sentToLabel = "";
  if (schoolEmail && schoolEmail.indexOf("@") !== -1) {
    targetEmail = schoolEmail;
    sentToLabel = schoolEmail;
  } else if (peeoEmail && peeoEmail.indexOf("@") !== -1) {
    targetEmail = peeoEmail;
    sentToLabel = peeoEmail + " (PEEO)";
  }

  // Fast path during backfill when file already exists in Drive
  if (skipEmail) {
    var existing = pdfFolder.getFilesByName(pdfName);
    if (existing.hasNext()) {
      var exFile = existing.next();
      try { exFile.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}
      return { pdfUrl: exFile.getUrl(), status: "PDF Ready", sentTo: sentToLabel };
    }
  }

  var subsTableRows = "";
  for (var i = 0; i < subjectsDetail.length; i++) {
    var sd = subjectsDetail[i];
    var sRegTot = (sd.regB || 0) + (sd.regG || 0);
    var sAbsTot = (sd.absB || 0) + (sd.absG || 0);
    var sPresTot = Math.max(0, sRegTot - sAbsTot);
    var sPct = sRegTot > 0 ? ((sPresTot / sRegTot) * 100).toFixed(1) + "%" : "0%";

    subsTableRows += '<tr>' +
      '<td style="border: 1px solid #000; padding: 4px; text-align: center;">' + (i + 1) + '</td>' +
      '<td style="border: 1px solid #000; padding: 4px; text-align: left; font-weight: bold;">' + sd.name + '</td>' +
      '<td style="border: 1px solid #000; padding: 4px; text-align: center;">' + (sd.regB || 0) + '</td>' +
      '<td style="border: 1px solid #000; padding: 4px; text-align: center;">' + (sd.regG || 0) + '</td>' +
      '<td style="border: 1px solid #000; padding: 4px; text-align: center; font-weight: bold;">' + sRegTot + '</td>' +
      '<td style="border: 1px solid #000; padding: 4px; text-align: center;">' + (sd.absB || 0) + '</td>' +
      '<td style="border: 1px solid #000; padding: 4px; text-align: center;">' + (sd.absG || 0) + '</td>' +
      '<td style="border: 1px solid #000; padding: 4px; text-align: center; font-weight: bold;">' + sAbsTot + '</td>' +
      '<td style="border: 1px solid #000; padding: 4px; text-align: center; font-weight: bold;">' + sPresTot + ' (' + sPct + ')</td>' +
      '</tr>';
  }

  var htmlContent = '<!DOCTYPE html>' +
    '<html><head><meta charset="UTF-8">' +
    '<style>' +
    '@page { size: A4 portrait; margin: 12mm 15mm 12mm 15mm; }' +
    'body { font-family: "Noto Sans Devanagari", "Mangal", Arial, sans-serif; color: #000; font-size: 11pt; line-height: 1.35; margin: 0; padding: 0; }' +
    'table { width: 100%; border-collapse: collapse; margin-top: 6px; font-size: 9.5pt; }' +
    'th, td { border: 1px solid #000; padding: 4px 6px; }' +
    'th { background-color: #f2f2f2; font-weight: bold; }' +
    '.center { text-align: center; }' +
    '</style></head><body>' +

    '<div class="center" style="border-bottom: 2px solid #000; padding-bottom: 5px; margin-bottom: 10px;">' +
    '<h2 style="margin: 0; font-size: 14pt; font-weight: bold;">कार्यालय मुख्य ब्लॉक शिक्षा अधिकारी (CBEO), भिनाय</h2>' +
    '<div style="font-size: 11pt; font-weight: bold;">जिला: अजमेर (राजस्थान)</div>' +
    '<div style="font-size: 10pt; margin-top: 2px;">राज्य स्तरीय समान परीक्षा (अर्द्धवार्षिक सत्र 2026-27 — दिसंबर चरण)</div>' +
    '</div>' +

    '<table style="border: none; margin-bottom: 10px; width: 100%;">' +
    '<tr style="border: none;">' +
    '<td style="border: none; text-align: left; padding: 0; font-weight: bold;">क्रमांक: </td>' +
    '<td style="border: none; text-align: right; padding: 0; font-weight: bold;">दिनांक: ' + dateStr + '</td>' +
    '</tr></table>' +

    '<div style="margin-bottom: 8px;">' +
    'समस्त संबंधित संस्था प्रधान (विवरण सूची अनुसार),<br>' +
    'ब्लॉक-भिनाय (अजमेर)' +
    '</div>' +

    '<div style="margin-bottom: 8px;">' +
    '<strong>विषय:</strong> दैनिक परीक्षा उपस्थिति प्रमाणीकरण रसीद बाबत — ' + dateStr + ' (' + pariShort + ')<br>' +
    '<strong>संदर्भ:</strong> राज्य स्तरीय समान परीक्षा व्यवस्था दिशा-निर्देश सत्र 2026-27' +
    '</div>' +

    '<p style="text-align: justify; margin: 6px 0;">' +
    'उपरोक्त विषयान्तर्गत एवं संदर्भित आदेश के क्रम में लेख है कि आपके विद्यालय <strong>' + schoolLabel + '</strong> (PEEO: ' + peeoName + ') द्वारा आज दिनांक <strong>' + dateStr + '</strong> को <strong>' + pariShort + '</strong> में आयोजित राज्य स्तरीय समान परीक्षा की छात्र उपस्थिति सूचना पोर्टल पर सफलतापूर्वक दर्ज कर ली गई है। विवरण निम्नानुसार है:' +
    '</p>' +

    '<table>' +
    '<thead><tr>' +
    '<th rowspan="2" style="width: 5%;">क्र.</th>' +
    '<th rowspan="2">कक्षा व विषय</th>' +
    '<th colspan="3">पंजीकृत छात्र संख्या</th>' +
    '<th colspan="3">अनुपस्थित छात्र संख्या</th>' +
    '<th rowspan="2">उपस्थित कुल (%)</th>' +
    '</tr><tr>' +
    '<th>बालक</th><th>बालिका</th><th>योग</th>' +
    '<th>बालक</th><th>बालिका</th><th>योग</th>' +
    '</tr></thead><tbody>' +
    subsTableRows +
    '<tr style="font-weight: bold; background-color: #f9f9f9;">' +
    '<td colspan="2" style="text-align: right;">महायोग (Total):</td>' +
    '<td style="text-align: center;">' + (subjectsDetail.reduce(function(a,b){return a+(b.regB||0);},0)) + '</td>' +
    '<td style="text-align: center;">' + (subjectsDetail.reduce(function(a,b){return a+(b.regG||0);},0)) + '</td>' +
    '<td style="text-align: center;">' + regTot + '</td>' +
    '<td style="text-align: center;">' + (subjectsDetail.reduce(function(a,b){return a+(b.absB||0);},0)) + '</td>' +
    '<td style="text-align: center;">' + (subjectsDetail.reduce(function(a,b){return a+(b.absG||0);},0)) + '</td>' +
    '<td style="text-align: center;">' + absTot + '</td>' +
    '<td style="text-align: center;">' + presTot + ' (' + presPct + ')</td>' +
    '</tr></tbody></table>' +

    '<p style="margin-top: 8px; font-size: 9.5pt;">' +
    'उपस्थिति सूचना सबमिशन समय: ' + timestamp + ' | यह कम्प्यूटरीकृत प्रमाणीकरण प्रतिलिपि है।' +
    '</p>' +

    '<div style="margin-top: 35px; text-align: right;">' +
    '<div style="font-weight: bold;">मुख्य ब्लॉक शिक्षा अधिकारी</div>' +
    '<div>ब्लॉक-भिनाय, जिला-अजमेर</div>' +
    '</div>' +

    '<div style="margin-top: 20px; border-top: 1px dashed #000; padding-top: 6px;">' +
    '<table style="border: none; width: 100%;"><tr style="border: none;">' +
    '<td style="border: none; padding: 0; font-weight: bold;">क्रमांक: सम</td>' +
    '<td style="border: none; padding: 0; text-align: right; font-weight: bold;">दिनांक: उक्त</td>' +
    '</tr></table>' +
    '<div style="font-size: 9.5pt; margin-top: 4px;">प्रतिलिपि सूचनार्थ एवं आवश्यक कार्यवाही हेतु:' +
    '<br>1. अतिरिक्त जिला परियोजना समन्वयक (समग्र शिक्षा), अजमेर।' +
    '<br>2. संबंधित पीईईओ/यूसीईईओ (' + peeoName + '), ब्लॉक भिनाय।' +
    '<br>3. संस्था प्रधान, ' + schoolLabel + '।' +
    '<br>4. रक्षित पत्रावली।' +
    '</div>' +
    '</div>' +

    '<div style="margin-top: 30px; text-align: right;">' +
    '<div style="font-weight: bold;">मुख्य ब्लॉक शिक्षा अधिकारी</div>' +
    '<div>ब्लॉक-भिनाय, जिला-अजमेर</div>' +
    '</div>' +
    '</body></html>';

  var blob = Utilities.newBlob(htmlContent, "text/html", "Receipt.html").getAs("application/pdf");
  blob.setName(pdfName);

  // Trash older file with exact same receipt name so fresh upload has no duplicates
  var oldFiles = pdfFolder.getFilesByName(pdfName);
  while (oldFiles.hasNext()) {
    try { oldFiles.next().setTrashed(true); } catch (e) {}
  }

  var file = pdfFolder.createFile(blob);
  try { file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}
  var pdfUrl = file.getUrl();

  var status = "PDF Ready";
  if (!skipEmail && targetEmail) {
    var mailSubject = "समान परीक्षा उपस्थिति पावती (PDF) | दिनांक: " + dateStr + " | " + pariShort + " | " + cleanSchoolName;
    var mailBody =
      "कार्यालय मुख्य ब्लॉक शिक्षा अधिकारी (CBEO), भिनाय | जिला: अजमेर (AJMER)\n\n" +
      "महोदय / महोदया,\n" +
      "आपके विद्यालय की समान परीक्षा उपस्थिति सफलतापूर्वक दर्ज कर ली गई है:\n\n" +
      "🏫 विद्यालय: " + schoolLabel + "\n" +
      "📅 परीक्षा दिनांक: " + dateStr + "\n" +
      "🕒 परीक्षा पारी: " + pariName + "\n" +
      "📊 कुल पंजीकृत: " + regTot + " | उपस्थित: " + presTot + " (" + presPct + ") | अनुपस्थित: " + absTot + "\n\n" +
      "📄 आपकी आधिकारिक 1-पेज PDF रसीद लिंक:\n" + pdfUrl + "\n\n" +
      "(नोट: इस ईमेल के साथ PDF रसीद संलग्न भी की गई है।)\n\n" +
      "कार्यालय मुख्य ब्लॉक शिक्षा अधिकारी (CBEO), भिनाय | जिला: अजमेर";

    var primarySent = false;
    try {
      if (MailApp.getRemainingDailyQuota() > 0) {
        MailApp.sendEmail({
          to: targetEmail,
          subject: mailSubject,
          body: mailBody,
          attachments: [blob]
        });
        status = "Emailed & Saved";
        primarySent = true;
      }
    } catch (err) {
      Logger.log("Primary MailApp note (" + targetEmail + "): " + err.message);
    }

    if (!primarySent) {
      if (sendEmailViaBackupRelay(targetEmail, mailSubject, mailBody, pdfUrl, blob, pdfName)) {
        status = "Emailed via Backup Relay";
      } else {
        status = "Pending SMTP";
      }
    }
  } else if (skipEmail) {
    status = "PDF Ready (Email Pending)";
  } else {
    status = "PDF Ready (No Email ID)";
  }
  return { pdfUrl: pdfUrl, status: status, sentTo: sentToLabel };
}

/**
 * -------------------------------------------------------------------------
 * सबमिशन हैंडलर (ऑन फॉर्म सबमिट - सभी ग्रुप व कॉलम 100% सटीक पढ़ता है)
 * -------------------------------------------------------------------------
 */
function onDecemberFormSubmit(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var itemResponses = e.namedValues;
  var timestamp = e.values[0];

  var dateVal = "";
  var pariVal = "";
  var schoolLabel = "";
  var regB = 0, regG = 0, absB = 0, absG = 0;
  var subjectsDetail = [];

  for (var key in itemResponses) {
    var valsArr = itemResponses[key];
    if (!valsArr || valsArr.length === 0) continue;

    // IMPORTANT: Iterate through ALL array elements (Google Forms collapses duplicate titles into an array like ["", "17", ""])
    for (var vIdx = 0; vIdx < valsArr.length; vIdx++) {
      var val = valsArr[vIdx] ? String(valsArr[vIdx]).trim() : "";
      if (!val) continue;

      if (key.indexOf("परीक्षा पारी") !== -1) {
        pariVal = val;
      } else if (key.indexOf("1. परीक्षा दिनांक") !== -1) {
        dateVal = val;
      } else if (key.indexOf("विद्यालय का नाम चुनें") !== -1) {
        var rawSch = val;
        if (rawSch.indexOf(" | ") !== -1) rawSch = rawSch.split(" | ")[1].trim();
        schoolLabel = rawSch;
      } else if (key.indexOf(" : पंजीकृत बालक संख्या") !== -1) {
        var n = parseInt(val, 10) || 0;
        regB += n;
        var subName = key.split(" : पंजीकृत बालक संख्या")[0].trim();
        updateSubDetail(subjectsDetail, subName, "regB", n);
      } else if (key.indexOf(" : पंजीकृत बालिका संख्या") !== -1) {
        var n = parseInt(val, 10) || 0;
        regG += n;
        var subName = key.split(" : पंजीकृत बालिका संख्या")[0].trim();
        updateSubDetail(subjectsDetail, subName, "regG", n);
      } else if (key.indexOf(" : अनुपस्थित बालक संख्या") !== -1) {
        var n = parseInt(val, 10) || 0;
        absB += n;
        var subName = key.split(" : अनुपस्थित बालक संख्या")[0].trim();
        updateSubDetail(subjectsDetail, subName, "absB", n);
      } else if (key.indexOf(" : अनुपस्थित बालिका संख्या") !== -1) {
        var n = parseInt(val, 10) || 0;
        absG += n;
        var subName = key.split(" : अनुपस्थित बालिका संख्या")[0].trim();
        updateSubDetail(subjectsDetail, subName, "absG", n);
      }
    }
  }

  // 🛡️ ANTI-GHOST GUARD: Prevent stray empty form submissions
  if (!schoolLabel || subjectsDetail.length === 0) {
    Logger.log("⚠️ Anti-Ghost Guard: Ignored empty December form response.");
    return;
  }

  // Auto-detect valid DD-MM-YYYY date safely (NEVER use unformatted Date.toString!)
  var props = PropertiesService.getScriptProperties();
  var dateStr = props.getProperty("ACTIVE_EXAM_DATE") || "";
  if (!/^\d{2}-\d{2}-\d{4}$/.test(dateStr)) dateStr = "";

  if (dateVal.indexOf("04.12") !== -1) dateStr = "04-12-2026";
  else if (dateVal.indexOf("05.12") !== -1) dateStr = "05-12-2026";
  else if (dateVal.indexOf("07.12") !== -1) dateStr = "07-12-2026";
  else if (dateVal.indexOf("12.12") !== -1) dateStr = "12-12-2026";

  // Signature validation directly from submitted subject names (100% deterministic!)
  for (var i = 0; i < subjectsDetail.length; i++) {
    var sName = subjectsDetail[i].name;
    if (sName.indexOf("गणित") !== -1 || sName.indexOf("भूगोल") !== -1 || sName.indexOf("अंग्रेजी साहित्य") !== -1) {
      dateStr = "04-12-2026"; break;
    } else if (sName.indexOf("सूचना प्रौद्योगिकी") !== -1 || sName.indexOf("शारीरिक एवं स्वास्थ्य") !== -1 || sName.indexOf("हिन्दी साहित्य") !== -1 || sName.indexOf("भौतिक विज्ञान") !== -1 || sName.indexOf("संस्कृत साहित्य") !== -1 || sName.indexOf("लेखाशास्त्र") !== -1 || sName.indexOf("कृषि विज्ञान") !== -1 || sName.indexOf("उर्दू साहित्य") !== -1) {
      dateStr = "05-12-2026"; break;
    } else if (sName.indexOf("लोकप्रशासन") !== -1) {
      dateStr = "07-12-2026"; break;
    } else if (sName.indexOf("अर्थशास्त्र") !== -1) {
      dateStr = "12-12-2026"; break;
    }
  }
  if (!dateStr) dateStr = "04-12-2026";

  var isPari1 = (pariVal.indexOf("प्रथम") !== -1 || pariVal.indexOf("Morning") !== -1);
  var pariName = isPari1 ? "प्रथम पारी (Morning)" : "द्वितीय पारी (Afternoon)";

  var presB = Math.max(0, regB - absB);
  var presG = Math.max(0, regG - absG);
  var regTot = regB + regG;
  var absTot = absB + absG;
  var presTot = presB + presG;
  var presPct = regTot > 0 ? ((presTot / regTot) * 100).toFixed(1) + "%" : "0%";

  var sObj = findSchoolMeta(schoolLabel);
  var peeoName = sObj ? sObj.peeo : "";
  var sdCode = sObj ? sObj.code : extractSchoolCode(schoolLabel);
  var sType = sObj ? sObj.stype : "";
  var schoolEmail = sObj ? sObj.email : "";
  var peeoEmail = sObj ? (sObj.peeoEmail || "") : "";
  var incharge = (sObj && sObj.mobile) ? "संस्था प्रधान (मो. " + sObj.mobile + ")" : "संस्था प्रधान";

  // Generate PDF & Email (with PEEO email fallback if school email is empty)
  var noticeRes = generateAndEmailDecemberNotice(dateStr, pariName, schoolLabel, peeoName, schoolEmail, peeoEmail, regTot, presTot, absTot, presPct, subjectsDetail, timestamp, false);

  // 1. Compiled_Attendance (16-col schema: Col P = standalone clickable PDF_Receipt_Link)
  var compSheet = ss.getSheetByName("Compiled_Attendance");
  if (compSheet) {
    if (String(compSheet.getRange(1, 16).getValue() || "").trim() === "") {
      compSheet.getRange(1, 16).setValue("PDF_Receipt_Link");
    }
    var subSummaryParts = [];
    for (var j = 0; j < subjectsDetail.length; j++) {
      var sd = subjectsDetail[j];
      var sr = (sd.regB || 0) + (sd.regG || 0);
      var sa = (sd.absB || 0) + (sd.absG || 0);
      subSummaryParts.push(sd.name + ": पंजीकृत=" + sr + ", उपस्थित=" + Math.max(0, sr - sa) + ", अनुपस्थित=" + sa);
    }
    var nextRow = compSheet.getLastRow() + 1;
    compSheet.getRange(nextRow, 1, 1, 16).setValues([[
      timestamp,
      "",
      peeoName,
      schoolLabel,
      sdCode,
      sType,
      dateStr,
      pariName,
      regTot,
      presTot,
      absTot,
      subSummaryParts.join(" | "),
      incharge,
      noticeRes.sentTo,
      noticeRes.status,
      noticeRes.pdfUrl
    ]]);
    compSheet.getRange(nextRow, 5).setNumberFormat("@").setValue(sdCode);
    compSheet.getRange(nextRow, 7).setNumberFormat("@").setValue(dateStr);
  }

  // 2. Date Sheet (Write exact 9 columns per subject!)
  var dateSheet = ss.getSheetByName(dateStr);
  if (dateSheet) {
    var dData = dateSheet.getDataRange().getValues();
    writeSubjectsToDateSheet(dateSheet, dData, isPari1, schoolLabel, subjectsDetail);
  }

  // 3. Pending_Schools Auto Refresh (keep B1 strictly plain-text DD-MM-YYYY)
  var pendSheet = ss.getSheetByName("Pending_Schools");
  if (pendSheet) {
    pendSheet.getRange("B1").setNumberFormat("@").setValue(dateStr);
  }
}

function updateSubDetail(arr, name, field, val) {
  for (var i = 0; i < arr.length; i++) {
    if (arr[i].name === name) {
      arr[i][field] = (arr[i][field] || 0) + val;
      return;
    }
  }
  var o = { name: name };
  o[field] = val;
  arr.push(o);
}
