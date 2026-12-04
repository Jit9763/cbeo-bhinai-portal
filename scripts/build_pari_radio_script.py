# -*- coding: utf-8 -*-
import json
import openpyxl

with open('scripts/december_slot_configs.json', encoding='utf-8') as f:
    slot_configs = json.load(f)

nov_id = '1djC6g2-HatNECtDz_xVfCB5KSWUrO89PR_tzQTIPrrc'
live_form_id = '18jEpMU6FdyrI4UQ_GVwqXvZpjktPvyi4EAauOU39DHc'

wb = openpyxl.load_workbook('scratch/live_master_dec04.xlsx', data_only=True)
ws_sm = wb['School_Master']

govt_schools = []
pvt_schools = []
for r_idx in range(2, ws_sm.max_row + 1):
    lbl = str(ws_sm.cell(r_idx, 1).value or '').strip()
    if not lbl: continue
    code = str(ws_sm.cell(r_idx, 2).value or '').strip()
    if code.endswith('.0') and code[:-2].isdigit(): code = code[:-2]
    sname = str(ws_sm.cell(r_idx, 3).value or '').strip()
    stype = str(ws_sm.cell(r_idx, 4).value or 'राजकीय').strip()
    peeo = str(ws_sm.cell(r_idx, 5).value or '').strip()
    email = str(ws_sm.cell(r_idx, 6).value or '').strip()
    mobile = str(ws_sm.cell(r_idx, 8).value or '').strip()
    if mobile.endswith('.0') and mobile[:-2].isdigit(): mobile = mobile[:-2]
    peeo_email = str(ws_sm.cell(r_idx, 14).value or '').strip()
    obj = {
        'label': lbl, 'code': code, 'name': sname, 'stype': stype,
        'peeo': peeo, 'email': email, 'mobile': mobile, 'peeoEmail': peeo_email
    }
    if stype == 'निजी': pvt_schools.append(obj)
    else: govt_schools.append(obj)

govt_schools.sort(key=lambda x: (x['peeo'], x['label']))
pvt_schools.sort(key=lambda x: x['label'])
all_schools = govt_schools + pvt_schools

with open('scripts/template_pari_radio_script.js', 'r', encoding='utf-8') as f:
    template = f.read()

filled = template.replace('__MASTER_SPREADSHEET_ID__', nov_id)
filled = filled.replace('__LIVE_FORM_ID__', live_form_id)
filled = filled.replace('__SLOTS_CONFIG__', json.dumps(slot_configs, ensure_ascii=False, indent=2))
filled = filled.replace('__SCHOOLS_DATA__', json.dumps(all_schools, ensure_ascii=False, indent=2))

with open('CBEO_BHINAI_DECEMBER_COMPLETE_APPS_SCRIPT.js', 'w', encoding='utf-8') as f:
    f.write(filled)

print(f"Saved updated CBEO_BHINAI_DECEMBER_COMPLETE_APPS_SCRIPT.js successfully! Schools: {len(all_schools)}, Slots: {len(slot_configs)}")
print(f"File size: {len(filled)} chars")
